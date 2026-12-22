# Echo Replay V15 · amostra de sound design: abertura (S01), rewind (S03) e data (S04), 0–24 s
# Sons reais dos vídeos de treino + síntese própria. Saída: WAV 48 kHz / 24 bits.
import sys, glob, numpy as np, librosa, soundfile as sf
from pedalboard import Pedalboard, Reverb, LowpassFilter, HighpassFilter, Compressor, Limiter, Gain, Delay, Distortion
SR = 48000; OUT = sys.argv[1]; SRC = sys.argv[2]; rng = np.random.default_rng(7)
T = 24.0; N = int(T * SR)
def z(n): return np.zeros(int(n), dtype=np.float32)
def put(bus, sig, t, g=1.0):
    s = int(t * SR); e = min(len(bus), s + len(sig)); bus[s:e] += (sig[:e - s] * g).astype(np.float32)
def env(n, a, r, sus=None):
    n = int(n); x = np.ones(n, np.float32); A = max(1, int(a * SR)); R = max(1, int(r * SR))
    x[:A] = np.linspace(0, 1, A); x[-R:] *= np.linspace(1, 0, R); return x
def fx(sig, chain): return chain(sig.astype(np.float32), SR)
def db(x): return 10 ** (x / 20)

# ── sons reais: ambiente e bola, dos vídeos de treino (mais "secos", sem música)
treinos = sorted(glob.glob(SRC + '/treino_*.wav'))
def carrega(f): y, _ = librosa.load(f, sr=SR); return y.astype(np.float32)
amb_src = np.concatenate([carrega(f) for f in treinos])
# room tone: os trechos mais calmos (quadros de 50 ms abaixo do percentil 35)
fr = int(.05 * SR); rms = np.array([np.sqrt(np.mean(amb_src[i:i + fr] ** 2)) for i in range(0, len(amb_src) - fr, fr)])
calmos = [amb_src[i * fr:(i + 1) * fr] for i in np.where(rms < np.percentile(rms, 35))[0]]
tone = np.concatenate(calmos); tone = np.tile(tone, int(np.ceil(N / len(tone))) + 1)[:N]
tone = fx(tone, Pedalboard([HighpassFilter(160), LowpassFilter(5000), Reverb(room_size=.85, damping=.6, wet_level=.5, dry_level=.4)]))
tone /= np.sqrt(np.mean(tone ** 2)) + 1e-9
# batidas de bola reais: transientes fortes e curtos nos treinos
bolas = []
for f in treinos:
    y = carrega(f); on = librosa.onset.onset_detect(y=y, sr=SR, units='samples', backtrack=True, delta=.35)
    for s in on:
        seg = y[s:s + int(.25 * SR)]; pre = y[max(0, s - 4800):s]
        if len(seg) < 4800: continue
        snr = 20 * np.log10(np.abs(seg).max() / (np.sqrt(np.mean(pre ** 2)) + 1e-6)); dec = np.argmax(np.abs(seg[np.argmax(np.abs(seg)):]) < np.abs(seg).max() * .1) / SR
        if snr > 16 and dec < .06: bolas.append((snr, seg * env(len(seg), .001, .12)))
bolas = [b for _, b in sorted(bolas, key=lambda x: -x[0])[:6]]
print('batidas reais de bola:', len(bolas))

# ── síntese
def tenis(dur=.14, f0=2300, f1=3100):  # rangido: glissando tonal com aspereza
    n = int(dur * SR); t = np.arange(n) / SR; f = np.linspace(f0, f1, n) + 140 * np.sin(2 * np.pi * 37 * t)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 + .3 * rng.standard_normal(n)); return (x * env(n, .01, .06)).astype(np.float32)
def pad(dur, notas, corte=1200):  # sintetizador quente: serras desafinadas + filtro
    n = int(dur * SR); t = np.arange(n) / SR; x = np.zeros(n)
    for m in notas:
        f = 440 * 2 ** ((m - 69) / 12)
        for d in (-.07, 0, .06): x += ((2 * ((f * (1 + d / 100) * t + rng.random()) % 1) - 1)) * .25
    x = fx(x / len(notas), Pedalboard([LowpassFilter(corte), Distortion(4), LowpassFilter(corte * 1.4), Reverb(room_size=.9, wet_level=.45, dry_level=.6)]))
    return x
def ruido(n): return rng.standard_normal(int(n)).astype(np.float32)
def bandpass_var(x, f0, f1):  # filtro passa-faixa com centro variando (zumbido de fita)
    out = np.zeros_like(x); blk = 1024; nb = len(x) // blk + 1; zi = None
    import scipy.signal as ss
    for b in range(nb):
        c = f0 * (f1 / f0) ** (b / nb); bb, aa = ss.butter(2, [c * .7 / (SR / 2), min(.99, c * 1.4 / (SR / 2))], 'band')
        seg = x[b * blk:(b + 1) * blk]
        if len(seg) == 0: break
        if zi is None: zi = ss.lfilter_zi(bb, aa) * 0
        out[b * blk:b * blk + len(seg)], zi = ss.lfilter(bb, aa, seg, zi=zi)
    return out
def sub(t_dur=1.6, f0=58, f1=34):
    n = int(t_dur * SR); t = np.arange(n) / SR; f = f1 + (f0 - f1) * np.exp(-t * 6)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.6); return fx(x, Pedalboard([Distortion(6), LowpassFilter(220)]))

amb = z(N); fxb = z(N); mus = z(N)
# 0–11 s · quadra vazia: room tone sobe; bola e tênis distantes, espaçados, com silêncios
put(amb, tone * np.concatenate([np.linspace(0, 1, SR * 3), np.ones(N - SR * 3)]), 0, db(-34))
esp = Pedalboard([HighpassFilter(150), LowpassFilter(3200), Delay(.11, .0, .15), Reverb(room_size=.82, damping=.5, wet_level=.55, dry_level=.25)])
eventos = [(1.3, 'b', 0), (1.75, 'b', 1), (2.05, 'b', 2), (3.4, 't', 0), (4.6, 'b', 3), (5.0, 'b', 4), (7.4, 't', 1), (8.3, 'b', 5)]
for t0, k, i in eventos:
    s = bolas[i % len(bolas)] if k == 'b' and bolas else tenis(f0=2100 + 300 * i, f1=2900 + 200 * i)
    put(fxb, fx(np.concatenate([s, z(SR * 2)]), esp), t0, db(-19 if k == 'b' else -27) * (.6 if t0 > 6.2 else 1))
# sintetizador quente entra no zoom (a partir de 3,5 s), filtro abrindo; recua quando entra a pergunta (6,2 s)
p1 = pad(8, [57, 64, 69, 71, 76], corte=900)  # A, E, A, B, E (add9)
if len(sys.argv) > 3:  # música do Lyria no lugar do sintetizador provisório (o tema começa só com pad e guitarra)
    lm, _ = librosa.load(sys.argv[3], sr=SR); p1 = lm[:len(p1)].astype(np.float32) * 2.2
g = np.interp(np.arange(len(p1)) / SR, [0, 2.5, 4.4, 6.2, 7.5, 8], [0, .55, .7, .35, 0, 0])
put(mus, p1 * g, 3.5, db(-14))
# 10,3–11 s: pequeno silêncio antes da transição (tudo abaixa)
dur_ab = slice(int(10.1 * SR), int(11.0 * SR))
for bus in (amb, fxb, mus): bus[dur_ab] *= np.linspace(1, .05, dur_ab.stop - dur_ab.start)

# 11–21,5 s · REWIND: a própria abertura tocada ao contrário, acelerada no início e freando até o primeiro dia
ini = [0.1, 0.27, 0.44, 0.611, 0.783, 0.957, 1.136, 1.321, 1.515, 1.721, 1.943, 2.183, 2.447, 2.739, 3.063, 3.427, 3.834, 4.293, 4.809, 5.39, 6.043, 6.776, 7.599]; fim = 8.519
base = (amb + fxb + mus)[:int(11 * SR)][::-1].copy()
dur_r = fim + .3; n_r = int(dur_r * SR); tt = np.arange(n_r) / SR
vel = np.interp(tt, [0, 1.5, 4.5, 7.5, dur_r], [4.0, 3.2, 1.9, 1.0, .35])  # velocidade da fita
pos = np.cumsum(vel) % (len(base) - 1)
rev = np.interp(pos, np.arange(len(base)), base).astype(np.float32)
rev = fx(rev, Pedalboard([HighpassFilter(200), LowpassFilter(7000), Distortion(3), Gain(2)]))
put(mus, rev * env(n_r, .05, .4), 11.0, db(-6))
# zumbido de fita: ruído filtrado com centro descendo junto com a velocidade
whir = bandpass_var(ruido(n_r), 3800, 600) * np.interp(tt, [0, .2, dur_r - .5, dur_r], [0, 1, .7, 0])
put(fxb, whir, 11.0, db(-20))
# tique a cada foto (mais fraco quando a fita corre rápido)
for j, a in enumerate(ini):
    clk = ruido(SR * .03) * env(SR * .03, .0005, .025); clk = fx(clk, Pedalboard([HighpassFilter(1800), LowpassFilter(9000)]))
    th = sub(.25, 120, 70) * .5
    put(fxb, clk + th[:len(clk)], 11.0 + a, db(-24 + 10 * (j / 22)))
# 19,5–20,6 s · a imagem encolhe até virar um ponto: queda de fita e um "blip" no ponto amarelo
stop = np.sin(2 * np.pi * np.cumsum(np.linspace(900, 60, int(.8 * SR))) / SR) * env(.8 * SR, .02, .3)
put(fxb, fx(stop, Pedalboard([Distortion(8), LowpassFilter(3000)])), 11.0 + fim - .05, db(-20))
blip = np.sin(2 * np.pi * 1318.5 * np.arange(int(.35 * SR)) / SR) * env(.35 * SR, .003, .3)
put(fxb, fx(blip, Pedalboard([Delay(.18, .35, .3), Reverb(room_size=.7, wet_level=.4)])), 11.0 + fim + .7, db(-22))
# 21,95 s · revelação da data 29.11.2025: impacto grave + corpo, com reverb controlado
imp = sub(2.2); corpo = fx(ruido(.25 * SR) * env(.25 * SR, .001, .2), Pedalboard([LowpassFilter(1800), HighpassFilter(80)])); imp[:len(corpo)] += corpo * .6
put(fxb, fx(np.concatenate([imp, z(SR * 2)]), Pedalboard([Reverb(room_size=.8, damping=.5, wet_level=.3, dry_level=.9)])), 21.95, db(-9))
put(mus, pad(3, [57, 64, 69, 73], corte=1600) * np.interp(np.arange(3 * SR) / SR, [0, .3, 2.0, 3], [0, .6, .5, 0]), 21.95, db(-16))

mix = amb + fxb + mus
mix = fx(mix, Pedalboard([HighpassFilter(28), Compressor(threshold_db=-20, ratio=1.6, attack_ms=20, release_ms=250), Limiter(threshold_db=-1.5)]))
import pyloudnorm as pyln
L = pyln.Meter(SR).integrated_loudness(mix); print(f'loudness {L:.1f} LUFS · pico {20*np.log10(np.abs(mix).max()):.1f} dBFS')
st = np.stack([mix, mix], 1)
# leve abertura estéreo no ambiente (atraso de 12 ms num canal) para espaço
d = int(.012 * SR); st[d:, 1] = mix[d:] * .7 + mix[:-d] * .3
for b, nome in ((amb, 'ambiente'), (fxb, 'efeitos'), (mus, 'musica-provisoria')): sf.write(f'{OUT}/stem-{nome}.wav', b, SR, subtype='PCM_24')
sf.write(f'{OUT}/amostra-abertura-rewind.wav', st, SR, subtype='PCM_24')

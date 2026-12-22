# Echo Replay V15 · etapa 3: trechos de teste com a música do Lyria 4 + sound design + assinatura sonora
import sys, json, numpy as np, librosa, soundfile as sf, pyloudnorm as pyln
from pedalboard import Pedalboard, Reverb, LowpassFilter, HighpassFilter, Compressor, Limiter, Delay, Distortion, Gain
SR = 48000; L = sys.argv[1]; OUT = sys.argv[2]; GRITO = sys.argv[3]; rng = np.random.default_rng(3)
C = json.load(open(L + '/cenas.json'))
def st(x): return x if x.ndim == 2 else np.stack([x, x], 1)
def carrega(f, sr=SR): y, _ = librosa.load(f, sr=sr, mono=False); return st(y.T if y.ndim == 2 else y).astype(np.float32)
def fx(x, ch): return ch(x.T.astype(np.float32), SR).T if x.ndim == 2 else ch(x.astype(np.float32), SR)
def db(x): return 10 ** (x / 20)
def env(n, a, r): n = int(n); e = np.ones(n, np.float32); A = max(1, int(a * SR)); R = max(1, int(r * SR)); e[:A] = np.linspace(0, 1, A); e[-R:] *= np.linspace(1, 0, R); return e
def put(bus, x, t, g=1.0):
    x = st(x); s = int(round(t * SR)); a = max(0, -s); s = max(0, s); e = min(len(bus), s + len(x) - a)
    if e > s: bus[s:e] += x[a:a + e - s] * g
def auto(n, pts):  # automação de volume: pontos (tempo relativo, dB)
    t = np.arange(n) / SR; return db(np.interp(t, [p[0] for p in pts], [p[1] for p in pts]))[:, None].astype(np.float32)
def sub(d=1.8, f0=60, f1=34, k=2.6):
    n = int(d * SR); t = np.arange(n) / SR; f = f1 + (f0 - f1) * np.exp(-t * 6); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * k)
    return fx(x, Pedalboard([Distortion(5), LowpassFilter(240)]))
def ruido(n): return rng.standard_normal(int(n)).astype(np.float32)
def impacto(peso=1.0):  # grave + corpo de ar; "peso" controla o tamanho
    x = sub(1.2 + peso, 62, 32); c = fx(ruido(.18 * SR) * env(.18 * SR, .001, .15), Pedalboard([HighpassFilter(90), LowpassFilter(900 + 1600 * peso)])); x[:len(c)] += c * (.4 + .4 * peso)
    return fx(np.concatenate([x, np.zeros(SR, np.float32)]), Pedalboard([Reverb(room_size=.6 + .2 * peso, damping=.5, wet_level=.2 + .1 * peso, dry_level=.9)]))
def whoosh(d=.8, sobe=True):
    n = int(d * SR); x = ruido(n); import scipy.signal as ss; out = np.zeros(n, np.float32); blk = 512
    for b in range(0, n, blk):
        k = b / n; c = (300 + 5000 * (k if sobe else 1 - k)); bb, aa = ss.butter(2, [c * .6 / (SR / 2), min(.98, c * 1.6 / (SR / 2))], 'band'); out[b:b + blk] = ss.lfilter(bb, aa, x[b:b + blk])
    e = np.sin(np.linspace(0, np.pi, n)) ** 2; return out * e
def master(x, alvo=-14.0):  # compressão leve aqui; loudness e true peak finais via FFmpeg loudnorm em 2 passagens
    return fx(x, Pedalboard([HighpassFilter(25), Compressor(threshold_db=-16, ratio=1.8, attack_ms=25, release_ms=200)])).astype(np.float32)
import subprocess, re, os
def loudnorm(arq, alvo=-14.0, tp=-1.0):
    m = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', arq, '-af', f'loudnorm=I={alvo}:TP={tp}:LRA=14:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(m[m.rindex('{'):m.rindex('}') + 1]); tmp = arq + '.tmp.wav'
    af = f"loudnorm=I={alvo}:TP={tp}:LRA=14:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=48000"
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', arq, '-af', af, '-c:a', 'pcm_s24le', tmp], check=True); os.replace(tmp, arq)

# ── ASSINATURA SONORA DO ECHO (3,6 s): impacto coletivo + motivo de 4 notas em eco + ondas que se propagam
def assinatura():
    n = int(3.6 * SR); t = np.arange(n) / SR; x = np.zeros(n, np.float32)
    x[:int(2.6 * SR)] += sub(2.6, 70, 33, 1.6)[:int(2.6 * SR)] * .9
    golpe = fx(ruido(.09 * SR) * env(.09 * SR, .0005, .08), Pedalboard([HighpassFilter(400), LowpassFilter(6000)])); x[:len(golpe)] += golpe * .5
    notas = [69, 73, 76, 83]  # A, C#, E, B (oitava acima): o mesmo motivo do tema
    for i, m in enumerate(notas):
        f = 440 * 2 ** ((m - 69) / 12); a = int((.06 + i * .125) * SR); d = int(1.1 * SR); tt = np.arange(d) / SR
        nota = (np.sin(2 * np.pi * f * tt) + .35 * np.sin(2 * np.pi * 2 * f * tt) + .15 * np.sin(2 * np.pi * 3.01 * f * tt)) * np.exp(-tt * 3.2) * env(d, .004, .2)
        x[a:a + d] += nota[:n - a] * .22
    # ondas: tremolo que desacelera e some, sobre um pad em A add9
    pad = sum(np.sin(2 * np.pi * 440 * 2 ** ((m - 69) / 12) * t + rng.random() * 6) for m in (57, 64, 69, 71)) / 4
    onda = .5 + .5 * np.cos(2 * np.pi * np.cumsum(np.interp(t, [0, 3.6], [6, 1.5])) / SR); x += (pad * onda * np.interp(t, [0, .3, 1.5, 3.6], [0, .25, .18, 0])).astype(np.float32)
    x = fx(x, Pedalboard([Delay(.375, .35, .28), Reverb(room_size=.88, damping=.45, wet_level=.38, dry_level=.75), LowpassFilter(9000)]))
    x *= np.interp(t, [0, 2.4, 3.6], [1, .8, 0]).astype(np.float32)
    s = np.stack([x, np.roll(x, int(.009 * SR)) * .96], 1); return s / np.abs(s).max() * db(-1.5)
ASS = assinatura(); sf.write(OUT + '/echo-assinatura-sonora.wav', ASS, SR, subtype='PCM_24')

def trecho(nome, a, b, faixas, efeitos=(), extra=None, alvo=-14.0):
    n = int((b - a) * SR); bus = np.zeros((n, 2), np.float32)
    for arq, t_vid, t_musica, g, pts in faixas:  # música: posição no vídeo, ponto de início na faixa, ganho, automação
        m = carrega(L + '/' + arq); m = m[int(t_musica * SR):]
        if pts: m = m * auto(len(m), pts)
        put(bus, m, t_vid - a, db(g))
    for f, t, g in efeitos: put(bus, f, t - a, db(g))
    if extra: extra(bus, a)
    bus *= auto(n, [(0, -40), (.25, 0), (b - a - .6, 0), (b - a, -40)])
    sf.write(f'{OUT}/{nome}.wav', master(bus, alvo), SR, subtype='PCM_24'); loudnorm(f'{OUT}/{nome}.wav', alvo); print(nome, f'{a:.2f}–{b:.2f}s')

S = lambda k, d=0: C[k][0] + d
# 2 · números (S08–S10): a faixa entra com "voltar"; impactos proporcionais em 72 / 144 / 8.640
trecho('teste-2-numeros', S('S08'), S('S11'), [('2-numeros.mp3', S('S08'), 0, -1, None)],
       [(impacto(.4), S('S09', .45), -10), (impacto(.7), S('S09', 2.3), -8), (whoosh(.6), S('S09', 4.1), -18), (impacto(1.0), S('S09', 5.6), -5)])
# 3 · grito (S30–S32): tensão embaixo; a trilha some sob o grito real; explosão nos vídeos dos jogos (S32 + 3,7)
expl = S('S32', 3.7); ini3 = expl - 20.1; g0 = S('S31', 2.0)
def grito(bus, a):
    g = carrega(GRITO); g = fx(g, Pedalboard([HighpassFilter(90), Compressor(threshold_db=-14, ratio=2.5, attack_ms=8, release_ms=120), Gain(2)])); put(bus, g, g0 - a, db(-1))
trecho('teste-3-grito', S('S30'), S('S33'), [('3-grito.mp3', S('S30'), S('S30') - ini3, -2,
       [(0, 0), (g0 - S('S30') - .4, 0), (g0 - S('S30'), -18), (g0 + 4.3 - S('S30'), -18), (g0 + 5.2 - S('S30'), -6), (expl - S('S30') - .05, -6), (expl - S('S30'), 0), (30, 0)])],
       [(impacto(.9), expl, -6)], grito)
# 4 · troféu (S33–S36): faixa do início; sem impactos, a foto é protagonista
trecho('teste-4-trofeu', S('S33'), S('S36P'), [('4-trofeu.mp3', S('S33'), 0, -1, None)])
# 5 · 2027 (S36Q–S39): o drop da faixa (15,9 s) cai no "2027"; quebra curta e impacto no uniforme novo
drop = S('S37', .55); ini5 = drop - 15.9; uni = S('S39', 2.1)
trecho('teste-5-2027', S('S36Q'), S('S40'), [('5-2027.mp3', S('S36Q'), S('S36Q') - ini5, -1,
       [(0, 0), (uni - S('S36Q') - .5, 0), (uni - S('S36Q') - .1, -16), (uni - S('S36Q') + .05, 0), (60, 0)])],
       [(impacto(1.0), drop, -5), (whoosh(.5), uni - .5, -16), (impacto(.8), uni, -7)])
# 6 · encerramento (S43–fim): o golpe final da faixa (~42 s) fecha antes do "Vamos?"; silêncio; assinatura no escudo
ini6 = S('S46') - .2 - 42.0
trecho('teste-6-encerramento', S('S43'), S('S46', 10), [('6-encerramento.mp3', S('S43'), S('S43') - ini6, -1, [(0, 0), (S('S46') - S('S43') + .1, 0), (S('S46') - S('S43') + .6, -60), (60, -60)])],
       [(ASS, S('S46', 3.9), -2)])

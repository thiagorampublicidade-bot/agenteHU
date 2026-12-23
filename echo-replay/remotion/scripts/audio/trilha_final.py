# Echo Replay 2026 · V15 · trilha e sound design completos (direção A, indie eletrônico)
# Uso: python3 -I trilha_final.py <dir_lyria> <dir_stems_abertura> <dir_sons_reais> <grito.wav> <cenas.json> <saida>
# Música: Google Lyria 4 (composição única de 5:00 + trecho do drop de 2027). Efeitos: síntese própria + sons reais dos treinos.
import sys, json, os, subprocess, numpy as np, librosa, soundfile as sf, scipy.signal as ss
from pedalboard import Pedalboard, Reverb, LowpassFilter, HighpassFilter, Compressor, Delay, Distortion, Gain, PeakFilter, HighShelfFilter
LY, AB, REAIS, GRITO, CENAS, OUT = sys.argv[1:7]; os.makedirs(OUT, exist_ok=True)
SR = 48000; DUR = 310.2; N = int(DUR * SR); rng = np.random.default_rng(26)
C = {k: v[0] for k, v in json.load(open(CENAS)).items()}
def S(k, d=0.0): return C[k] + d
def st(x): return x if x.ndim == 2 else np.stack([x, x], 1)
def carrega(f): y, _ = librosa.load(f, sr=SR, mono=False); return st(y.T if y.ndim == 2 else y).astype(np.float32)
def fx(x, ch): return ch(x.T.astype(np.float32), SR).T if x.ndim == 2 else ch(x.astype(np.float32), SR)
def db(x): return 10 ** (x / 20)
def env(n, a, r): n = int(n); e = np.ones(n, np.float32); A = max(1, int(a * SR)); R = max(1, int(r * SR)); e[:A] = np.linspace(0, 1, A); e[-R:] *= np.linspace(1, 0, R); return e
def bus(): return np.zeros((N, 2), np.float32)
def put(b, x, t, g=1.0, pan=0.0):
    x = st(x).copy(); x[:, 0] *= min(1, 1 - pan); x[:, 1] *= min(1, 1 + pan)
    s = int(round(t * SR)); a = max(0, -s); s = max(0, s); e = min(N, s + len(x) - a)
    if e > s: b[s:e] += x[a:a + e - s] * g
def curva(pts):  # automação em dB sobre a linha do tempo do vídeo
    t = np.arange(N) / SR; return db(np.interp(t, [p[0] for p in pts], [p[1] for p in pts]))[:, None].astype(np.float32)
def ruido(n): return rng.standard_normal(int(n)).astype(np.float32)

# ── síntese de efeitos (cada família com variações, para não repetir o mesmo som)
def sub(d=1.8, f0=60, f1=34, k=2.6):
    n = int(d * SR); t = np.arange(n) / SR; f = f1 + (f0 - f1) * np.exp(-t * 6); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * k)
    return fx(x, Pedalboard([Distortion(5), LowpassFilter(240)]))
def impacto(peso=1.0, brilho=1.0):
    x = sub(1.0 + peso, 58 + 8 * peso, 32); c = fx(ruido(.18 * SR) * env(.18 * SR, .001, .15), Pedalboard([HighpassFilter(90), LowpassFilter((900 + 1800 * peso) * brilho)])); x[:len(c)] += c * (.35 + .4 * peso)
    return fx(np.concatenate([x, np.zeros(SR, np.float32)]), Pedalboard([Reverb(room_size=.55 + .25 * peso, damping=.5, wet_level=.18 + .12 * peso, dry_level=.9)]))
def whoosh(d=.7, sobe=True, f0=300, f1=5200):
    n = int(d * SR); x = ruido(n); out = np.zeros(n, np.float32); blk = 512
    for b in range(0, n, blk):
        k = b / n; c = f0 + (f1 - f0) * (k if sobe else 1 - k); bb, aa = ss.butter(2, [c * .6 / (SR / 2), min(.98, c * 1.6 / (SR / 2))], 'band'); out[b:b + blk] = ss.lfilter(bb, aa, x[b:b + blk])
    return out * (np.sin(np.linspace(0, np.pi, n)) ** 2)
def spray(d=1.2, tom=5200, chacoalha=False):  # jato de spray: chiado com pressão variando + bico; opcional: lata chacoalhando antes
    n = int(d * SR); t = np.arange(n) / SR; x = ruido(n)
    bb, aa = ss.butter(2, [tom * .55 / (SR / 2), min(.98, tom * 1.9 / (SR / 2))], 'band'); x = ss.lfilter(bb, aa, x)
    pres = np.clip(np.interp(t, [0, .04, .2, d - .15, d], [0, 1, .85, .7, 0]) + .12 * np.sin(2 * np.pi * 9 * t) * (t > .2), 0, 1); x = x * pres
    if chacoalha:
        pre = np.zeros(int(.5 * SR), np.float32)
        for k in range(4):
            s = int((.02 + k * .11) * SR); cl = fx(ruido(.035 * SR) * env(.035 * SR, .001, .03), Pedalboard([HighpassFilter(1500), PeakFilter(3200, 8, 2)])); pre[s:s + len(cl)] += cl * .7
        x = np.concatenate([pre, x])
    return fx(x, Pedalboard([HighShelfFilter(9000, -4), Reverb(room_size=.3, wet_level=.12, dry_level=.95)]))
def nota(m, d=.6, timbre='pluck'):
    n = int(d * SR); t = np.arange(n) / SR; f = 440 * 2 ** ((m - 69) / 12)
    if timbre == 'pluck': x = (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 7)
    else: x = (np.sin(2 * np.pi * f * t) + .5 * np.sign(np.sin(2 * np.pi * f * t)) * .15) * np.exp(-t * 18)  # blip digital
    return (x * env(n, .002, .05)).astype(np.float32)
def tique(f=2400): return fx(ruido(.012 * SR) * env(.012 * SR, .0005, .01), Pedalboard([HighpassFilter(f), LowpassFilter(f * 3)]))
def baque(peso=.5): return fx(sub(.6 + peso * .4, 90, 45, 5) , Pedalboard([LowpassFilter(400)]))

# sons reais: batidas de bola e rangidos tirados dos vídeos de treino (sem música de fundo)
def reais():
    bolas = []
    for f in sorted(os.listdir(REAIS)):
        if not f.startswith('treino_'): continue
        y, _ = librosa.load(os.path.join(REAIS, f), sr=SR); on = librosa.onset.onset_detect(y=y, sr=SR, units='samples', backtrack=True, delta=.35)
        for s in on:
            seg = y[s:s + int(.3 * SR)]; pre = y[max(0, s - 4800):s]
            if len(seg) < 4800: continue
            snr = 20 * np.log10(np.abs(seg).max() / (np.sqrt(np.mean(pre ** 2)) + 1e-6)); pk = np.argmax(np.abs(seg)); dec = np.argmax(np.abs(seg[pk:]) < np.abs(seg).max() * .1) / SR
            if snr > 15 and dec < .07: bolas.append((snr, (seg * env(len(seg), .001, .14)).astype(np.float32)))
    return [b for _, b in sorted(bolas, key=lambda x: -x[0])[:10]]
BOLAS = reais(); print('batidas reais:', len(BOLAS))
QUADRA = Pedalboard([HighpassFilter(140), LowpassFilter(4200), Reverb(room_size=.78, damping=.5, wet_level=.4, dry_level=.5)])
def rangido(f0=2200, f1=3000, d=.13):
    n = int(d * SR); t = np.arange(n) / SR; f = np.linspace(f0, f1, n) + 120 * np.sin(2 * np.pi * 41 * t)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 + .3 * ruido(n)) * env(n, .01, .05)).astype(np.float32)

# ═════ MÚSICA
mus = bus()
full = carrega(f'{LY}/full-1.mp3'); d27 = carrega(f'{LY}/5-2027.mp3')
ab = carrega(f'{AB}/stem-musica-provisoria.wav')  # tema do Lyria (teste 1) + rewind feito com ele, já aprovados na amostra
def trecho_full(t0, t1, desloc, fi=.05, fo=.05):  # posição no vídeo [t0,t1) ← fonte (t + desloc)
    a = int((t0 + desloc) * SR); x = full[a:a + int((t1 - t0) * SR)].copy(); x *= np.minimum(env(len(x), fi, fo), 1)[:, None]; put(mus, x, t0)
x = ab[:int(22.6 * SR)].copy(); x *= np.interp(np.arange(len(x)) / SR, [0, 21.9, 22.6], [1, 1, 0])[:, None]; put(mus, x, 0, db(-1))
trecho_full(21.3, 205.0, 0.0, fi=.6)                       # origem → grito: composição única, sem cortes
trecho_full(205.0, 241.6, 0.8, fi=.05, fo=1.0)             # corta 0,8 s do silêncio: a explosão cai nos vídeos dos jogos (207,2 s)
ini27 = S('S37', .55) - 15.9                               # drop do trecho de 2027 no "2027"
a = int((240.6 - ini27) * SR); x = d27[a:a + int((264.2 - 240.6) * SR)].copy(); x *= env(len(x), 1.0, 1.0)[:, None]; put(mus, x, 240.6, db(-.5))
trecho_full(263.2, 300.6, 0.0, fi=1.0, fo=.4)              # volta à composição: Echo Social, agradecimento, clímax; corta para o "Vamos?"
uni = S('S39', 2.1); g0 = S('S31', 2.0); g1 = g0 + 4.3
mus *= curva([(0, 0), (g0 - .5, 0), (g0, -20), (g1, -20), (g1 + .8, -4), (205, -4), (205.1, 0),
              (uni - .55, 0), (uni - .1, -16), (uni + .05, 0), (DUR, 0)])

# ═════ AMBIENTE E SONS DE QUADRA
amb = bus(); efx = bus()
put(amb, carrega(f'{AB}/stem-ambiente.wav')[:int(22.6 * SR)], 0)
put(efx, carrega(f'{AB}/stem-efeitos.wav')[:int(24 * SR)], 0)  # abertura, rewind e impacto da data (amostra aprovada)
# tensão (S26–S28): passos, tênis e bola no ginásio, como pulsação por baixo da música
t = S('S26')
for k in range(16):
    tk = t + .3 + k * 1.02 + rng.uniform(-.06, .06)
    if k % 2 == 0 and BOLAS: put(amb, fx(np.concatenate([BOLAS[k % len(BOLAS)], np.zeros(SR, np.float32)]), QUADRA), tk, db(-17), pan=rng.uniform(-.4, .4))
    if k % 3 == 1: put(amb, fx(np.concatenate([rangido(2000 + 90 * k, 2900 + 60 * k), np.zeros(SR // 2, np.float32)]), QUADRA), tk + .45, db(-25), pan=rng.uniform(-.5, .5))

# ═════ EFEITOS SINCRONIZADOS (mapa sonoro)
E = []  # (som, tempo, ganho dB, pan)
GRAF = [('S06', 1.15, 1.0), ('S06', 2.55, 1.5), ('S07', 1.5, 1.0), ('S10', 2.6, 1.6), ('S18M', 5.15, 1.0), ('S19', 5.0, 1.3), ('S25', .6, 1.9),
        ('S29', 9.25, 1.7), ('S31', 4.45, 1.5), ('S32', .55, 1.4), ('S37', 1.15, 1.9), ('S40', 1.8, 1.5), ('S45', .8, 1.7), ('S46', .35, 1.35)]
for i, (c, t0, d) in enumerate(GRAF):
    grande = c in ('S31', 'S37', 'S45', 'S46'); sp = spray(d, 4300 + 350 * (i % 5), chacoalha=grande)
    E.append((sp, S(c, t0) - (.5 if grande else 0), -24 if not grande else -21, (-.3, .3)[i % 2]))
E += [(impacto(.35), S('S09', .45), -13, 0), (impacto(.65), S('S09', 2.3), -10, 0), (whoosh(.7), S('S09', 4.0), -20, 0), (impacto(1.0), S('S09', 5.6), -6, 0)]   # 72 / 144 / 8.640
E += [(whoosh(.6, f0=500), S('S12') - .2, -24, 0)]                                                                                                     # GABI E CAROL
for c in ('S15', 'S17'):                                                                                                                                # retratos no ritmo
    for i in range(8): E.append((fx(np.concatenate([nota([69, 73, 76, 83][i % 4] + (12 if c == 'S17' else 0)), np.zeros(SR // 2, np.float32)]), Pedalboard([Delay(.375, .3, .25), Reverb(room_size=.5, wet_level=.25)])), S(c, .2 + i * .95), -27, (-.35, .35)[i % 2]))
E += [(whoosh(1.0, f0=400, f1=3000), S('S18M') - .6, -22, 0)]                                                                                          # Manu: muda a intensidade
for i, tp in enumerate([1.0, 2.3, 3.9, 5.4]):                                                                                                         # bolas, rede, site, assistente
    E.append((fx(np.concatenate([nota(81 + [0, 4, 7, 11][i], .25, 'blip'), np.zeros(SR // 3, np.float32)]), Pedalboard([Delay(.12, .2, .2)])), S('S20', tp), -26, 0))
E += [(whoosh(.5, f0=800, f1=6000), S('S21') - .25, -24, 0)]                                                                                          # Echo TV
E += [(impacto(.45, .7), S('S26', 1.45), -12, 0)]                                                                                                     # FOI FÁCIL.
for k in range(36): E.append((tique(2000 + 60 * k), S('S27', k * .025), -30, 0))                                                                       # placar girando
E += [(baque(.4), S('S27', 2.05), -14, -.3), (baque(.5), S('S27', 2.75), -13, .3), (impacto(.7), S('S27', 3.5), -9, 0)]                                 # derrotas / empates / VITÓRIAS
E += [(baque(.3), S('S28', 0), -16, 0), (baque(.4), S('S28', 1.5), -15, 0), (baque(.55), S('S28', 3.0), -13, 0)]
E += [(impacto(.45), S('S29', .95), -11, 0), (impacto(.7), S('S29', 1.85), -9, 0), (impacto(1.0), S('S29', 9.15), -6, 0)]                               # Voltou / Treinou / Tentou de novo
for g, a in ((0, 2.75), (1, 5.95)):
    for m in range(4): E.append((whoosh(.35, f0=1200, f1=7000), S('S29', a + m * .32) - .1, -30, (-.6 + m * .4)))                                       # colunas de vídeo entrando
E += [(impacto(.95), S('S32', 3.7), -6, 0)]                                                                                                           # explosão nos jogos
E += [(impacto(1.0, 1.2), S('S37', .55), -5, 0), (whoosh(.5), uni - .5, -17, 0), (impacto(.8), uni, -7, 0)]                                           # 2027 / uniforme novo
E += [(whoosh(.9, sobe=False, f0=300, f1=3500), S('S43', 2.6), -24, 0), (impacto(.9), S('S45', .5), -6, 0)]                                            # comparação / 2027 COMEÇA AGORA
for som, t0, g, pan in E: put(efx, som, t0, db(g), pan)

# ═════ VOZES REAIS: o grito das atletas, limpo com moderação
voz = bus(); gr = carrega(GRITO)
gr = fx(gr, Pedalboard([HighpassFilter(100), PeakFilter(250, -2.5, 1.0), PeakFilter(3000, 2.0, 1.0), Compressor(threshold_db=-16, ratio=2.5, attack_ms=8, release_ms=120), Gain(2)]))
put(voz, gr, g0, db(4))

# ═════ ASSINATURA SONORA (escudo)
sig = bus(); ass, _ = sf.read(f'{AB}/../t3/echo-assinatura-sonora.wav', dtype='float32'); put(sig, ass, S('S46', 3.9), db(-2))

# ═════ MIX, STEMS E MASTERS
G = {'musica': (mus, -1.0), 'ambiente': (amb, 0.0), 'efeitos': (efx, 0.0), 'vozes': (voz, 0.0), 'assinatura': (sig, 0.0)}
os.makedirs(f'{OUT}/stems', exist_ok=True); mix = bus()
for k, (b, g) in G.items():
    b *= db(g); sf.write(f'{OUT}/stems/{k}.wav', b, SR, subtype='PCM_24'); mix += b
pre = fx(mix, Pedalboard([HighpassFilter(25), Compressor(threshold_db=-16, ratio=1.6, attack_ms=25, release_ms=220)]))
sf.write(f'{OUT}/pre-master.wav', pre, SR, subtype='PCM_24')
def loudnorm(src, dst, alvo, tp=-1.0, lra=16):
    m = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', src, '-af', f'loudnorm=I={alvo}:TP={tp}:LRA={lra}:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
    af = f"loudnorm=I={alvo}:TP={tp}:LRA={lra}:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=48000"
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-af', af, '-c:a', 'pcm_s24le', dst], check=True); print(dst, j['input_i'], '→', alvo)
loudnorm(f'{OUT}/pre-master.wav', f'{OUT}/echo-replay-v15-master-redes.wav', -14.0)
sf.write(f'{OUT}/pre-evento.wav', fx(mix, Pedalboard([HighpassFilter(25)])), SR, subtype='PCM_24')  # sem compressão de barramento: mais dinâmica para a sala
loudnorm(f'{OUT}/pre-evento.wav', f'{OUT}/echo-replay-v15-master-evento.wav', -18.0, lra=20)

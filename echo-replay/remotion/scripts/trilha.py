# Trilha PROVISÓRIA sintetizada (autoria própria, uso livre) + efeitos alinhados às cenas.
# Não é a música final: serve para o animatic ter ritmo, silêncios e impactos nos lugares certos.
import json, math, os, sys, wave
import numpy as np
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 44100
C = json.load(open(os.path.join(R, 'src/dados/cenas.json')))
INI = {}; a = 0
for c in C: INI[c['id']] = (a, c['dur'], c['ato']); a += c['dur']
TOT = a; N = int(TOT * SR) + SR
mus = np.zeros(N); sfx = np.zeros(N)
rng = np.random.default_rng(7)
def T(cena, x=0.0): return INI[cena][0] + x
def put(buf, t, sig, g=1.0):
    i = int(t * SR); j = min(N, i + len(sig))
    if i < N and j > i: buf[i:j] += sig[:j - i] * g
def env(n, a=.005, r=.3):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r); return e
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def piano(m, dur=2.5, v=.25):
    n = int(dur * SR); t = np.arange(n) / SR; f = hz(m)
    s = sum(np.sin(2 * np.pi * f * k * t) * (.6 ** (k - 1)) for k in range(1, 5))
    return s * env(n, .004, .7 + 50 / f) * v
def pad(ms, dur, v=.08):
    n = int(dur * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for m in ms:
        for d in (-.07, 0, .07): s += np.sin(2 * np.pi * hz(m + d) * t)
    a = np.minimum(1, t / 1.2) * np.minimum(1, (dur - t) / 1.2).clip(0, 1); return s * a * v / len(ms)
def kick(v=.9):
    n = int(.45 * SR); t = np.arange(n) / SR; f = 50 + 120 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) * v
def noise(dur, decay, v, hp=False):
    n = int(dur * SR); x = rng.standard_normal(n)
    if hp: x = np.diff(np.concatenate([[0], x]))
    return x * np.exp(-np.arange(n) / SR / decay) * v
def snare(v=.35): return noise(.25, .06, v) + 0 * np.sin(2 * np.pi * 190 * np.arange(int(.25 * SR)) / SR) * np.exp(-np.arange(int(.25 * SR)) / SR * 25) * v
def hat(v=.08): return noise(.06, .015, v, True)
def lp(x, k=.05):
    y = np.zeros_like(x); acc = 0.0
    # filtro de um polo (vetorizado em blocos)
    from itertools import accumulate
    return np.array(list(accumulate(x, lambda s, v: s + k * (v - s))))
# ── música por ato: progressão C G Am F (I V vi IV), clima muda por ato
PROG = [[48, 55, 60, 64, 67], [43, 50, 55, 59, 62], [45, 52, 57, 60, 64], [41, 48, 53, 57, 60]]
def secao(t0, t1, bpm, modo):
    b = 60 / bpm; bar = 4 * b; t = t0; k = 0
    while t < t1 - .05:
        ch = PROG[k % 4]; d = min(bar, t1 - t)
        if modo in ('pad', 'piano', 'beat', 'trailer', 'final', 'leve'): put(mus, t, pad([m + 12 for m in ch[1:4]], d + .6, .05 if modo != 'final' else .08))
        if modo in ('piano', 'leve', 'final', 'beat'):
            arp = [ch[2] + 12, ch[3] + 12, ch[4] + 12, ch[3] + 12]
            for i in range(8 if modo != 'piano' else 4):
                tt = t + i * bar / (8 if modo != 'piano' else 4)
                if tt < t1: put(mus, tt, piano(arp[i % 4], 2.0, .1 if modo != 'final' else .13))
            put(mus, t, piano(ch[0], 3, .16))
        if modo in ('beat', 'trailer'):
            for i in range(4):
                tt = t + i * b
                if tt >= t1: break
                put(mus, tt, kick(.7 if modo == 'beat' else 1.0))
                if i % 2: put(mus, tt, snare(.22 if modo == 'beat' else .4))
                for h in range(2): put(mus, tt + h * b / 2, hat(.06))
        t += bar; k += 1
A = {n: (min(INI[c['id']][0] for c in C if c['ato'] == n), max(INI[c['id']][0] + INI[c['id']][1] for c in C if c['ato'] == n)) for n in range(1, 10)}
secao(*A[1], 80, 'pad')
secao(A[2][0], A[2][1], 80, 'piano')
secao(*A[3], 112, 'beat')
secao(*A[4], 96, 'leve')
secao(A[5][0], T('S25'), 80, 'piano')                 # S25: corta para o silêncio
secao(T('S25', 1.8), A[5][1], 80, 'pad')
secao(*A[6], 124, 'trailer')
secao(A[7][0], T('S35', .9), 70, 'pad')               # S35 abre com silêncio
secao(T('S35', .9), A[7][1], 70, 'final')
secao(*A[8], 128, 'trailer')
secao(A[9][0], T('S45', 3.6), 80, 'final')
put(mus, T('S45', 3.6), pad([48, 55, 60, 64, 67, 72], 2.6, .12))
put(mus, T('S45', 3.6), piano(48, 3, .25)); put(mus, T('S45', 3.6), piano(60, 3, .2))
# ── efeitos
def whoosh(d=.6, v=.25):
    n = int(d * SR); x = rng.standard_normal(n); e = np.sin(np.pi * np.arange(n) / n) ** 2; return lp(x, .08) * e * v * 3
def soma(*xs):
    n = max(len(x) for x in xs); o = np.zeros(n)
    for x in xs: o[:len(x)] += x
    return o
def impacto(v=.8): return soma(kick(v), noise(.5, .12, v * .35))
def boom(v=1.0):
    n = int(2.2 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * (38 + 40 * np.exp(-t * 6)) * t) * np.exp(-t * 1.6) + noise(2.2, .3, .3)) * v
def tick(v=.18): return noise(.03, .006, v, True)
def papel(v=.25): return lp(noise(.35, .09, 1, True), .35) * v
def spray(d, v=.12):
    n = int(d * SR); x = noise(d, 99, 1, True); e = np.minimum(1, np.arange(n) / SR / .05) * np.minimum(1, (n - np.arange(n)) / SR / .2).clip(0, 1); return x * e * v
def riser(d=1.2, v=.3):
    n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * np.cumsum(200 + 1400 * (t / d) ** 2) / SR) * .3 + rng.standard_normal(n) * .4) * (t / d) ** 2 * v
def rebobina(d=2.6, v=.25):
    n = int(d * SR); t = np.arange(n) / SR; f = 300 + 900 * (t / d) ** 1.5; return (np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .2 + rng.standard_normal(n) * .3) * v * (1 - .5 * np.cos(2 * np.pi * 9 * t)) * .5
def sino(m=84, v=.2): return soma(piano(m, 3, v), piano(m + 7, 3, v * .5))
def apito(v=.15):
    n = int(.5 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * (2800 + 80 * np.sin(2 * np.pi * 40 * t)) * t) * np.minimum(1, t / .02) * np.minimum(1, (.5 - t) / .05) * v
def bip(v=.1): return np.sin(2 * np.pi * 1800 * np.arange(int(.05 * SR)) / SR) * v
put(sfx, T('S03', 1.7), rebobina()); put(sfx, T('S03', 4.35), sino(96, .15))
put(sfx, T('S04', .4), whoosh(.7, .15))
put(sfx, T('S05', 5.2), papel(.3)); put(sfx, T('S06', .95), papel(.35)); put(sfx, T('S06', 2.8), spray(1.3))
put(sfx, T('S07', 4.3), whoosh(.6, .2))
put(sfx, T('S08', 1.1), impacto(.8))
for i in range(72): put(sfx, T('S08', 1.45 + 2.15 * math.sqrt(i / 71)), tick())
put(sfx, T('S09', .5), impacto(.9)); put(sfx, T('S09', 2.3), whoosh(.7, .2)); put(sfx, T('S09', 4.7), riser(.9)); put(sfx, T('S09', 5.6), boom(.7)); put(sfx, T('S09', 7.1), whoosh(.5, .2))
put(sfx, T('S10', 3.0), spray(1.4))
put(sfx, T('S12', .1), whoosh(.6, .25)); put(sfx, T('S12', .7), sino(88, .1)); put(sfx, T('S12', 4.85), whoosh(.6, .15))
put(sfx, T('S13', 3.0), impacto(.5)); put(sfx, T('S14', .3), whoosh(1.4, .2)); put(sfx, T('S14', .3), sino(91, .1))
put(sfx, T('S15', 3.7), whoosh(.7, .2)); put(sfx, T('S17', 3.0), whoosh(.7, .2)); put(sfx, T('S17', 6.0), whoosh(.7, .2))
put(sfx, T('S19', 5.0), spray(1.2))
for k in range(12): put(sfx, T('S20', .3 + k * .45), noise(.08, .03, .12))   # bola quicando/rolando
for i in range(3):
    for j in range(10): put(sfx, T('S21', .45 + i + j * .08), bip(.05))
put(sfx, T('S22', 5.0), papel(.3)); put(sfx, T('S23', .1), papel(.35)); put(sfx, T('S23', 2.7), papel(.35)); put(sfx, T('S23', 5.0), whoosh(.6, .25))
put(sfx, T('S24', 3.2), papel(.4)); put(sfx, T('S25', .6), spray(1.8))
for i in range(5): put(sfx, T('S26', .25 + i * .32), kick(.5))
for j in range(9): put(sfx, T('S27', j * .1), bip(.06))
put(sfx, T('S27', 2.05), impacto(.5)); put(sfx, T('S27', 2.75), impacto(.5)); put(sfx, T('S27', 3.5), boom(.8))
for x in (0, 1.65, 3.3): put(sfx, T('S28', x), impacto(.6))
put(sfx, T('S29', .85), whoosh(.4, .3)); put(sfx, T('S29', 2.0), boom(.8)); put(sfx, T('S29', 2.8), whoosh(.4, .3)); put(sfx, T('S29', 3.05), spray(1.8))
put(sfx, T('S31', .2), apito()); put(sfx, T('S31', 1.4), impacto(.4)); put(sfx, T('S32', .55), spray(1.3))
put(sfx, T('S35', .9), riser(1.6, .15)); put(sfx, T('S35', 2.5), sino(84, .25)); put(sfx, T('S36', 4.6), riser(.9, .3))
put(sfx, T('S37', .55), boom(1.0))
a = 0
for d in [1.0, 1.2, 1.1, .9, .9, 1.2, 1.7]: put(sfx, T('S38', a), impacto(.6)); a += d
for i in range(3): put(sfx, T('S39', 2.2 + i * .25), whoosh(.5, .2))
put(sfx, T('S40', 1.7), spray(1.4)); put(sfx, T('S43', 1.0), whoosh(2.2, .12))
put(sfx, T('S45', .5), boom(.9)); put(sfx, T('S45', .9), spray(1.6)); put(sfx, T('S45', 3.6), sino(84, .2))
# silêncios intencionais: abaixa a música antes do troféu e na frase de estatística
def duck(t0, t1, g, rampa=.4):
    i0, i1 = int(t0 * SR), int(t1 * SR); n = i1 - i0; e = np.ones(n) * g; r = int(rampa * SR)
    e[:r] = np.linspace(1, g, r); e[-r:] = np.linspace(g, 1, r); mus[i0:i1] *= e
duck(T('S35'), T('S35', 1.1), .0, .3)
x = mus * .8 + sfx
x = np.tanh(x * 1.2) / np.tanh(1.2) * .85
fade = int(2 * SR); x[int(TOT * SR) - fade:int(TOT * SR)] *= np.linspace(1, 0, fade); x = x[:int(TOT * SR)]
st = np.stack([x, np.roll(x, 90)], 1)
out = os.path.join(R, 'public/audio/trilha-provisoria.wav'); os.makedirs(os.path.dirname(out), exist_ok=True)
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('trilha provisória', round(TOT, 1), 's →', out)

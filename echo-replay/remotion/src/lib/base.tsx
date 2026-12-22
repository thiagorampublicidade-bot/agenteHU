// Biblioteca de movimento V14.1 — tempo em segundos, curvas com intenção, fotos/placeholders, texto e grafite.
import React, { useLayoutEffect, useRef } from 'react';
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from 'remotion';
import FOTOS from '../gerado/fotos.json';
import AJUSTES from '../dados/ajustes.json';
import SPRAYS from '../gerado/sprays.json';
import CENAS from '../dados/cenas.json';
// @ts-ignore — motor de spray v13 (JS puro, copiado pelo prep)
import MOTOR from '../gerado/motor.js';

export const FPS = 30;
export const AM = '#FFD500', PR = '#0A0A0B', OFF = '#F4F4F2', CZ = '#AEAEB3', GR = '#1A1A1E', PAPEL = '#F1EDE4';

// ── tipografia: três níveis
export const EST = (s: number, ls = '-.04em'): React.CSSProperties => ({ fontFamily: 'Archivo', fontWeight: 900, fontStretch: '125%', fontSize: s, letterSpacing: ls, lineHeight: .8, whiteSpace: 'nowrap' });
export const ROT = (s: number): React.CSSProperties => ({ fontFamily: 'Archivo', fontWeight: 800, fontStretch: '100%', fontSize: s, letterSpacing: '.02em', lineHeight: .9, whiteSpace: 'nowrap' });
export const GE = (s: number, w = 500): React.CSSProperties => ({ fontFamily: 'Geist', fontWeight: w, fontSize: s, letterSpacing: '-.01em', lineHeight: 1.14 });

// ── textos aprovados: os componentes só leem daqui (conferido contra o roteiro em scripts/conferir.js)
const TX: Record<string, string[]> = Object.fromEntries((CENAS as any[]).map((c) => [c.id, c.textos]));
export const tx = (cena: string, i: number) => { const v = TX[cena]?.[i]; if (v === undefined) throw new Error(`texto ${cena}[${i}]`); return v; };
export const up = (s: string) => s.toLocaleUpperCase('pt-BR');
// divide uma linha aprovada em pedaços visuais; falha se os pedaços não recompõem o texto exato
export const divide = (texto: string, ...pedacos: string[]) => { if (pedacos.join(' ') !== texto) throw new Error(`divisão não confere: "${texto}" ≠ "${pedacos.join(' ')}"`); return pedacos; };

// ── tempo e curvas
export const useT = () => useCurrentFrame() / FPS;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const E = {
  impacto: Easing.bezier(.16, 1, .3, 1),     // chega rápido e assenta
  leve: Easing.bezier(.25, .1, .25, 1),
  suave: Easing.bezier(.45, 0, .2, 1),
  precisao: Easing.bezier(.65, 0, .35, 1),   // estrutural, simétrica
  contempla: Easing.bezier(.37, 0, .63, 1),  // câmera lenta
  acelera: Easing.bezier(.7, 0, .84, 0),     // sai disparando
  freia: Easing.bezier(.05, .7, .1, 1),      // speed ramp
  linear: (x: number) => x,
};
export const p = (t: number, a: number, b: number, e: (x: number) => number = E.suave) => e(clamp((t - a) / (b - a)));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
// mola controlada (elasticidade discreta), em segundos
export const mola = (t: number, t0: number, { k = 170, c = 18 } = {}) => {
  if (t <= t0) return 0; const x = t - t0, w0 = Math.sqrt(k), z = c / (2 * w0);
  if (z >= 1) return 1 - Math.exp(-w0 * x) * (1 + w0 * x);
  const wd = w0 * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w0 * x) * (Math.cos(wd * x) + z * w0 / wd * Math.sin(wd * x));
};
// tremor de impacto (decai)
export const tremor = (t: number, t0: number, amp = 8, dur = .35, seed = 1) => {
  const x = t - t0; if (x < 0 || x > dur) return [0, 0]; const k = (1 - x / dur) ** 2 * amp; const f = Math.floor(x * 30);
  return [(random(`tx${seed}-${f}`) - .5) * 2 * k, (random(`ty${seed}-${f}`) - .5) * 2 * k];
};

// ── quadro e câmera
export const Fundo: React.FC<{ cor: string; children?: React.ReactNode; style?: React.CSSProperties }> = ({ cor, children, style }) => <AbsoluteFill style={{ background: cor, overflow: 'hidden', ...style }}>{children}</AbsoluteFill>;
export const Cam: React.FC<{ s?: number; x?: number; y?: number; r?: number; ox?: number; oy?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ s = 1, x = 0, y = 0, r = 0, ox = 960, oy = 540, children, style }) =>
  <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${ox}px ${oy}px`, transform: `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`, ...style }}>{children}</div>;
export const Abs: React.FC<{ x?: number; y?: number; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x = 0, y = 0, w, h, style, children }) =>
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...style }}>{children}</div>;

// ── fotos: arquivo real (public/fotos/NN.ext) ou placeholder no mesmo espaço, com a mesma câmera
type Aj = { escala?: number; dx?: number; dy?: number; foco?: [number, number]; escurecer?: number };
const RAZOES: [string, number][] = [['16:9', 16 / 9], ['3:2', 1.5], ['4:3', 4 / 3], ['5:4', 1.25], ['1:1', 1], ['4:5', .8], ['3:4', .75], ['2:3', 2 / 3], ['9:16', 9 / 16]];
export const razao = (w: number, h: number) => { const r = w / h; const a = RAZOES.find(([, v]) => Math.abs(v - r) / v < .025); return a ? a[0] : `${(r >= 1 ? r : 1 / r).toFixed(2).replace('.', ',')}:1`; };

const Placeholder: React.FC<{ id: string; w: number; h: number; prop: string; foco: [number, number]; recorte?: boolean; mini?: boolean }> = ({ id, w, h, prop, foco, recorte, mini }) => {
  const F = (FOTOS as any)[id]; const m = Math.min(w, h); const k = clamp(m * .15, 16, 104);
  return <div style={{ position: 'absolute', inset: 0, background: '#2C2C31', overflow: 'hidden' }}>
    <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
      <path d="M0 0L100 100M100 0L0 100" stroke="#38383E" strokeWidth={.4} vectorEffect="non-scaling-stroke" />
      <rect x="0" y="0" width="100" height="100" fill="none" stroke="#55555C" strokeWidth={3} vectorEffect="non-scaling-stroke" />
    </svg>
    {recorte && <svg viewBox="0 0 100 125" preserveAspectRatio="xMidYMax meet" style={{ position: 'absolute', left: '8%', bottom: 0, width: '84%', height: '90%' }}>
      <path d={id === '36' ? 'M30 20 h40 v8 c0 22 -10 32 -16 34 v14 h10 v8 h-28 v-8 h10 v-14 c-6 -2 -16 -12 -16 -34z M22 112 h56 v13 h-56z'
        : 'M50 8 c11 0 18 9 18 21 c0 13 -8 23 -18 23 c-10 0 -18 -10 -18 -23 c0 -12 7 -21 18 -21z M16 125 c0 -38 12 -60 34 -60 c22 0 34 22 34 60z'} fill="#34343A" stroke="#6B6B72" strokeWidth={1} strokeDasharray="3 3" /></svg>}
    {!mini && <div style={{ position: 'absolute', left: `${foco[0]}%`, top: `${foco[1]}%`, width: 46, height: 46, marginLeft: -23, marginTop: -23, border: '2px solid rgba(216,216,220,.45)', borderRadius: '50%' }}>
      <div style={{ position: 'absolute', left: 21, top: -10, width: 2, height: 64, background: 'rgba(216,216,220,.35)' }} /><div style={{ position: 'absolute', top: 21, left: -10, height: 2, width: 64, background: 'rgba(216,216,220,.35)' }} /></div>}
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '6%', gap: k * .2, color: '#D8D8DC' }}>
      <div style={{ fontFamily: 'Geist', fontWeight: 800, fontSize: k, letterSpacing: '.02em', lineHeight: 1 }}>FOTO {id}</div>
      {!mini && m > 200 && <><div style={{ fontFamily: 'Geist', fontWeight: 600, fontSize: k * .3, letterSpacing: '.08em', lineHeight: 1.15 }}>{up(F.nome)}</div>
        <div style={{ fontFamily: 'Geist', fontWeight: 500, fontSize: k * .24, letterSpacing: '.1em', color: '#9A9AA2' }}>{prop}</div></>}
    </div></div>;
};

export type FotoP = { id: string; x: number; y: number; w: number; h: number; rot?: number; s?: number; px?: number; py?: number; foco?: [number, number];
  op?: number; clip?: string; blur?: number; escurecer?: number; recorte?: boolean; mini?: boolean; prop?: string; style?: React.CSSProperties; moldura?: boolean; fita?: number; alt?: number };
export const Foto: React.FC<FotoP> = (P) => {
  const F = (FOTOS as any)[P.id]; if (!F) throw new Error('foto ' + P.id);
  const aj: Aj = (AJUSTES as any)[P.id] || {}; const foco = aj.foco || P.foco || [50, 50];
  const s = (P.s ?? 1) * (aj.escala ?? 1), dx = (P.px ?? 0) + (aj.dx ?? 0) * P.w / 100, dy = (P.py ?? 0) + (aj.dy ?? 0) * P.h / 100;
  const semRecorte = P.recorte && !F.recorte && !!F.arquivo; // recorte ainda não feito: usa a foto inteira no mesmo espaço
  const src = P.recorte ? (F.recorte || F.arquivo) : F.arquivo; // placeholder: zoom limitado a 1,3 para o rótulo não cobrir textos (foto real usa a escala inteira)
  const prop = P.prop || `PROPORÇÃO ${razao(P.w, P.h)}`;
  const camada = <div style={{ position: 'absolute', inset: 0, transformOrigin: `${foco[0]}% ${foco[1]}%`, transform: `translate(${dx}px,${dy}px) scale(${src ? s : Math.min(s, 1.3)})` }}>
    {src ? <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: P.recorte && !semRecorte ? 'contain' : 'cover', objectPosition: P.recorte && !semRecorte ? '50% 100%' : `${foco[0]}% ${foco[1]}%` }} />
      : <Placeholder id={P.id} w={P.w} h={P.h} prop={prop} foco={foco} recorte={P.recorte} mini={P.mini} />}
  </div>;
  const esc = (P.escurecer ?? 0) + (aj.escurecer ?? 0);
  const miolo = <div style={{ position: 'absolute', left: P.moldura ? 18 : 0, top: P.moldura ? 18 : 0, width: P.w, height: P.h, overflow: 'hidden', clipPath: P.moldura ? undefined : P.clip }}>
    {camada}{esc > 0 && <div style={{ position: 'absolute', inset: 0, background: `rgba(10,10,11,${esc})` }} />}</div>;
  const filtro = P.blur ? `blur(${P.blur}px)` : undefined;
  if (P.moldura) { const alt = P.alt ?? 0;
    return <div style={{ position: 'absolute', left: P.x - 18, top: P.y - 18, width: P.w + 36, height: P.h + 88, background: '#F7F5EF', opacity: P.op ?? 1, filter: filtro, clipPath: P.clip,
      transform: `rotate(${P.rot ?? 0}deg) scale(${1 + .06 * alt})`, boxShadow: `${4 + 10 * alt}px ${6 + 30 * alt}px ${10 + 34 * alt}px rgba(0,0,0,${.3 - .1 * alt})`, ...P.style }}>{miolo}
      <div style={{ position: 'absolute', left: '50%', top: -18, width: 160, height: 42, marginLeft: -80, background: 'rgba(232,224,196,.85)', opacity: P.fita ?? 1, transform: `rotate(${(P.rot ?? 0) > 0 ? -3 : 3}deg) scale(${1.2 - .2 * (P.fita ?? 1)})` }} /></div>; }
  return <div style={{ position: 'absolute', left: P.x, top: P.y, width: P.w, height: P.h, opacity: P.op ?? 1, filter: filtro, transform: P.rot ? `rotate(${P.rot}deg)` : undefined, ...P.style }}>{miolo}</div>;
};

// pouso físico de foto impressa (herdado da v13.2): chega erguida, desacelera, assenta; fita depois
export const pouso = (t: number, t0: number, { dx = -900, dy = -120, r0 = -12, dur = .7 } = {}) => {
  const u = clamp((t - t0) / dur); const e = 1 - Math.pow(1 - u, 3.2); const ap = Math.max(0, t - t0 - dur);
  const acom = u >= 1 ? -r0 * .07 * Math.exp(-ap * 9) * Math.sin(ap * 24) : 0; let h = clamp((1 - u) / .38); h = h * h * (3 - 2 * h);
  const v = u < 1 ? (1 - u) ** 2.2 : 0;
  return { x: dx * (1 - e), y: dy * (1 - e), r: r0 * (1 - e) + acom, alt: h, blur: Math.min(2.4, v * 3), fita: clamp((t - t0 - dur - .1) / .16), vis: t >= t0 };
};

// ── texto com máscara (estrutural: sobe precisa; apoio: palavra por palavra; legenda: letra por letra)
export const Linhas: React.FC<{ linhas: string[]; t: number; t0: number; passo?: number; dur?: number; ease?: (x: number) => number; st: React.CSSProperties; cor?: string; x: number; y: number; gap?: number; dir?: 'sobe' | 'desce'; style?: React.CSSProperties }> =
  ({ linhas, t, t0, passo = .12, dur = .55, ease = E.impacto, st, cor = OFF, x, y, gap = 0, dir = 'sobe', style }) => { const fs = st.fontSize as number; const pt = fs * .3;
  return <div style={{ position: 'absolute', left: x, top: y, color: cor, ...style }}>{linhas.map((l, i) => { const k = p(t, t0 + i * passo, t0 + i * passo + dur, ease);
    return <div key={i} style={{ overflow: 'hidden', paddingTop: pt, marginTop: i ? gap - pt + fs * .06 : -pt, paddingBottom: fs * .08 }}>
      <div style={{ ...st, transform: `translateY(${(1 - k) * (dir === 'sobe' ? 115 : -115)}%)` }} dangerouslySetInnerHTML={{ __html: l }} /></div>; })}</div>; };

export const Palavras: React.FC<{ texto: string; t: number; t0: number; passo?: number; dur?: number; st: React.CSSProperties; cor?: string; cores?: Record<number, string>; x: number; y: number; w?: number; align?: 'left' | 'center'; quebras?: number[]; style?: React.CSSProperties }> =
  ({ texto, t, t0, passo = .06, dur = .5, st, cor = OFF, cores = {}, x, y, w, align = 'left', quebras = [], style }) => {
  const ws = texto.split(' ');
  return <div style={{ position: 'absolute', left: x, top: y, width: w, color: cor, textAlign: align, ...st, ...style }}>{ws.map((wd, i) => { const k = p(t, t0 + i * passo, t0 + i * passo + dur, E.impacto);
    return <React.Fragment key={i}><span style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingTop: '.1em', marginTop: '-.1em' }}>
      <span style={{ display: 'inline-block', transform: `translateY(${(1 - k) * 105}%)`, color: cores[i] || cor }}>{wd}</span></span>{quebras.includes(i) ? <br /> : ' '}</React.Fragment>; })}</div>;
};

export const Letras: React.FC<{ texto: string; t: number; t0: number; cps?: number; st: React.CSSProperties; cor?: string; x: number; y: number; w?: number; align?: 'left' | 'center'; style?: React.CSSProperties }> =
  ({ texto, t, t0, cps = 26, st, cor = OFF, x, y, w, align = 'left', style }) =>
  <div style={{ position: 'absolute', left: x, top: y, width: w, textAlign: align, color: cor, ...st, ...style }}>{[...texto].map((c, i) => { const k = clamp((t - t0 - i / cps) * 8); return <span key={i} style={{ opacity: k }}>{c}</span>; })}</div>;

// ── grafite (motor v13: núcleo, borda, overspray, respingos, escorridos)
export const Spray: React.FC<{ k: string; x: number; y: number; t: number; t0: number; dur: number; style?: React.CSSProperties }> = ({ k, x, y, t, t0, dur, style }) => {
  const S = (SPRAYS as any)[k]; const ref = useRef<HTMLCanvasElement>(null); const pr = clamp((t - t0) / dur);
  useLayoutEffect(() => { if (ref.current && pr > 0) MOTOR.pintar(ref.current, S.spec, pr); }, [pr, S]);
  if (pr <= 0) return null;
  return <canvas ref={ref} style={{ position: 'absolute', left: x - S.tinta.x0, top: y - S.tinta.y0, width: S.largura, height: S.altura, ...style }} />;
};
export const sprayTam = (k: string) => (SPRAYS as any)[k].tinta as { w: number; h: number };

// ── grafismos
export const Aneis: React.FC<{ cx: number; cy: number; raios: number[]; cor?: string; sw?: number; ops?: number[]; style?: React.CSSProperties }> = ({ cx, cy, raios, cor = AM, sw = 3, ops, style }) =>
  <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style }}>{raios.map((r, i) => r > 0 &&
    <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={cor} strokeWidth={sw} opacity={ops ? ops[i] : 1} />)}</svg>;
// ondas de eco: n anéis saindo de um ponto, cada um nasce em t0+i*passo e se expande
export const eco = (t: number, t0: number, n: number, passo: number, vel: number, vida: number) => {
  const raios: number[] = [], ops: number[] = [];
  for (let i = 0; i < n; i++) { const x = t - t0 - i * passo; if (x < 0 || x > vida) { raios.push(0); ops.push(0); continue; }
    raios.push(x * vel); ops.push((1 - x / vida) ** 1.5); }
  return { raios, ops };
};
export const Traco: React.FC<{ d: string; k: number; cor?: string; sw?: number; op?: number; cap?: 'round' | 'butt' }> = ({ d, k, cor = OFF, sw = 4, op = 1, cap = 'butt' }) =>
  <path d={d} fill="none" stroke={cor} strokeWidth={sw} opacity={op} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} strokeLinecap={cap} />;
export const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) =>
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style }}>{children}</svg>;

// grão analógico animado (troca a cada 2 quadros) e vinheta
export const Grao: React.FC<{ op?: number }> = ({ op = .5 }) => { const f = Math.floor(useCurrentFrame() / 2) % 12;
  return <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: op, mixBlendMode: 'overlay' }}>
    <filter id={`g${f}`}><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves={1} seed={f + 1} /><feColorMatrix type="matrix" values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .9 0" /></filter>
    <rect width={1920} height={1080} filter={`url(#g${f})`} /></svg>; };
export const Vinheta: React.FC<{ op?: number }> = ({ op = .55 }) => <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,${op}) 100%)`, pointerEvents: 'none' }} />;
export const Faixa: React.FC<{ x: number; y: number; w: number; h: number; cor: string; rot?: number; style?: React.CSSProperties }> = ({ x, y, w, h, cor, rot = 0, style }) =>
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, background: cor, transform: rot ? `rotate(${rot}deg)` : undefined, ...style }} />;

// bola de vôlei (vetor simples, gomos)
export const Bola: React.FC<{ x: number; y: number; r: number; giro: number; blur?: number }> = ({ x, y, r, giro, blur = 0 }) =>
  <svg width={r * 2} height={r * 2} viewBox="-50 -50 100 100" style={{ position: 'absolute', left: x - r, top: y - r, overflow: 'visible', filter: blur ? `blur(${blur}px)` : undefined }}>
    <g transform={`rotate(${giro})`}><circle r={48} fill={OFF} stroke={PR} strokeWidth={4} />
      <path d="M-48 0 C-20 -12 20 -12 48 0 M-20 -44 C-6 -20 -6 20 -20 44 M22 -43 C34 -18 34 18 22 43" fill="none" stroke={PR} strokeWidth={4} />
      <path d="M-46 -12 C-16 -24 16 -24 46 -12" fill="none" stroke={AM} strokeWidth={8} opacity={.9} /></g></svg>;

// Bola ilustrada inspirada na V200W: faixas onduladas azul e amarelo projetadas na esfera, sem marcas
const BV = (() => {
  const R = 48, offs = [-120, -76, -52, -10, 14, 56, 80, 124];
  const proj = (x: number, y: number) => { const d = Math.hypot(x, y) || 1e-6; const r = R * Math.sin(Math.min(d / (R * 1.9), 1) * Math.PI / 2); return [x / d * r, y / d * r]; };
  const linha = (o: number, inv = false) => Array.from({ length: 61 }, (_, i) => { let x = -100 + 200 * i / 60; if (inv) x = -x; return proj(x, o + 34 * Math.sin(x / 38)); });
  const d = (pts: number[][], m = 'M') => pts.map((q, i) => (i ? 'L' : m) + q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join(' ');
  return { faixas: offs.slice(0, -1).map((o, i) => ({ d: d(linha(o)) + ' ' + d(linha(offs[i + 1], true), 'L') + ' Z', azul: i % 2 === 1 })), costuras: offs.map((o) => d(linha(o))) };
})();
export const BolaV200: React.FC<{ x: number; y: number; r: number; giro: number; blur?: number }> = ({ x, y, r, giro, blur = 0 }) => {
  const id = React.useId().replace(/:/g, '');
  return <svg width={r * 2} height={r * 2} viewBox="-50 -50 100 100" style={{ position: 'absolute', left: x - r, top: y - r, overflow: 'visible', filter: blur ? `blur(${blur}px)` : undefined }}>
    <defs><clipPath id={`bv${id}`}><circle r={48} /></clipPath></defs>
    <g clipPath={`url(#bv${id})`}><g transform={`rotate(${giro})`}>{BV.faixas.map((f, i) => <path key={i} d={f.d} fill={f.azul ? '#1B4AA8' : AM} />)}
      {BV.costuras.map((c, i) => <path key={i} d={c} fill="none" stroke={PR} strokeWidth={3.2} strokeLinejoin="round" />)}</g>
      <path d="M -48 0 A 48 48 0 0 0 48 0 A 48 38 0 0 1 -48 0 Z" transform="rotate(-35)" fill="rgba(10,10,11,.25)" />
      <path d="M -32 -26 C -24 -38 -8 -44 6 -43 C -10 -37 -22 -28 -29 -16 Z" fill="rgba(255,255,255,.6)" /></g>
    <circle r={48} fill="none" stroke={PR} strokeWidth={4} /></svg>;
};

export const interp = interpolate;

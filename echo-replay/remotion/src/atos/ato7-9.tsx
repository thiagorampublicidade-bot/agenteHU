// ATO 7 — O primeiro troféu (emoção) · ATO 8 — 2027 (trailer) · ATO 9 — Para todas nós (crescendo)
import React from 'react';
import { Img, staticFile } from 'remotion';
import { AM, PR, OFF, CZ, GR, PAPEL, EST, ROT, GE, sprayTam, Fundo, Cam, Foto, Linhas, Palavras, Letras, Spray, Aneis, eco, Traco, Svg, Faixa, Vinheta, p, E, mix, clamp, mola, tremor, tx, up, useT, divide } from '../lib/base';

// luz rasante: só uma faixa de luz deixa ver o detalhe; o resto fica no escuro
const Luz: React.FC<{ x: number; larg?: number; ang?: number; base?: number }> = ({ x, larg = 26, ang = 105, base = .9 }) =>
  <div style={{ position: 'absolute', inset: 0, background: `rgba(10,10,11,${base})`, WebkitMaskImage: `linear-gradient(${ang}deg, #000 ${x - larg}%, transparent ${x}%, #000 ${x + larg}%)`, maskImage: `linear-gradient(${ang}deg, #000 ${x - larg}%, transparent ${x}%, #000 ${x + larg}%)` }} />;

// ── ATO 7 (V14.2)
// troféu inteiro: a própria FOTO 36 em tela cheia desfocada por trás, e a foto inteira (sem corte) no centro; só aproximação suave
const W36 = 914, H36 = 1000;
const Trofeu: React.FC<{ s: number; y?: number; sobe?: number; esc?: number }> = ({ s, sobe = 0, esc = .45 }) => <>
  <Foto id="36" x={0} y={0} w={1920} h={1080} s={1.35} blur={34} escurecer={esc} prop="FUNDO DESFOCADO DA PRÓPRIA FOTO" />
  <div style={{ position: 'absolute', inset: 0, transformOrigin: '960px 40px', transform: `scale(${s}) translateY(${-sobe}px)` }}>
    <Foto id="36" x={(1920 - W36) / 2} y={40} w={W36} h={H36} style={{ boxShadow: '0 30px 90px rgba(0,0,0,.55)' }} prop="TROFÉU INTEIRO · SEM CORTE" /></div></>;
export const S33: React.FC<{ d: number }> = () => {
  const t = useT(); const ent = p(t, 0, 1.1, E.suave); const lx = mix(-10, 110, p(t, .3, 3.6, E.contempla));
  return <Fundo cor={PR}><div style={{ opacity: ent }}><Trofeu s={mix(1, 1.025, p(t, 0, 4.5, E.linear))} /></div>
    <Luz x={lx} base={.35 * (1 - p(t, 2.8, 4))} />
    <Faixa x={0} y={0} w={560} h={1080} cor="linear-gradient(90deg,rgba(10,10,11,.75),transparent)" />
    <Palavras texto={tx('S33', 0)} t={t} t0={.5} passo={.07} st={GE(54, 500)} x={100} y={600} w={440} />
    <Palavras texto={tx('S33', 1)} t={t} t0={1.9} passo={.06} st={GE(54, 600)} x={100} y={760} w={440} />
  </Fundo>;
};
export const S34: React.FC<{ d: number }> = () => {
  const t = useT(); const sai = p(t, 0, .4);
  return <Fundo cor={PR}><Trofeu s={mix(1.025, 1.055, p(t, 0, 5.5, E.linear))} />
    <Faixa x={0} y={0} w={560} h={1080} cor="linear-gradient(90deg,rgba(10,10,11,.75),transparent)" style={{ opacity: 1 - sai }} />
    <Faixa x={1360} y={0} w={560} h={1080} cor="linear-gradient(270deg,rgba(10,10,11,.75),transparent)" />
    <Palavras texto={tx('S34', 0)} t={t} t0={.4} passo={.07} st={GE(54, 500)} x={1384} y={520} w={440} />
    <Palavras texto={tx('S34', 1)} t={t} t0={2.6} passo={.08} st={GE(54, 600)} cor={AM} x={1384} y={740} w={440} />
  </Fundo>;
};
export const S35: React.FC<{ d: number }> = () => {
  const t = useT(); const k = p(t, .1, 1.1, E.precisao); const ec = eco(t, .9, 3, .7, 300, 2.8);
  return <Fundo cor={PR}><Trofeu s={mix(1.055, .74, k)} esc={mix(.45, .7, k)} />
    <Aneis cx={960} cy={420} raios={ec.raios.map((r) => r + 380 * (r > 0 ? 1 : 0))} ops={ec.ops.map((o) => o * .35)} cor={AM} sw={3} />
    <Faixa x={0} y={760} w={1920} h={320} cor="linear-gradient(transparent,rgba(10,10,11,.85) 45%)" />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 862 }}><Linhas linhas={[up(tx('S35', 0))]} t={t} t0={1.0} dur={.7} st={{ ...EST(92), width: 1920, textAlign: 'center' }} x={0} y={0} /></div>
  </Fundo>;
};
export const S36: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const ent = p(t, 0, .9, E.suave); const sai = p(t, d - .6, d);
  return <Fundo cor={PR}><div style={{ opacity: ent * (1 - sai) }}>
    <Foto id="37" x={0} y={0} w={1920} h={1080} s={mix(1.06, 1.0, p(t, 0, d, E.contempla))} prop="ATLETAS COM O TROFÉU · 16:9 · TELA CHEIA" />
    <Faixa x={0} y={780} w={1920} h={300} cor="linear-gradient(transparent,rgba(10,10,11,.8) 60%)" />
    <Palavras texto={tx('S36', 0)} t={t} t0={2.4} passo={.08} st={GE(58, 500)} x={0} y={950} w={1920} align="center" /></div>
  </Fundo>;
};

// V14.2 · patrocinadores: três materiais (46–48) e três espaços de logo, com o mesmo peso
const Logo: React.FC<{ n: number; x: number; y: number; w: number; h: number; op: number }> = ({ n, x, y, w, h, op }) =>
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, border: '2px dashed #55555C', background: '#16161A', opacity: op, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Geist', fontWeight: 700, fontSize: 22, letterSpacing: '.12em', color: '#8A8A92' }}>LOGO PATROCINADOR 0{n}</div>;
export const S36P: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const ec = eco(t, .2, 6, 1.1, 260, 4.5); const sai = p(t, d - .5, d);
  return <Fundo cor={PR}><div style={{ opacity: 1 - sai }}>
    <Aneis cx={960} cy={520} raios={ec.raios.map((r) => r + 200 * (r > 0 ? 1 : 0))} ops={ec.ops.map((o) => o * .25)} cor={AM} sw={2} />
    <div style={{ opacity: 1 - p(t, 2.9, 3.3) }}><Palavras texto={tx('S36P', 0)} t={t} t0={.2} passo={.06} st={GE(54, 500)} x={0} y={110} w={1920} align="center" /></div>
    <div style={{ opacity: p(t, 3.3, 3.5) }}><Palavras texto={tx('S36P', 1)} t={t} t0={3.35} passo={.06} st={GE(54, 500)} x={0} y={110} w={1920} align="center" /></div>
    {[0, 1, 2].map((i) => { const x = 330 + i * 450; const k = mola(t, 1.0 + i * .18, { k: 140, c: 18 });
      return <div key={i} style={{ transform: `translateY(${(1 - k) * 160}px)`, opacity: clamp(k * 2) }}>
        <Foto id={String(46 + i)} x={x} y={230} w={360} h={450} s={mix(1.05, 1, p(t, 1, d, E.contempla))} prop="MATERIAL OFICIAL · 4:5" />
        <Logo n={i + 1} x={x} y={710} w={360} h={110} op={p(t, 1.6 + i * .18, 2.0 + i * .18)} /></div>; })}
    <div style={{ position: 'absolute', left: 0, right: 0, top: 892 }}><Linhas linhas={[up(tx('S36P', 2))]} t={t} t0={5.3} st={{ ...EST(76), width: 1920, textAlign: 'center' }} cor={AM} x={0} y={0} /></div>
  </div></Fundo>;
};
// expectativa: o ponto de luz cresce e vira o amarelo do 2027
export const S36Q: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const g = p(t, d - .85, d, E.acelera); const ec = eco(t, 1.6, 4, .35, 500, 1.6);
  return <Fundo cor={PR}>
    <Aneis cx={960} cy={720} raios={ec.raios} ops={ec.ops.map((o) => o * .4)} cor={AM} sw={2} />
    <Palavras texto={tx('S36Q', 0)} t={t} t0={.2} passo={.06} st={GE(60, 500)} cor={CZ} x={0} y={380} w={1920} align="center" />
    <Palavras texto={tx('S36Q', 1)} t={t} t0={1.5} passo={.1} st={GE(76, 700)} x={0} y={480} w={1920} align="center" />
    <div style={{ position: 'absolute', left: 960 - 14, top: 720 - 14, width: 28, height: 28, borderRadius: '50%', background: AM, transform: `scale(${p(t, 2.2, 2.5, E.impacto) + g * 80})` }} />
  </Fundo>;
};

// ── ATO 8
export const S37: React.FC<{ d: number }> = () => {
  const t = useT(); const k = p(t, 0, .55, E.acelera); const pousa = t > .55; const [sx, sy] = tremor(t, .55, 22, .5, 37); const ec = eco(t, .55, 3, .12, 1900, .9);
  const w = sprayTam('QUERMAIS').w;
  return <Fundo cor={AM}><div style={{ position: 'absolute', inset: 0, transform: `translate(${sx}px,${sy}px)` }}>
    {[0, 1, 2, 3, 4].map((i) => <Faixa key={i} x={-300 + i * 520 + (pousa ? (t - .55) * 120 : 0)} y={-200} w={120} h={1500} cor="rgba(10,10,11,.07)" rot={18} />)}
    <Aneis cx={960} cy={400} raios={ec.raios} ops={ec.ops.map((o) => o * .5)} cor={PR} sw={10} />
    <div style={{ position: 'absolute', inset: 0, perspective: 1200 }}><div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', transformOrigin: '50% 60%',
      transform: `scale(${mix(7, 1, k)}) rotateX(${mix(40, 0, k)}deg) rotate(${mix(-8, -3, k)}deg)`, opacity: clamp(k * 2.5), filter: k < 1 ? `blur(${(1 - k) * 10}px)` : undefined, ...EST(560, '-.06em'), color: PR }}>{tx('S37', 0)}</div></div>
    {/* contorno preto mínimo (pedido do cliente) só para separar o branco do amarelo; sem faixa */}
    <Spray k="QUERMAIS" x={(1920 - w) / 2} y={470} t={t} t0={1.15} dur={1.9} style={{ filter: 'drop-shadow(0 0 1.2px rgba(10,10,11,.75)) drop-shadow(0 0 .6px rgba(10,10,11,.6))' }} />
  </div></Fundo>;
};

const TRAILER = [1.0, 1.2, 1.1, .9, .9, 1.2, 1.7].map((x) => x * 7 / 8);
const CORES = [[PR, OFF], [AM, PR], [OFF, PR], [PR, AM], [AM, PR], [PR, OFF], [AM, PR]];
export const S38: React.FC<{ d: number }> = () => {
  const t = useT(); let a = 0; const ini = TRAILER.map((d) => { const x = a; a += d; return x; });
  const i = Math.max(0, ini.findIndex((x, j) => t >= x && t < x + TRAILER[j])); const loc = t - ini[i]; const [fundo, cor] = CORES[i];
  const ant = i > 0 ? CORES[i - 1][0] : PR; const wipe = p(loc, 0, .22, E.impacto); const ultimo = i === 6;
  const [sx, sy] = tremor(t, ini[i], ultimo ? 14 : 6, .25, 38 + i);
  return <Fundo cor={ant}>
    <div style={{ position: 'absolute', left: -300, top: -300, width: 2600, height: 1700, background: fundo, transformOrigin: '0 50%', transform: `rotate(${i % 2 ? 7 : -7}deg) translateX(${(1 - wipe) * (i % 2 ? 2600 : -2600)}px)` }} />
    <Svg style={{ opacity: .25 }}><line x1={0} y1={980} x2={1920} y2={900} stroke={cor} strokeWidth={4} /><line x1={0} y1={160} x2={1920} y2={110} stroke={cor} strokeWidth={4} /></Svg>
    <div style={{ position: 'absolute', inset: 0, transform: `translate(${sx}px,${sy}px)` }}>
      <div style={{ position: 'absolute', left: 140, top: ultimo ? 330 : 420, width: 1640 }}><div style={{ overflow: 'hidden', paddingTop: '.3em', marginTop: '-.3em' }}>
        <div style={{ ...EST(ultimo ? 150 : up(tx('S38', i)).length > 18 ? 116 : 140), whiteSpace: 'normal', width: 1640, lineHeight: .86, color: cor,
          transform: `translateY(${(1 - p(loc, .08, .42, E.impacto)) * 110}%) scale(${ultimo ? mix(1.08, 1, p(loc, .1, 1.6, E.contempla)) : 1})`, transformOrigin: '0 50%' }}>{up(tx('S38', i))}</div></div></div></div>
    <div style={{ position: 'absolute', left: 140, top: 940, display: 'flex', gap: 10 }}>{TRAILER.map((_, j) => <div key={j} style={{ width: 60, height: 8, background: j <= i ? cor : 'rgba(128,128,128,.35)' }} />)}</div>
  </Fundo>;
};

// manto 2027: três janelas diagonais sobre a mesma foto de detalhe, cada uma com sua câmera
const JAN = [{ foco: [50, 18] as [number, number], s: 2.4, rot: '0 0, 620px 0, 520px 1080px, 0 1080px' }, { foco: [30, 55] as [number, number], s: 3.2, rot: '640px 0, 1260px 0, 1160px 1080px, 540px 1080px' }, { foco: [62, 40] as [number, number], s: 2.8, rot: '1280px 0, 1920px 0, 1920px 1080px, 1180px 1080px' }];
export const S39: React.FC<{ d: number }> = () => {
  const t = useT(); const fase2 = p(t, 2.1, 2.7, E.precisao); const colapsa = p(t, 5.8, 6.5, E.acelera);
  return <Fundo cor={PR}>
    <div style={{ opacity: 1 - fase2 }}><Palavras texto={tx('S39', 0)} t={t} t0={.1} st={GE(56, 400)} cor={CZ} x={140} y={360} />
      <Linhas linhas={[up(tx('S39', 1))]} t={t} t0={.9} st={EST(96)} x={136} y={450} /></div>
    {JAN.map((J, i) => { const ab = p(t, 2.2 + i * .25, 2.9 + i * .25, E.precisao); const pan = p(t, 2.2, 7, E.contempla);
      return <div key={i} style={{ position: 'absolute', inset: 0, clipPath: `polygon(${J.rot})`, transform: `translateY(${(1 - ab) * (i % 2 ? -1100 : 1100)}px) scaleX(${1 - colapsa * .9})`, transformOrigin: `${320 + i * 640}px 540px` }}>
        <Foto id="38" x={0} y={0} w={1920} h={1080} s={J.s} foco={J.foco} px={(i - 1) * 60 * pan} py={(i % 2 ? 40 : -40) * pan} prop="UNIFORME 2027 · DETALHE" />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(110deg, transparent ${mix(-20, 120, p(t, 3 + i * .3, 4.4 + i * .3))}%, rgba(255,255,255,.16) ${mix(-10, 130, p(t, 3 + i * .3, 4.4 + i * .3))}%, transparent ${mix(0, 140, p(t, 3 + i * .3, 4.4 + i * .3))}%)` }} /></div>; })}
    <Svg>{[[620, 520], [1260, 1160]].map(([a, b], i) => <line key={i} x1={a} y1={0} x2={b} y2={1080} stroke={AM} strokeWidth={6} opacity={p(t, 2.6, 3) * (1 - colapsa)} />)}</Svg>
    <Faixa x={0} y={860} w={1920} h={220} cor="linear-gradient(transparent,rgba(10,10,11,.85) 50%)" style={{ opacity: fase2 }} />
    <div style={{ opacity: fase2 * (1 - p(t, 4.7, 5.0)) }}><Linhas linhas={[up(tx('S39', 2))]} t={t} t0={2.9} st={EST(96)} cor={AM} x={140} y={920} /></div>
    <Palavras texto={tx('S39', 3)} t={t} t0={5.0} passo={.06} st={GE(56, 600)} x={140} y={950} />
  </Fundo>;
};

export const S40: React.FC<{ d: number }> = () => {
  const t = useT(); const sai = p(t, .3, 2.0, E.contempla); const ec = eco(t, 1.9, 4, .6, 520, 3.2); const w = sprayTam('SOCIAL').w, h = sprayTam('SOCIAL').h;
  const L = ['M-200 800 L2200 740', 'M-200 930 L2200 890', 'M360 1200 L760 -100', 'M1560 1200 L1160 -100'];
  return <Fundo cor={PR}>
    <Cam s={mix(1, 1.25, sai)}><Svg>{L.map((d, i) => <Traco key={i} d={d} k={p(t, .1 + i * .15, 1.4 + i * .15, E.precisao)} cor={i < 2 ? OFF : '#4A4A50'} sw={6} op={.5} />)}</Svg></Cam>
    <Aneis cx={960} cy={540} raios={ec.raios.map((r) => r + 260 * (r > 0 ? 1 : 0))} ops={ec.ops.map((o) => o * .4)} cor={AM} sw={3} />
    <div style={{ opacity: 1 - p(t, 1.5, 1.9) }}><Palavras texto={tx('S40', 0)} t={t} t0={.2} passo={.05} st={GE(58, 500)} x={260} y={440} w={1400} align="center" /></div>
    <Spray k="SOCIAL" x={(1920 - w) / 2} y={540 - h / 2} t={t} t0={1.8} dur={1.5} />
  </Fundo>;
};

export const S41: React.FC<{ d: number }> = () => {
  const t = useT(); const ec = eco(t, 0, 9, .7, 260, 5.5); const troca = p(t, 3.0, 3.5);
  return <Fundo cor={PR}>
    <Aneis cx={960} cy={540} raios={ec.raios} ops={ec.ops.map((o) => o * .5)} cor={AM} sw={3} />
    <div style={{ opacity: 1 - troca, filter: `blur(${troca * 8}px)` }}><Palavras texto={tx('S41', 0)} t={t} t0={.2} passo={.05} st={GE(62, 600)} x={260} y={410} w={1400} align="center" /></div>
    <Palavras texto={tx('S41', 1)} t={t} t0={3.4} passo={.05} st={GE(62, 600)} x={260} y={410} w={1400} align="center" />
  </Fundo>;
};

// ── ATO 9
const RETRATOS = Array.from({ length: 16 }, (_, i) => String(6 + i).padStart(2, '0'));
export const S42: React.FC<{ d: number }> = () => {
  const t = useT(); const fases = [0, 2.1, 4.3, 6.4]; const f = t < 2.1 ? 0 : t < 4.3 ? 1 : t < 6.4 ? 2 : 3; const loc = t - fases[f];
  const ent = p(loc, 0, .45, E.suave); const trilho = p(t, 2.1, 4.5, E.linear);
  const texto = <div style={{ position: 'absolute', left: 0, right: 0, top: 880 }}><Palavras key={f} texto={tx('S42', f)} t={loc} t0={.25} passo={.06} st={GE(60, 600)} x={0} y={0} w={1920} align="center" /></div>;
  return <Fundo cor={PR}>
    {f === 0 && <div style={{ opacity: ent }}><Foto id="01" x={0} y={0} w={1920} h={1080} s={mix(1.08, 1.03, p(loc, 0, 2.1, E.contempla))} escurecer={.15} /></div>}
    {f === 1 && <div style={{ position: 'absolute', left: 0, top: 200, transform: `translateX(${mix(200, -2400, trilho)}px)`, opacity: ent }}>
      {RETRATOS.map((id, i) => <Foto key={id} id={id} x={i * 250} y={(i % 2) * 40} w={230} h={290} mini />)}</div>}
    {f === 2 && <div style={{ opacity: ent }}><Foto id="33" x={0} y={0} w={1920} h={1080} s={mix(1.04, 1.1, p(loc, 0, 2.3, E.contempla))} escurecer={.1} /></div>}
    {f === 3 && <div style={{ opacity: ent }}>
      {/* as coletivas guardam as fundadoras e todas que vieram depois */}
      {[{ id: '03', x: 80, y: 90, w: 860, h: 484, r: -2 }, { id: '37', x: 980, y: 70, w: 860, h: 484, r: 1.5 }, { id: '35', x: 140, y: 500, w: 760, h: 428, r: 2 }, { id: '34', x: 1020, y: 480, w: 760, h: 428, r: -1.5 }].map((c, i) =>
        <div key={c.id} style={{ transform: `translateY(${(1 - mola(loc, i * .15, { k: 150, c: 18 })) * 900}px)` }}><Foto id={c.id} x={c.x} y={c.y} w={c.w} h={c.h} rot={c.r} moldura s={1.02} /></div>)}</div>}
    <Faixa x={0} y={780} w={1920} h={300} cor="linear-gradient(transparent,rgba(10,10,11,.85) 55%)" />
    {texto}
  </Fundo>;
};

export const S43: React.FC<{ d: number }> = () => {
  const t = useT(); const varre = p(t, 1.0, 3.2, E.contempla); const lx = mix(-20, 1940, varre); const push = p(t, 0, 7.5, E.contempla);
  return <Fundo cor={PR}>
    <Foto id="01" x={0} y={0} w={1920} h={1080} s={mix(1.04, 1.1, push)} />
    <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${1920 - lx}px 0 0)` }}><Foto id="39" x={0} y={0} w={1920} h={1080} s={mix(1.04, 1.1, push)} /></div>
    <Faixa x={lx - 5} y={0} w={10} h={1080} cor={AM} style={{ opacity: varre > 0 && varre < 1 ? 1 : 0, boxShadow: '0 0 40px rgba(255,213,0,.7)' }} />
    <Faixa x={0} y={700} w={1920} h={380} cor="linear-gradient(transparent,rgba(10,10,11,.82) 55%)" />
    <div style={{ opacity: 1 - p(t, 3.2, 3.6) }}><Linhas linhas={[tx('S43', 0)]} t={t} t0={.4} st={GE(64, 600)} x={140} y={920} /></div>
    <Palavras texto={tx('S43', 1)} t={t} t0={3.7} passo={.14} st={EST(82)} cor={OFF} x={140} y={900} cores={{ 5: AM, 6: AM }} />
  </Fundo>;
};

export const S44: React.FC<{ d: number }> = () => {
  const t = useT(); const sai = p(t, 4.0, 4.5);
  return <Fundo cor={PR}><div style={{ opacity: 1 - sai }}>
    <Palavras texto={tx('S44', 0)} t={t} t0={.2} passo={.07} st={GE(76, 500)} cor={CZ} x={180} y={380} cores={{ 1: OFF }} />
    <Palavras texto={tx('S44', 1)} t={t} t0={1.9} passo={.08} st={GE(76, 700)} x={180} y={520} cores={{ 1: AM }} /></div></Fundo>;
};

export const S45: React.FC<{ d: number }> = () => {
  const t = useT(); const fr = divide(tx('S45', 0), '2027', 'COMEÇA AGORA.'); const k = p(t, 0, .5, E.impacto); const [sx, sy] = tremor(t, .5, 10, .35, 45);
  return <Fundo cor={AM}><div style={{ transform: `translate(${sx}px,${sy}px)` }}>
    <div style={{ position: 'absolute', left: 120, top: 130, transformOrigin: '0 100%', transform: `scale(${mix(1.6, 1, k)})`, opacity: k, ...EST(400, '-.06em'), color: PR }}>{fr[0]}</div>
    <Spray k="AGORA" x={130} y={560} t={t} t0={.8} dur={1.7} /></div></Fundo>;
};

// V14.2 · tela final antes do escudo: "VAMOS?" em grafite amarelo, pausa, e o escudo oficial com ondas se dissipando
export const S46: React.FC<{ d: number }> = () => {
  const t = useT(); const { w, h } = sprayTam('VAMOS'); const some = p(t, 3.3, 3.8); const esc = p(t, 3.9, 4.7, E.suave); const ec = eco(t, 4.0, 3, 1.0, 140, 2.5);
  return <Fundo cor={PR}>
    <div style={{ opacity: 1 - some, filter: `blur(${some * 10}px)` }}><Spray k="VAMOS" x={(1920 - w) / 2} y={540 - h / 2} t={t} t0={.35} dur={1.35} /></div>
    <Aneis cx={960} cy={540} raios={ec.raios.map((r) => r + 210 * (r > 0 ? 1 : 0))} ops={ec.ops.map((o) => o * .35)} cor={AM} sw={2} />
    <Img src={staticFile('marca/escudo-echo-400.png')} style={{ position: 'absolute', left: 960 - 200, top: 540 - 200, width: 400, height: 400, objectFit: 'contain', opacity: esc, transform: `scale(${mix(.94, 1, esc)})` }} />
  </Fundo>;
};

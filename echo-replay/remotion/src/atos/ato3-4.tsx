// ATO 3 — Escolhemos estar aqui (empolgação) · ATO 4 — Novos rostos, novas histórias (pertencimento)
import React from 'react';
import { AM, PR, OFF, CZ, GR, PAPEL, EST, ROT, GE, Fundo, Cam, Foto, Linhas, Palavras, Spray, Aneis, eco, Traco, Svg, Faixa, Vinheta, p, E, mix, clamp, mola, tremor, tx, up, useT, divide } from '../lib/base';
import { random } from 'remotion';

// ── 72 marcas de contagem: exatamente uma por treino
const MARCAS = (() => { const m: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let i = 0; i < 72; i++) { const g = Math.floor(i / 5), k = i % 5, lin = Math.floor(g / 6), col = g % 6; const gx = 130 + col * 285, gy = 440 + lin * 170;
    m.push(k < 4 ? { x1: gx + k * 30, y1: gy, x2: gx + k * 30 + 5, y2: gy + 124 } : { x1: gx - 22, y1: gy + 96, x2: gx + 118, y2: gy + 26 }); }
  return m; })();
const tMarca = (i: number) => 1.45 + 2.15 * Math.sqrt(i / 71); // rajadas que aceleram

export const S08: React.FC<{ d: number }> = () => {
  const t = useT(); const k = p(t, 1.1, 1.5, E.impacto); const [sx, sy] = tremor(t, 1.1, 7, .3, 8);
  return <Fundo cor={AM}>
    <Palavras texto={tx('S08', 0)} t={t} t0={.12} passo={.06} st={GE(62, 600)} cor={PR} x={110} y={100} />
    <div style={{ position: 'absolute', left: 104, top: 190, transformOrigin: '0 50%', transform: `translate(${sx}px,${sy}px) scale(${mix(1.4, 1, k)})`, opacity: k > 0 ? 1 : 0, ...EST(150), color: PR }}>{up(tx('S08', 1))}</div>
    <Svg>{MARCAS.map((m, i) => <Traco key={i} d={`M${m.x1} ${m.y1} L${m.x2} ${m.y2}`} k={p(t, tMarca(i), tMarca(i) + .12, E.impacto)} cor={PR} sw={10} cap="round" />)}</Svg>
  </Fundo>;
};

// troca de algarismos tipo placar mecânico (alinhado à direita, cada coluna rola com atraso)
const Rola: React.FC<{ a: string; b: string; k: number; st: React.CSSProperties; cor: string }> = ({ a, b, k, st, cor }) => {
  const n = Math.max(a.length, b.length); const A = a.padStart(n, ' '), B = b.padStart(n, ' ');
  return <div style={{ display: 'flex', ...st, color: cor }}>{[...B].map((cb, i) => { const j = n - 1 - i; const kj = clamp(k * 1.5 - j * .18);
    const ca = A[i]; if (ca === cb) return <span key={i} style={{ whiteSpace: 'pre' }}>{cb}</span>;
    const v = Math.sin(Math.PI * kj); return <span key={i} style={{ position: 'relative', display: 'inline-block', overflow: 'hidden', whiteSpace: 'pre' }}>
      <span style={{ visibility: 'hidden' }}>{cb === ' ' ? ca : cb}</span>
      <span style={{ position: 'absolute', left: 0, top: 0, transform: `translateY(${-kj * 100}%)`, filter: `blur(${v * 5}px)` }}>{ca}</span>
      <span style={{ position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - kj) * 100}%)`, filter: `blur(${v * 5}px)` }}>{cb}</span></span>; })}</div>;
};
const br = (n: number) => Math.round(n).toLocaleString('pt-BR');

export const S09: React.FC<{ d: number }> = () => {
  const t = useT();
  // 0–0,9 marcas convergem → 72 · 2,3–3,1 rola para 144 · 4,7–5,7 conta até 8.640 e o campo vira preto
  const conv = p(t, 0, .8, E.acelera); const nasce = p(t, .45, 1.0, E.impacto);
  const rola = p(t, 2.3, 3.1, E.precisao); const conta = p(t, 4.7, 5.6, E.acelera); const pousa = p(t, 5.6, 5.9, E.impacto);
  const wipe = p(t, 4.7, 5.3, E.precisao); const colapsa = p(t, 7.1, 7.5, E.acelera);
  const [sx, sy] = tremor(t, 5.6, 10, .35, 9);
  const fs = mix(600, 420, conta);
  const numero = t < 4.7 ? null : br(144 + (8640 - 144) * conta);
  const N = (cor: string) => <div style={{ position: 'absolute', left: 0, width: 1920, top: 150, display: 'flex', justifyContent: 'center', transformOrigin: '50% 100%', transform: `translate(${sx}px,${sy}px) scale(${mix(.55, 1, nasce) * (1 + .05 * (1 - pousa) * (t > 5.6 ? 1 : 0)) }) scaleY(${1 - colapsa})`, opacity: nasce }}>
    {numero ? <div style={{ ...EST(fs, '-.05em'), color: cor }}>{numero}</div> : rola <= 0 ? <div style={{ ...EST(600, '-.05em'), color: cor }}>72</div> : <Rola a="72" b="144" k={rola} st={EST(600, '-.05em')} cor={cor} />}</div>;
  const rotulo = (i: number, a: number, b: number, s: number, cor: string) => { const ent = p(t, a, a + .5, E.impacto), sai = p(t, b, b + .35, E.acelera);
    const r = tx('S09', i).replace(/^[\d.]+ /, ''); const ls = i === 1 ? divide(r, 'HORAS DENTRO', 'DE QUADRA') : [r];
    return t > a && t < b + .4 && <div style={{ position: 'absolute', left: 0, width: 1920, top: 700, textAlign: 'center' }}>{ls.map((l, j) =>
      <div key={j} style={{ overflow: 'hidden', paddingTop: 10, marginTop: j ? -4 : 0 }}><div style={{ ...EST(s), color: cor, transform: `translateY(${(1 - p(t, a + j * .08, a + .5 + j * .08, E.impacto)) * 110 - sai * 110}%)` }}>{l}</div></div>)}</div>; };
  const yW = 1080 * (1 - wipe);
  return <Fundo cor={AM}>
    <Svg style={{ opacity: 1 - p(t, .7, .95) }}>{MARCAS.map((m, i) => { const cx = 520 + random(`c${i}`) * 700, cy = 300 + random(`d${i}`) * 300;
      const dx = (cx - m.x1) * conv, dy = (cy - m.y1) * conv; return <line key={i} x1={m.x1 + dx} y1={m.y1 + dy} x2={m.x2 + dx - (m.x2 - m.x1) * conv * .7} y2={m.y2 + dy - (m.y2 - m.y1) * conv * .7} stroke={PR} strokeWidth={10} strokeLinecap="round" />; })}</Svg>
    {/* duas cópias complementares: o campo preto sobe e o número troca de cor exatamente na borda */}
    <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 0 ${1080 - yW}px 0)` }}>{N(PR)}{rotulo(0, .9, 2.3, 120, PR)}{rotulo(1, 2.6, 4.6, 100, PR)}</div>
    <div style={{ position: 'absolute', inset: 0, clipPath: `inset(${yW}px 0 0 0)`, background: PR }}>{N(AM)}{rotulo(2, 5.5, 9, 96, OFF)}
      <Svg style={{ opacity: p(t, 5.6, 6.0) * (1 - colapsa) }}>{Array.from({ length: 110 }, (_, i) => { const u = i / 109; const a = 14 + 46 * Math.abs(Math.sin(u * 13 + t * 6) * Math.cos(u * 5 - t * 3.2)) * Math.sin(Math.PI * u);
        const x = 110 + u * 1700; return <line key={i} x1={x} y1={960 - a} x2={x} y2={960 + a} stroke="#4A4A50" strokeWidth={6} strokeLinecap="round" />; })}</Svg></div>
    {/* os algarismos viram as colunas dos seis dias */}
    {[0, 1, 2, 3, 4, 5].map((i) => <Faixa key={i} x={160 + i * 280} y={700 - 400 * colapsa} w={200} h={400 * colapsa} cor={AM} />)}
  </Fundo>;
};

export const S10: React.FC<{ d: number }> = () => {
  const t = useT(); const durs = [.9, .7, .55, .45, .36, .3]; let acc = .25; const ini = durs.map((d) => { const a = acc; acc += d; return a; });
  const frase = divide(tx('S10', 1), 'Seriam seis dias inteiros de vôlei.', 'Sem parar.');
  return <Fundo cor={PR}>
    <Palavras texto={tx('S10', 0)} t={t} t0={.1} st={GE(48, 400)} cor={CZ} x={120} y={96} />
    <Palavras texto={frase[0]} t={t} t0={.7} passo={.07} st={GE(64, 600)} x={120} y={160} />
    {[0, 1, 2, 3, 4, 5].map((i) => { const f = p(t, ini[i], ini[i] + durs[i], E.linear); const x = 160 + i * 280;
      return <React.Fragment key={i}>
        <div style={{ position: 'absolute', left: x, top: 300, width: 200, height: 400, border: '3px solid #3A3A40' }} />
        <Faixa x={x} y={300 + 400 * (1 - f)} w={200} h={400 * f} cor={AM} />
        <Svg>{Array.from({ length: 24 }, (_, h) => <line key={h} x1={x + 206} x2={x + (h % 6 ? 216 : 226)} y1={700 - h * 400 / 24} y2={700 - h * 400 / 24} stroke={400 * f > h * 400 / 24 ? AM : '#3A3A40'} strokeWidth={2} />)}
          <circle cx={x + 100} cy={262} r={22} fill="none" stroke={f > 0 ? AM : '#3A3A40'} strokeWidth={3} />
          <line x1={x + 100} y1={262} x2={x + 100 + 16 * Math.sin(f * 2 * Math.PI)} y2={262 - 16 * Math.cos(f * 2 * Math.PI)} stroke={f > 0 ? AM : '#3A3A40'} strokeWidth={3} strokeLinecap="round" /></Svg>
      </React.Fragment>; })}
    <Spray k="SEMPARAR" x={330} y={760} t={t} t0={2.6} dur={1.6} />
  </Fundo>;
};

// V14.3 · Gabi e Carol com o mesmo peso: duas janelas iguais, simétricas; o título reúne as duas
const MOLD = [{ x: 1180, y: 520, w: 300, h: 375 }, { x: 1520, y: 520, w: 300, h: 375 }], RETR = [{ x: 400, y: 250, w: 520, h: 650 }, { x: 1000, y: 250, w: 520, h: 650 }];
export const S11: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const vai = p(t, d - .7, d - .05, E.precisao); const fr = divide(tx('S11', 0), 'Quando o assunto foi presença nos treinos,', 'duas atletas se destacaram.');
  return <Fundo cor={PR}>
    <div style={{ opacity: 1 - p(t, d - .75, d - .45) }}>
      <Palavras texto={fr[0]} t={t} t0={.1} passo={.06} st={GE(54, 400)} cor={CZ} x={120} y={150} w={1500} />
      <Linhas linhas={divide(up(fr[1]), 'DUAS ATLETAS', 'SE DESTACARAM.')} t={t} t0={1.0} st={EST(100)} x={116} y={250} /></div>
    <Svg>{MOLD.map((m, i) => { const r = { x: mix(m.x, RETR[i].x, vai), y: mix(m.y, RETR[i].y, vai), w: mix(m.w, RETR[i].w, vai), h: mix(m.h, RETR[i].h, vai) };
      return <Traco key={i} d={`M${r.x} ${r.y} H${r.x + r.w} V${r.y + r.h} H${r.x} Z`} k={p(t, 1.6 + i * .15, 2.4 + i * .15, E.precisao)} cor={AM} sw={4} />; })}</Svg>
  </Fundo>;
};

// composição Gabi × Carol (reutilizada em miniatura na S13)
export const GabiCarol: React.FC<{ t: number }> = ({ t }) => {
  const sobe = [mola(t, .1, { k: 120, c: 17 }), mola(t, .1, { k: 120, c: 17 })]; const ec = eco(t, .5, 4, .7, 380, 3);
  const um = p(t, 2.3, 2.5) * (1 - p(t, 4.6, 4.9));
  return <Fundo cor={PR}>
    <Aneis cx={960} cy={575} raios={ec.raios.map((r) => r + 420 * (r > 0 ? 1 : 0))} ops={ec.ops.map((o) => o * .35)} cor={AM} sw={3} />
    {RETR.map((R, i) => <React.Fragment key={i}>
      <Faixa x={R.x - 4} y={R.y - 4} w={R.w + 8} h={R.h + 8} cor={AM} style={{ opacity: clamp(sobe[i] * 3) }} />
      <Foto id={i ? '05' : '04'} {...R} foco={[50, 30]} s={mix(1.08, 1, p(t, 0, 6, E.contempla))} style={{ clipPath: `inset(${(1 - clamp(sobe[i])) * 100}% 0 0 0)` }} prop="RETRATO 4:5" /></React.Fragment>)}
    <div style={{ position: 'absolute', left: 0, right: 0, top: 62, textAlign: 'center', overflow: 'hidden', paddingTop: 10 }}><div style={{ ...EST(150), color: AM, transform: `translateY(${(1 - p(t, .5, 1.05, E.impacto)) * 110}%)` }}>{up(tx('S12', 0))}</div></div>
    <Faixa x={0} y={880} w={1920} h={200} cor="linear-gradient(transparent,rgba(10,10,11,.9) 40%)" />
    <div style={{ opacity: um }}><Palavras texto={tx('S12', 1)} t={t} t0={2.35} passo={.05} st={GE(52, 500)} x={0} y={960} w={1920} align="center" /></div>
    <Palavras texto={tx('S12', 2)} t={t} t0={4.9} passo={.07} st={GE(56, 600)} x={0} y={960} w={1920} align="center" cores={{ 6: AM }} />
  </Fundo>;
};
const CARD = { x: 300, y: 360, s: .22, r: -3 };
export const S12: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const enc = p(t, d - .65, d, E.precisao);
  return <Fundo cor={PAPEL}><div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0',
    transform: `translate(${CARD.x * enc}px,${CARD.y * enc}px) rotate(${CARD.r * enc}deg) scale(${mix(1, CARD.s, enc)})`, boxShadow: enc > 0 ? '0 30px 80px rgba(0,0,0,.35)' : undefined, overflow: 'hidden' }}><GabiCarol t={t} /></div></Fundo>;
};

// ── ATO 4
const VAZIOS = [{ x: 1290, y: 300, w: 300, h: 380, r: 4 }, { x: 500, y: 760, w: 280, h: 220, r: 2 }, { x: 1150, y: 740, w: 300, h: 240, r: -2 }, { x: 80, y: 660, w: 220, h: 280, r: 5 }, { x: 1660, y: 640, w: 220, h: 280, r: -4 }, { x: 860, y: 760, w: 220, h: 260, r: -3 }, { x: 1640, y: 260, w: 220, h: 300, r: 3 }];
export const S13: React.FC<{ d: number }> = () => {
  const t = useT(); const z = p(t, 0, 1.3, E.suave); const fecha = p(t, 2.7, 3.2, E.precisao);
  return <Fundo cor={PAPEL}>
    <Cam s={mix(1.3, 1, z)} ox={700} oy={520}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${CARD.x}px,${CARD.y}px) rotate(${CARD.r}deg) scale(${CARD.s})`, boxShadow: '0 30px 80px rgba(0,0,0,.35)', overflow: 'hidden' }}><GabiCarol t={6.8} /></div>
      <Foto id="03" x={760} y={380} w={480} h={270} rot={-1} moldura s={1.02} />
      {VAZIOS.map((v, i) => { const dist = Math.hypot(v.x - 960, v.y - 520) / 900; const k = mola(t, .5 + dist * .8, { k: 200, c: 16 });
        return <div key={i} style={{ position: 'absolute', left: v.x, top: v.y, width: v.w, height: v.h, border: '4px dashed rgba(10,10,11,.5)', transform: `rotate(${v.r}deg) scale(${k})`, opacity: clamp(k) }} />; })}
    </Cam>
    <Linhas linhas={[up(tx('S13', 0))]} t={t} t0={.2} st={EST(96)} cor={PR} x={120} y={86} />
    <Palavras texto={tx('S13', 1)} t={t} t0={1.0} st={GE(54, 500)} cor={PR} x={124} y={196} />
    <Faixa x={-960 + 960 * fecha} y={0} w={960} h={1080} cor={PR} /><Faixa x={1920 - 960 * fecha} y={0} w={960} h={1080} cor={PR} />
  </Fundo>;
};

export const S14: React.FC<{ d: number }> = () => {
  const t = useT(); const fresta = p(t, 0, .35, E.impacto); const abre = p(t, .3, 1.6, E.suave); const entra = p(t, 2.85, 3.5, E.acelera);
  const ang = abre * 84;
  return <Fundo cor={AM}><Cam s={mix(1, 1.6, entra)}>
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 50%, #FFF1A8 0%, ${AM} ${30 + 40 * abre}%)` }} />
    <div style={{ position: 'absolute', inset: 0, perspective: 1600 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 960, height: 1080, background: PR, transformOrigin: '0 50%', transform: `rotateY(${ang}deg)`, boxShadow: `inset -30px 0 60px rgba(255,213,0,${.25 * abre})` }} />
      <div style={{ position: 'absolute', left: 960, top: 0, width: 960, height: 1080, background: PR, transformOrigin: '100% 50%', transform: `rotateY(${-ang}deg)` }} /></div>
    <div style={{ opacity: p(t, .9, 1.3) }}><Palavras texto={tx('S14', 0)} t={t} t0={1.0} st={GE(56, 600)} cor={PR} x={0} y={380} w={1920} align="center" /></div>
    <Linhas linhas={divide(up(tx('S14', 1)), 'E A NOSSA HISTÓRIA', 'GANHOU NOVOS ROSTOS.')} t={t} t0={1.4} st={{ ...EST(62), textAlign: 'center', width: 1920 }} cor={PR} x={0} y={470} />
    <Faixa x={957} y={540 - 540 * fresta} w={6} h={1080 * fresta} cor={AM} style={{ opacity: 1 - abre }} />
  </Cam></Fundo>;
};

// retratos com nome: persiana de baixo para cima, nome entra depois; câmera interna quase parada (rosto preservado)
const Retrato: React.FC<{ id: string; nome: string; x: number; y: number; w: number; h: number; t: number; t0: number; cor?: string; corNome?: string; s?: number }> = ({ id, nome, x, y, w, h, t, t0, corNome = OFF, s = 1 }) => {
  const k = p(t, t0, t0 + .6, E.precisao); const n = p(t, t0 + .4, t0 + .85, E.impacto);
  return <div style={{ position: 'absolute', left: x, top: y, width: w, height: h + 70, transform: `scale(${s})`, transformOrigin: '0 0' }}>
    <div style={{ position: 'absolute', inset: 0, clipPath: `inset(${(1 - k) * 100}% 0 0 0)` }}><Foto id={id} x={0} y={0} w={w} h={h} s={mix(1.1, 1, p(t, t0, t0 + 3, E.contempla))} /></div>
    <div style={{ position: 'absolute', left: 0, top: h, width: w * n, height: 70, background: PR, overflow: 'hidden' }}>
      <div style={{ ...ROT(44), color: corNome, padding: '14px 20px', opacity: n }}>{up(nome)}</div></div></div>;
};
const SEL_A = ['06', '07', '08', '09'], SEL_B = ['10', '11', '12', '13']; const YA = [120, 60, 150, 90], YB = [90, 150, 60, 120];
const TIRA = (i: number) => ({ x: 120 + i * 214, y: 80, w: 180, h: 240 });
export const S15: React.FC<{ d: number }> = () => {
  const t = useT(); const trav = p(t, 3.7, 4.45, E.precisao); const v = Math.sin(Math.PI * trav); const enc = p(t, 6.9, 7.5, E.precisao);
  const nomes = tx('S15', 0) && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => tx('S15', i));
  return <Fundo cor={AM}>
    <Faixa x={0} y={0} w={1920} h={1080 * enc} cor={PR} />
    <div style={{ position: 'absolute', inset: 0, transform: `translateX(${-1920 * trav}px)`, filter: v > .05 ? `blur(${v * 5}px)` : undefined }}>
      {SEL_A.map((id, i) => <div key={id} style={{ transform: `translateX(${-trav * 260 * (i % 2 ? 1 : -.4)}px)` }}><Retrato id={id} nome={nomes[i]} x={110 + i * 440} y={YA[i]} w={390} h={520} s={[1, .94, 1.04, .97][i]} t={t} t0={.1 + i * .18} /></div>)}</div>
    <div style={{ position: 'absolute', inset: 0, transform: `translateX(${1920 * (1 - trav)}px)`, filter: v > .05 ? `blur(${v * 5}px)` : undefined }}>
      {SEL_B.map((id, i) => { const T = TIRA(4 + i), a = { x: 110 + i * 440, y: YB[i] };
        return <div key={id} style={{ opacity: 1 }}><Retrato id={id} nome={nomes[4 + i]} x={mix(a.x, T.x, enc)} y={mix(a.y, T.y, enc)} w={390} h={520} s={mix(1, T.w / 390, enc)} t={t} t0={3.9 + i * .16} /></div>; })}</div>
  </Fundo>;
};

export const S16: React.FC<{ d: number }> = () => {
  const t = useT(); const entra = p(t, 0, .55, E.impacto); const sai = p(t, 2.3, 2.8, E.acelera);
  return <Fundo cor={PR}><div style={{ transform: `translateY(${-sai * 420}px)` }}>
    {[...SEL_A, ...SEL_B].map((id, i) => { const T = TIRA(i); const x = i < 4 ? mix(-900, T.x, entra) : T.x; return <Foto key={id} id={id} x={x} y={T.y} w={T.w} h={T.h} mini />; })}</div>
    <Palavras texto={tx('S16', 0)} t={t} t0={.35} passo={.07} st={GE(70, 600)} x={120} y={520} w={1500} quebras={[3]} style={{ opacity: 1 - sai }} />
  </Fundo>;
};

// V14.3: as oito que chegaram durante o ano, uma a uma, em destaque: entra pelo lado alternado, a anterior recua em profundidade
// e vira miniatura na fila de baixo (a fila cresce até reunir as oito)
const CHEG = ['14', '15', '16', '17', '18', '19', '20', '21'];
export const S17: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const L = (d - .9) / 8; const cur = Math.min(7, Math.max(0, Math.floor((t - .2) / L))); const sai = p(t, d - .55, d, E.acelera);
  const mini = (i: number) => ({ x: 960 - 4 * 132 + i * 132 + 6, y: 908, w: 120, h: 150 });
  return <Fundo cor={PR}><div style={{ opacity: 1 - sai, transform: `scale(${1 - .06 * sai})`, transformOrigin: '960px 540px' }}>
    <Svg style={{ opacity: .35 }}><line x1={0} y1={892} x2={1920} y2={892} stroke={OFF} strokeWidth={3} /></Svg>
    {CHEG.map((id, i) => { const a = .2 + i * L; if (t < a) return null; const lado = i % 2 ? 1 : -1;
      const k = p(t, a, a + .5, E.precisao); const rec = p(t, a + L, a + L + .55, E.precisao); const M = mini(i);
      const big = { x: lado < 0 ? 150 : 1010, y: 70, w: 640, h: 800 };
      const x = mix(big.x + lado * -900 * (1 - k), M.x, rec), y = mix(big.y, M.y, rec), w = mix(big.w, M.w, rec), h = mix(big.h, M.h, rec);
      const nm = p(t, a + .25, a + .7, E.impacto) * (1 - p(t, a + L - .05, a + L + .2));
      return <React.Fragment key={id}>
        <div style={{ opacity: clamp(k * 2.5), filter: rec > 0 && rec < 1 ? `blur(${Math.sin(Math.PI * rec) * 3}px)` : undefined }}>
          <Foto id={id} x={x} y={y} w={w} h={h} foco={[50, 32]} s={mix(1.12, 1.02, p(t, a, a + L + .4, E.contempla))} style={{ boxShadow: rec < 1 ? '0 40px 90px rgba(0,0,0,.55)' : undefined }} prop="RETRATO 4:5" /></div>
        {i === cur && <div style={{ position: 'absolute', left: lado < 0 ? 860 : 0, width: 1060, top: 330, textAlign: lado < 0 ? 'left' : 'right', paddingLeft: lado < 0 ? 0 : 0, overflow: 'hidden', paddingTop: 20 }}>
          <div style={{ ...EST(150), color: AM, padding: lado < 0 ? '0 0 0 0' : '0 60px 0 0', transform: `translateY(${(1 - nm) * 110}%)`, opacity: nm > 0 ? 1 : 0, whiteSpace: 'nowrap' }}>{up(tx('S17', i))}</div></div>}
      </React.Fragment>; })}
  </div></Fundo>;
};

const MURAL = Array.from({ length: 16 }, (_, i) => { const c = i % 4, l = Math.floor(i / 4); return { id: String(6 + i).padStart(2, '0'), x: 1000 + c * 205 + (l % 2) * 40, y: 70 + l * 245 }; });
export const S18: React.FC<{ d: number }> = () => {
  const t = useT(); const z = p(t, 0, 1.4, E.suave); const sai = p(t, 5.1, 5.5);
  return <Fundo cor={PR}><div style={{ opacity: 1 - sai }}>
    <Cam s={mix(1.9, 1, z)} ox={1400} oy={540}>{MURAL.map((m, i) => { const dist = Math.hypot(m.x - 1360, m.y - 470) / 700; const acende = p(t, .3 + dist * .9, .9 + dist * .9);
      return <Foto key={m.id} id={m.id} x={m.x} y={m.y} w={168} h={210} mini op={.25 + .75 * acende} />; })}</Cam>
    <Palavras texto={tx('S18', 0)} t={t} t0={1.0} st={GE(52, 500)} x={110} y={250} w={760} />
    <Palavras texto={tx('S18', 1)} t={t} t0={2.2} st={GE(52, 500)} x={110} y={450} w={760} />
    <Linhas linhas={divide(up(tx('S18', 2)), 'E TODAS AJUDARAM', 'A CONSTRUIR O ECHO.')} t={t} t0={3.3} st={EST(54)} cor={AM} x={106} y={630} /></div>
  </Fundo>;
};

// V14.2 · Manu: foto grande com máscara orgânica, luz quente e suave; MANU em grafite delicado fora da foto (nada sobre o rosto)
// V14.3 · Manu: foto grande com escurecimento leve só do lado do texto
export const S18M: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const ent = p(t, 0, 1.2, E.suave); const sai = p(t, d - .45, d); const ec = eco(t, .4, 4, 1.6, 120, 5.5);
  const fase = (a: number, b: number) => ({ opacity: p(t, a, a + .15) * (1 - p(t, b, b + .45)) });
  return <Fundo cor={PR}><div style={{ opacity: ent * (1 - sai) }}>
    <Foto id="45" x={0} y={0} w={1920} h={1080} foco={[50, 0]} s={mix(1.1, 1.02, p(t, 0, d, E.contempla))} px={mix(-30, 10, p(t, 0, d, E.contempla))} prop="TELA CHEIA" />
    <Faixa x={0} y={0} w={1920} h={1080} cor="linear-gradient(90deg,transparent 40%,rgba(10,10,11,.5) 56%,rgba(10,10,11,.8) 72%)" />
    <Aneis cx={1490} cy={540} raios={ec.raios.map((r) => r + 260 * (r > 0 ? 1 : 0))} ops={ec.ops.map((o) => o * .16)} cor={AM} sw={2} />
    <div style={fase(.3, 2.6)}><Palavras texto={tx('S18M', 0)} t={t} t0={.4} passo={.06} st={GE(58, 600)} x={1200} y={420} w={640} /></div>
    <div style={fase(2.85, 5.0)}><Palavras texto={tx('S18M', 1)} t={t} t0={2.9} passo={.06} st={GE(58, 600)} x={1200} y={420} w={640} /></div>
    <Spray k="MANU" x={1210} y={200} t={t} t0={5.15} dur={1.0} />
    <div style={fase(5.3, 99)}><Palavras texto={tx('S18M', 2)} t={t} t0={5.35} passo={.07} st={GE(54, 600)} x={1204} y={420} w={640} />
      <Palavras texto={tx('S18M', 3)} t={t} t0={6.8} passo={.07} st={GE(54, 600)} cor={AM} x={1204} y={570} w={640} />
      <Palavras texto={tx('S18M', 4)} t={t} t0={8.0} passo={.07} st={GE(54, 500)} x={1204} y={730} w={640} /></div>
  </div></Fundo>;
};

const EDU_MASK = 'linear-gradient(90deg,#000 0%,#000 48%,rgba(0,0,0,.85) 60%,rgba(0,0,0,.45) 74%,rgba(0,0,0,.12) 88%,transparent 100%)';
export const S19: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const ent = p(t, 0, .6); const escurece = p(t, 7.55, 8.2);
  const fr = divide(tx('S19', 2), 'Eduarda,', 'que bom ter você com a gente.');
  const fase = (a: number, b: number) => ({ opacity: p(t, a, a + .1) * (1 - p(t, b, b + .4)), transform: `translateY(${-p(t, b, b + .4) * 30}px)` });
  return <Fundo cor={PR}><div style={{ opacity: ent * (1 - escurece) }}>
    {/* V14.2: máscara suave (gradiente + elipse) no lugar da borda reta; a foto se dissolve no preto onde entra o texto */}
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1500, height: 1080, WebkitMaskImage: EDU_MASK, maskImage: EDU_MASK }}>
      <Foto id="23" x={0} y={0} w={1500} h={1080} s={1.08} px={mix(40, -40, p(t, 0, d, E.contempla))} /></div>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 45% 80% at 84% 50%, rgba(10,10,11,.4), transparent 75%)' }} />
    <div style={fase(0, 2.9)}><Palavras texto={tx('S19', 0)} t={t} t0={.6} passo={.05} st={GE(52, 500)} x={1180} y={360} w={640} /></div>
    <div style={fase(3.1, 5.0)}><Palavras texto={tx('S19', 1)} t={t} t0={3.2} passo={.06} st={GE(56, 500)} x={1180} y={380} w={640} /></div>
    <Spray k="EDUARDA" x={1150} y={400} t={t} t0={5.0} dur={1.3} />
    <Palavras texto={fr[1]} t={t} t0={5.9} passo={.06} st={GE(64, 600)} x={1160} y={700} w={680} />
  </div></Fundo>;
};

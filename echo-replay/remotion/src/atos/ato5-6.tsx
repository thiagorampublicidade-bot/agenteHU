// ATO 5 — O que não aparece no placar (afeto) · ATO 6 — Dentro de quadra (intensidade)
import React from 'react';
import { Img, staticFile } from 'remotion';
import { AM, PR, OFF, CZ, GR, PAPEL, EST, ROT, GE, Fundo, Cam, Foto, Linhas, Palavras, Letras, Spray, Aneis, eco, Traco, Svg, Faixa, Vinheta, BolaV200, p, E, mix, clamp, mola, tremor, tx, up, useT, pouso, divide } from '../lib/base';

// ── ATO 5
// mural de 3840 px: a bola rola e a câmera acompanha; cada painel acende quando a bola passa
const PAINEIS = [{ id: '24', x: 760, y: 250, w: 400, h: 500, i: 1 }, { id: '25', x: 1300, y: 300, w: 760, h: 428, i: 2 },
  { id: '26', x: 2230, y: 280, w: 720, h: 405, i: 3, tela: 'laptop' }, { id: '27', x: 3060, y: 280, w: 720, h: 405, i: 4, tela: 'monitor' }];
export const S20: React.FC<{ d: number }> = () => {
  const t = useT(); const cam = p(t, .9, 5.0, E.precisao) * 1920; const bx = 300 + cam + 760 * Math.sin(Math.PI * .5 * clamp(t / 6)) * .2 + 200 * p(t, 0, .9, E.freia);
  const sai = p(t, 5.0, 5.5, E.acelera);
  return <Fundo cor={GR}>
    <div style={{ position: 'absolute', left: -cam, top: 0, width: 3840, height: 1080 }}>
      {PAINEIS.map((P) => { const acende = p(t, (P.x - 300) / 1920 * 4.6 * .8 + .3, (P.x - 300) / 1920 * 4.6 * .8 + .9, E.impacto);
        const lbl = tx('S20', P.i); const moldura = P.tela ? 26 : 0;
        return <React.Fragment key={P.id}>
          {P.tela && <div style={{ position: 'absolute', left: P.x - moldura, top: P.y - moldura, width: P.w + moldura * 2, height: P.h + moldura * 2, background: '#111114', borderRadius: 18, border: '2px solid #3A3A40' }} />}
          {P.tela === 'laptop' && <div style={{ position: 'absolute', left: P.x - 90, top: P.y + P.h + moldura, width: P.w + 180, height: 26, background: '#2A2A2F', borderRadius: '0 0 20px 20px' }} />}
          {P.tela === 'monitor' && <div style={{ position: 'absolute', left: P.x + P.w / 2 - 60, top: P.y + P.h + moldura, width: 120, height: 70, background: '#2A2A2F' }} />}
          <div style={{ opacity: .3 + .7 * acende, transform: `translateY(${(1 - acende) * 30}px)` }}><Foto id={P.id} x={P.x} y={P.y} w={P.w} h={P.h} s={mix(1.08, 1, acende)} /></div>
          <div style={{ position: 'absolute', left: P.x - moldura, top: P.y + P.h + moldura + 44, overflow: 'hidden', paddingTop: 16, opacity: clamp((P.x - moldura - cam - 40) / 160) }}><div style={{ ...ROT(52), color: AM, transform: `translateY(${(1 - p(t, .2 + (P.x - 300) / 1920 * 3.7, .7 + (P.x - 300) / 1920 * 3.7, E.impacto)) * 110}%)` }}>{lbl}</div></div>
        </React.Fragment>; })}
      <BolaV200 x={bx} y={1000} r={44} giro={bx * 1.3} blur={0} />
      <Faixa x={0} y={1046} w={3840} h={4} cor="#3A3A40" />
    </div>
    <Palavras texto={tx('S20', 0)} t={t} t0={.1} passo={.06} st={GE(54, 500)} x={120} y={100} w={600} />
    <Faixa x={0} y={0} w={1920} h={1080} cor={PR} style={{ opacity: sai }} />
  </Fundo>;
};

// Echo TV: linguagem de replay — números rolam, barra de capítulos preenche
const conta = (alvo: number, k: number) => Math.round(alvo * k);
export const S21: React.FC<{ d: number }> = () => {
  const t = useT(); const linhas = [0, 1, 2].map((i) => { const m = tx('S21', i).match(/^(\d+) (.*)$/)!; return { n: +m[1], r: m[2] }; });
  const tot = 63; let acc = 0; const seg = linhas.map((l) => { const a = acc; acc += l.n / tot; return [a, acc]; });
  const cab = p(t, 0, .5, E.impacto); const rec = Math.floor(t * 2) % 2 === 0;
  return <Fundo cor={PR}>
    <div style={{ position: 'absolute', left: 110, top: 90, width: 1700, height: 900, border: '3px solid #2E2E33', opacity: cab }} />
    <div style={{ position: 'absolute', left: 150, top: 126, display: 'flex', alignItems: 'center', gap: 16, opacity: cab }}>
      <div style={{ width: 22, height: 22, borderRadius: '50%', background: rec ? '#E5342A' : '#5A1A16' }} />
      <Img src={staticFile('marca/echo-tv.png')} style={{ height: 88, width: 'auto' }} /></div>
    {linhas.map((l, i) => { const a = .45 + i * 1.0; const k = p(t, a, a + .8, E.freia); const ent = p(t, a, a + .4, E.impacto);
      return <div key={i} style={{ position: 'absolute', left: 150, top: 230 + i * 210, display: 'flex', alignItems: 'baseline', gap: 34, opacity: ent, transform: `translateX(${(1 - ent) * -60}px)` }}>
        <div style={{ ...EST(190), color: AM, width: 330, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{conta(l.n, k)}</div>
        <div style={{ ...ROT(58), color: OFF }}>{l.r}</div></div>; })}
    {/* barra de capítulos: um segmento por tipo de registro, proporcional ao total */}
    {seg.map(([a, b], i) => { const f = p(t, .45 + i * 1.0, 1.25 + i * 1.0, E.precisao);
      return <Faixa key={i} x={150 + a * 1620 + 4} y={930} w={Math.max(0, (b - a) * 1620 - 8) * f} h={14} cor={i === 0 ? AM : i === 1 ? OFF : CZ} />; })}
    <Faixa x={150} y={936} w={1620} h={2} cor="#2E2E33" />
    <div style={{ position: 'absolute', left: 150 + 1620 * p(t, .45, 3.3, E.linear) - 2, top: 914, width: 4, height: 46, background: OFF }} />
  </Fundo>;
};

export const S22: React.FC<{ d: number }> = () => {
  const t = useT(); const some = p(t, 2.9, 3.6, E.suave); const folha = p(t, 4.5, 5.0, E.precisao);
  return <Fundo cor={PR}>
    <div style={{ opacity: 1 - some, filter: `blur(${some * 14}px)`, transform: `scale(${1 + some * .04})` }}>
      <Palavras texto={tx('S22', 0)} t={t} t0={.1} passo={.05} st={GE(62, 500)} x={150} y={250} />
      <Linhas linhas={[tx('S22', 1)]} t={t} t0={1.0} st={GE(62, 500)} x={150} y={360} />
      <Linhas linhas={[tx('S22', 2)]} t={t} t0={1.6} st={GE(62, 500)} x={150} y={470} /></div>
    <Palavras texto={tx('S22', 3)} t={t} t0={3.5} passo={.08} st={GE(76, 600)} x={0} y={490} w={1920} align="center" />
    <div style={{ position: 'absolute', inset: 0, background: PAPEL, transform: `translateY(${(1 - folha) * 1100}px) rotate(${(1 - folha) * -3}deg)` }} />
  </Fundo>;
};

// V14.2 · memórias com tratamentos diferentes: impressa (31) → tela cheia lateral (32) → álbum grande (28, 44, 29) → momento sem texto → linhas da quadra
const ALB = [{ id: '28', x: 90, y: 250, w: 1000, h: 563, r: -2.5, t0: 5.0, dx: -1300, dy: 120 }, { id: '44', x: 830, y: 120, w: 1000, h: 563, r: 2, t0: 5.45, dx: 1300, dy: -150 }, { id: '29', x: 560, y: 480, w: 900, h: 506, r: -1, t0: 5.9, dx: 0, dy: 900 }];
const QUADRA_S23 = ['M260 190 H1660 V890 H260 Z', 'M960 150 V930', 'M727 190 V890', 'M1193 190 V890'];
export const S23: React.FC<{ d: number }> = ({ d }) => {
  const t = useT();
  const A = pouso(t, .1, { dx: -1000, dy: -200, r0: -12, dur: .75 });
  const lado = p(t, 2.5, 3.1, E.precisao); const sai1 = p(t, 4.6, 5.1, E.acelera);
  const albCam = p(t, 5.0, 8.6, E.contempla); const mergulho = p(t, 7.7, 8.7, E.precisao); const sai2 = p(t, 9.0, 9.5);
  return <Fundo cor={PR}>
    {/* 1 · a impressa sobre a mesa */}
    {t < 3.2 && <div style={{ position: 'absolute', inset: 0, background: PAPEL }}><Cam s={mix(1, 1.04, p(t, 0, 3, E.contempla))}>
      {A.vis && <div style={{ transform: `translate(${A.x}px,${A.y}px) rotate(${A.r}deg)` }}><Foto id="31" x={220} y={150} w={560} h={700} rot={-3} moldura alt={A.alt} fita={A.fita} blur={A.blur} /></div>}
      <Linhas linhas={[tx('S23', 0)]} t={t} t0={.8} st={GE(96, 600)} cor={PR} x={900} y={460} /></Cam></div>}
    {/* 2 · resenhas: a foto nova empurra a mesa para fora, tela cheia */}
    {t >= 2.5 && t < 5.4 && <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 0 0 ${(1 - lado) * 100}%)`, transform: `translateX(${-sai1 * 400}px)`, opacity: 1 - sai1 }}>
      <Foto id="32" x={0} y={0} w={1920} h={1080} s={mix(1.08, 1.02, p(t, 2.5, 5, E.contempla))} prop="RESENHAS · 16:9 · TELA CHEIA" />
      <Faixa x={0} y={700} w={1920} h={380} cor="linear-gradient(transparent,rgba(10,10,11,.8) 60%)" />
      <Linhas linhas={[tx('S23', 1)]} t={t} t0={3.0} st={GE(96, 600)} x={140} y={900} /></div>}
    {/* 3 · álbum: três memórias grandes, de direções diferentes; depois a câmera mergulha na Páscoa sem texto */}
    {t >= 4.8 && t < 9.6 && <div style={{ position: 'absolute', inset: 0, background: '#17171A', opacity: 1 - sai2 }}>
      <Cam s={mix(1, 1.05, albCam) * mix(1, 1.9, mergulho)} ox={mix(960, 1330, mergulho)} oy={mix(540, 400, mergulho)}>
        <div style={{ position: 'absolute', left: 40, top: 60, width: 1840, height: 960, background: PAPEL, borderRadius: 8, boxShadow: '0 30px 80px rgba(0,0,0,.5)' }} />
        {ALB.map((F) => { const k = mola(t, F.t0, { k: 120, c: 17 });
          return <div key={F.id} style={{ transform: `translate(${(1 - k) * F.dx}px,${(1 - k) * F.dy}px)`, opacity: clamp(k * 3) }}><Foto id={F.id} x={F.x} y={F.y} w={F.w} h={F.h} rot={F.r} moldura s={mix(1.06, 1, p(t, F.t0, F.t0 + 3, E.contempla))} fita={clamp((t - F.t0 - .5) / .2)} /></div>; })}
      </Cam>
      <div style={{ opacity: 1 - mergulho }}><div style={{ position: 'absolute', left: 0, right: 0, top: 960, height: 120, background: 'linear-gradient(transparent,rgba(10,10,11,.7))' }} />
        <Palavras texto={tx('S23', 2)} t={t} t0={6.4} passo={.08} st={GE(60, 600)} cor={OFF} x={0} y={985} w={1920} align="center" /></div></div>}
    {/* 4 · a quadra se desenha por baixo da última frase */}
    {t >= 9.0 && <div style={{ position: 'absolute', inset: 0, opacity: p(t, 9.0, 9.5) }}>
      <Svg>{QUADRA_S23.map((dd, i) => <Traco key={i} d={dd} k={p(t, 9.1 + i * .25, 10.3 + i * .25, E.precisao)} cor={i === 1 ? AM : '#4A4A50'} sw={5} />)}</Svg>
      <Palavras texto={tx('S23', 3)} t={t} t0={9.5} passo={.08} st={GE(64, 600)} x={260} y={430} w={1400} align="center" cores={{ 12: AM, 13: AM, 14: AM }} /></div>}
  </Fundo>;
};

// álbum visto de cima, sem texto: a câmera desce devagar e a página vira
export const S24: React.FC<{ d: number }> = () => {
  const t = useT(); const s = mix(1.22, 1, p(t, 0, 3.4, E.contempla)); const vira = p(t, 3.2, 4.4, E.precisao);
  return <Fundo cor="#141416"><Cam s={s} r={mix(-2, 0, p(t, 0, 3.4, E.contempla))}>
    <div style={{ position: 'absolute', left: 200, top: 110, width: 1520, height: 860, background: '#2A2A2F', borderRadius: 10, boxShadow: '0 40px 90px rgba(0,0,0,.6)' }} />
    <div style={{ position: 'absolute', left: 220, top: 128, width: 740, height: 824, background: PAPEL }}>
      <Foto id="31" x={70} y={80} w={300} h={375} rot={-4} moldura s={1} /><Foto id="32" x={330} y={470} w={360} h={240} rot={3} moldura s={1} /></div>
    <div style={{ position: 'absolute', left: 960, top: 128, width: 740, height: 824, perspective: 2400 }}>
      <div style={{ position: 'absolute', inset: 0, background: PR }} />
      <div style={{ position: 'absolute', inset: 0, background: PAPEL, transformOrigin: '0 50%', transform: `rotateY(${-vira * 180}deg)`, backfaceVisibility: 'hidden', boxShadow: `inset 30px 0 60px rgba(0,0,0,${.1 + vira * .4})` }}>
        <Foto id="30" x={130} y={90} w={480} h={600} rot={1.5} moldura s={mix(1.06, 1, p(t, 0, 3, E.contempla))} /></div></div>
    <Faixa x={958} y={128} w={4} h={824} cor="rgba(0,0,0,.25)" />
  </Cam><Faixa x={0} y={0} w={1920} h={1080} cor={PR} style={{ opacity: p(t, 4.0, 4.5) }} /></Fundo>;
};

export const S25: React.FC<{ d: number }> = () => {
  const t = useT(); const fr = divide(tx('S25', 0), 'TEM COISA QUE', 'NÃO CABE EM ESTATÍSTICA.');
  return <Fundo cor={PR}><Cam s={mix(1, 1.03, p(t, 0, 3.5, E.contempla))}>
    <Linhas linhas={[fr[0]]} t={t} t0={.1} st={EST(110)} x={120} y={300} />
    <Spray k="ESTATISTICA" x={124} y={470} t={t} t0={.6} dur={1.9} /></Cam></Fundo>;
};

// ── ATO 6
// quadra vista de cima: as linhas acendem no ritmo e viram a moldura do placar
const QUADRA = ['M260 190 H1660 V890 H260 Z', 'M960 150 V930', 'M727 190 V890', 'M1193 190 V890', 'M200 540 H260 M1660 540 H1720'];
export const S26: React.FC<{ d: number }> = () => {
  const t = useT(); const vira = p(t, 2.6, 3.2, E.precisao);
  return <Fundo cor={PR}>
    <Svg style={{ opacity: 1 - vira * .6 }}>{QUADRA.map((d, i) => { const b = .25 + i * .32; const pulso = Math.exp(-Math.max(0, t - b - .3) * 3);
      return <Traco key={i} d={d} k={p(t, b, b + .3, E.impacto)} cor={i === 1 ? AM : OFF} sw={mix(6, 4, 1 - pulso)} op={.35 + .65 * pulso} />; })}</Svg>
    <div style={{ position: 'absolute', inset: 0, transform: `scale(${1 - vira * .1})`, opacity: 1 - vira }}>
      <Palavras texto={tx('S26', 0)} t={t} t0={.2} passo={.06} st={GE(60, 500)} x={330} y={300} />
      <Linhas linhas={[up(tx('S26', 1))]} t={t} t0={1.4} st={EST(108)} cor={OFF} x={326} y={520} /></div>
  </Fundo>;
};

// placar de 7 segmentos (desenhado em SVG)
const SEG: Record<string, string> = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgcde', '7': 'abc', '8': 'abcdefg', '9': 'abcfgd' };
const Digito: React.FC<{ c: string; x: number; y: number; h: number; cor?: string; apagado?: string }> = ({ c, x, y, h, cor = AM, apagado = '#1E1E22' }) => {
  const w = h * .55, e = h * .11; const on = SEG[c] || '';
  const s = { a: [e * .6, 0, w - e * 1.2, e], g: [e * .6, h / 2 - e / 2, w - e * 1.2, e], d: [e * .6, h - e, w - e * 1.2, e], f: [0, e * .6, e, h / 2 - e * 1.1], b: [w - e, e * .6, e, h / 2 - e * 1.1], e: [0, h / 2 + e * .5, e, h / 2 - e * 1.1], c: [w - e, h / 2 + e * .5, e, h / 2 - e * 1.1] } as Record<string, number[]>;
  return <g transform={`translate(${x} ${y}) skewX(-6)`}>{Object.entries(s).map(([k, [a, b, ww, hh]]) => <rect key={k} x={a} y={b} width={ww} height={hh} rx={e * .35} fill={on.includes(k) ? cor : apagado} />)}</g>;
};
export const S27: React.FC<{ d: number }> = () => {
  const t = useT(); const L = [0, 1, 2, 3].map((i) => { const m = tx('S27', i).match(/^(\d+) (.*)$/)!; return { n: m[1], r: m[2] }; });
  const liga = p(t, 0, .3); const giro = t < .9 ? String(Math.floor(t * 40) % 100).padStart(2, '0') : L[0].n;
  const sobe = p(t, 1.6, 2.1, E.precisao); const [sx, sy] = tremor(t, 3.55, 12, .4, 27);
  const placa = (i: number, x: number, t0: number, destaque = false) => { const k = destaque ? mola(t, t0, { k: 260, c: 14 }) : p(t, t0, t0 + .35, E.impacto);
    return <div key={i} style={{ position: 'absolute', left: x, top: 590, width: 500, height: 330, background: destaque ? AM : '#141417', border: `3px solid ${destaque ? AM : '#2E2E33'}`, transform: `translateY(${(1 - clamp(k)) * 120}px) scale(${destaque ? .8 + .2 * k : 1})`, opacity: clamp(k * 3) }}>
      <svg width={500} height={220} style={{ position: 'absolute', left: 0, top: 20 }}>{[...L[i].n.padStart(2, ' ')].map((c, j) => c !== ' ' && <Digito key={j} c={c} x={140 + j * 120} y={10} h={190} cor={destaque ? PR : OFF} apagado={destaque ? '#E8C200' : '#1E1E22'} />)}</svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 245, textAlign: 'center', ...ROT(48), color: destaque ? PR : OFF }}>{L[i].r}</div></div>; };
  return <Fundo cor={PR}><div style={{ transform: `translate(${sx}px,${sy}px)` }}>
    <div style={{ position: 'absolute', left: 260, top: 190, width: 1400, height: 700, border: '4px solid #2E2E33', opacity: 1 - sobe }} />
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${-sobe * 200}px) scale(${1 - sobe * .35})`, transformOrigin: '960px 300px', opacity: liga }}>
      <svg width={1920} height={1080} style={{ position: 'absolute' }}>{[...giro].map((c, j) => <Digito key={j} c={c} x={640 + j * 330} y={250} h={460} />)}</svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', ...EST(96), color: OFF }}>{L[0].r}</div></div>
    {placa(1, 170, 2.05)}{placa(2, 710, 2.75)}{placa(3, 1250, 3.5, true)}
  </div></Fundo>;
};

export const S28: React.FC<{ d: number }> = () => {
  const t = useT(); const q = t < 1.5 ? 0 : t < 3.0 ? 1 : 2; const enq = [{ s: 1.06, ox: 50, px: 0 }, { s: 1.38, ox: 30, px: 0 }, { s: 1.7, ox: 72, px: 0 }][q];
  const t0 = [0, 1.5, 3.0][q]; const [sx, sy] = tremor(t, t0, 6, .2, 28 + q);
  return <Fundo cor={PR}>
    <div style={{ position: 'absolute', inset: 0, transform: `translate(${sx}px,${sy}px)` }}><Foto id="33" x={0} y={0} w={1920} h={1080} s={enq.s + .03 * (t - t0)} foco={[enq.ox, 45]} /></div>
    <Faixa x={0} y={0} w={1920} h={1080} cor="linear-gradient(90deg,rgba(10,10,11,.75),transparent 55%)" />
    <div style={{ position: 'absolute', left: 120, top: 760, ...GE(68, 700), color: OFF, maxWidth: 1100 }}>{tx('S28', q)}</div>
    <Faixa x={120} y={730} w={120 * p(t, t0, t0 + .25, E.impacto)} h={8} cor={AM} />
  </Fundo>;
};

export const S29: React.FC<{ d: number }> = () => {
  const t = useT(); const v = p(t, .85, 1.15, E.freia); const tr = p(t, 1.75, 2.0, E.impacto); const [sx, sy] = tremor(t, 2.0, 16, .4, 29);
  const wipe = p(t, 2.8, 3.15, E.acelera);
  return <Fundo cor={PR}><div style={{ transform: `translate(${sx}px,${sy}px)` }}>
    <Palavras texto={tx('S29', 0)} t={t} t0={.05} passo={.05} st={GE(54, 500)} cor={CZ} x={130} y={150} />
    <div style={{ position: 'absolute', left: 120 + (1 - v) * 900, top: 290, ...EST(190), color: OFF, filter: v < 1 ? `blur(${(1 - v) * 18}px)` : undefined, opacity: v > 0 ? 1 : 0 }}>{up(tx('S29', 1))}</div>
    <div style={{ position: 'absolute', left: 120, top: 510, transformOrigin: '30% 50%', transform: `scale(${mix(3.2, 1, tr)})`, opacity: tr, ...EST(190), color: OFF }}>{up(tx('S29', 2))}</div></div>
    <div style={{ position: 'absolute', left: -400, top: -200, width: 3000, height: 1600, background: AM, transformOrigin: '0 0', transform: `translateX(${(1 - wipe) * -3200}px) rotate(-8deg)` }} />
    {/* o grafite é o roteiro "Tentou de novo." em caixa alta */}
    {wipe >= 1 && <Spray k="TENTOU" x={140} y={430} t={t} t0={3.05} dur={1.9} />}
  </Fundo>;
};

export const S30: React.FC<{ d: number }> = () => {
  const t = useT(); const linha = p(t, .2, 1.0, E.precisao); const barra = p(t, 2.3, 3.4, E.precisao);
  return <Fundo cor={PR}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 958, height: 700, overflow: 'hidden', opacity: mix(1, .55, barra) }}><Foto id="33" x={0} y={0} w={958} h={700} s={1.08} px={-20 * p(t, 0, 5)} /></div>
    <div style={{ position: 'absolute', left: 962, top: 0, width: 958, height: 700, overflow: 'hidden', clipPath: `inset(0 ${(1 - linha) * 100}% 0 0)` }}><Foto id="34" x={0} y={0} w={958} h={700} s={1.08} px={20 * p(t, 0, 5)} /></div>
    <Faixa x={958} y={0} w={4} h={700 * linha} cor={AM} />
    {/* barra do ano: a segunda metade acende (sem curva nem número inventado) */}
    <Faixa x={120} y={760} w={1680} h={10} cor="#2E2E33" /><Faixa x={962} y={754} w={838 * barra} h={22} cor={AM} />
    <Svg>{Array.from({ length: 13 }, (_, i) => <line key={i} x1={120 + i * 140} x2={120 + i * 140} y1={745} y2={i === 6 ? 800 : 785} stroke={i >= 6 && barra * 6 >= i - 6 ? AM : '#4A4A50'} strokeWidth={i === 6 ? 5 : 3} />)}</Svg>
    <Palavras texto={tx('S30', 0)} t={t} t0={1.0} passo={.06} st={GE(58, 600)} x={120} y={850} w={1700} cores={{ 7: AM, 8: AM, 9: AM, 10: AM }} />
  </Fundo>;
};

export const S31: React.FC<{ d: number }> = () => {
  const t = useT(); const ramp = t < 1.4 ? E.freia(t / 1.4) : 1; const s = mix(1.3, 1.06, ramp); const congela = t > 1.4;
  const marca = p(t, 1.5, 2.0, E.precisao); const ec = eco(t, 2.0, 4, .45, 520, 2.2);
  return <Fundo cor={PR}>
    <Foto id="35" x={0} y={0} w={1920} h={1080} s={s} blur={ramp < .6 ? (1 - ramp / .6) * 6 : 0} escurecer={congela ? .15 : 0} />
    {congela && <Faixa x={0} y={0} w={1920} h={1080} cor="rgba(255,255,255,.06)" style={{ opacity: 1 - p(t, 1.4, 1.6) }} />}
    <Svg><circle cx={1260} cy={430} r={150} fill="none" stroke={AM} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - marca} transform="rotate(-90 1260 430)" /></Svg>
    <Aneis cx={1260} cy={430} raios={ec.raios.map((r) => r + 150 * (r > 0 ? 1 : 0))} ops={ec.ops.map((o) => o * .7)} cor={AM} sw={4} />
    {congela && <Svg style={{ opacity: .85 }}><rect x={120} y={110} width={14} height={50} fill={OFF} /><rect x={146} y={110} width={14} height={50} fill={OFF} /></Svg>}
    <Faixa x={0} y={760} w={1920} h={320} cor="linear-gradient(transparent,rgba(10,10,11,.85) 60%)" />
    <Linhas linhas={[tx('S31', 0)]} t={t} t0={1.7} st={GE(60, 500)} x={120} y={860} />
    <Palavras texto={tx('S31', 1)} t={t} t0={2.8} passo={.08} st={GE(60, 600)} x={120} y={950} cores={{ 3: AM }} />
  </Fundo>;
};

export const S32: React.FC<{ d: number }> = () => {
  const t = useT(); const fr = divide(tx('S32', 0), 'E ISSO ERA SÓ O', 'COMEÇO.'); const apaga = p(t, 3.3, 3.8);
  return <Fundo cor={PR}><div style={{ opacity: 1 - apaga }}><Cam s={mix(1.02, 1, p(t, 0, 3.5, E.contempla))}>
    <Linhas linhas={[fr[0]]} t={t} t0={.05} st={EST(120)} x={160} y={290} />
    <Spray k="COMECO" x={170} y={470} t={t} t0={.55} dur={1.4} /></Cam></div></Fundo>;
};

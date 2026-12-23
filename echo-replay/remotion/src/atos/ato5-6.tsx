// ATO 5 — O que não aparece no placar (afeto) · ATO 6 — Dentro de quadra (intensidade)
import React from 'react';
import { Img, staticFile, OffthreadVideo, Audio, Sequence, random } from 'remotion';
import AUDIO from '../gerado/audio.json';
import { AM, PR, OFF, CZ, GR, PAPEL, EST, ROT, GE, sprayTam, Fundo, Cam, Foto, Linhas, Palavras, Letras, Spray, Aneis, eco, Traco, Svg, Faixa, Vinheta, BolaV200, p, E, mix, clamp, mola, tremor, tx, up, useT, pouso, divide } from '../lib/base';

// ── ATO 5
// mural de 3840 px: a bola rola e a câmera acompanha; cada painel acende quando a bola passa
const PAINEIS = [{ id: '24', x: 760, y: 250, w: 400, h: 500, i: 1 }, { id: '25', x: 1300, y: 300, w: 760, h: 428, i: 2 },
  { id: '26', x: 2230, y: 280, w: 720, h: 405, i: 3, tela: 'laptop' }, { id: '27', x: 3060, y: 280, w: 720, h: 405, i: 4, tela: 'monitor' }];
export const S20: React.FC<{ d: number }> = () => {
  // V14.3b · 8 s: cada item acende e ganha o rótulo na sua vez; a câmera termina parada no assistente virtual
  const t = useT(); const cam = p(t, 1.6, 5.6, E.precisao) * 1920; const bx = 300 + cam + 200 * p(t, 0, .9, E.freia);
  const sai = p(t, 7.5, 8.0, E.acelera); const TP = [1.0, 2.3, 3.9, 5.4];
  return <Fundo cor={GR}>
    <div style={{ position: 'absolute', left: -cam, top: 0, width: 3840, height: 1080 }}>
      {PAINEIS.map((P) => { const ta = TP[P.i - 1]; const acende = p(t, ta, ta + .5, E.impacto);
        const lbl = tx('S20', P.i); const moldura = P.tela ? 26 : 0;
        return <React.Fragment key={P.id}>
          {P.tela && <div style={{ position: 'absolute', left: P.x - moldura, top: P.y - moldura, width: P.w + moldura * 2, height: P.h + moldura * 2, background: '#111114', borderRadius: 18, border: '2px solid #3A3A40' }} />}
          {P.tela === 'laptop' && <div style={{ position: 'absolute', left: P.x - 90, top: P.y + P.h + moldura, width: P.w + 180, height: 26, background: '#2A2A2F', borderRadius: '0 0 20px 20px' }} />}
          {P.tela === 'monitor' && <div style={{ position: 'absolute', left: P.x + P.w / 2 - 60, top: P.y + P.h + moldura, width: 120, height: 70, background: '#2A2A2F' }} />}
          <div style={{ opacity: .3 + .7 * acende, transform: `translateY(${(1 - acende) * 30}px)` }}><Foto id={P.id} x={P.x} y={P.y} w={P.w} h={P.h} s={mix(1.08, 1, acende)} /></div>
          <div style={{ position: 'absolute', left: P.x - moldura, top: P.y + P.h + moldura + 44, overflow: 'hidden', paddingTop: 16, opacity: 1 }}><div style={{ ...ROT(52), color: AM, transform: `translateY(${(1 - p(t, ta + .2, ta + .65, E.impacto)) * 110}%)` }}>{lbl}</div></div>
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

// V14.3 · memórias: alterna impresso → tela cheia → álbum → tela cheia; nenhuma foto cobre rostos de outra; menos zoom e escurecimento
const ALB = [{ id: '28', x: 110, y: 170, w: 820, h: 461, r: -1.5, t0: 5.0, dx: -1300, dy: 120 }, { id: '44', x: 990, y: 230, w: 820, h: 461, r: 1.5, t0: 5.35, dx: 1300, dy: -150 }];
const QUADRA_S23 = ['M260 190 H1660 V890 H260 Z', 'M960 150 V930', 'M727 190 V890', 'M1193 190 V890'];
export const S23: React.FC<{ d: number }> = ({ d }) => {
  const t = useT();
  const A = pouso(t, .1, { dx: -1000, dy: -200, r0: -12, dur: .75 });
  const lado = p(t, 2.5, 3.1, E.precisao); const R = 3.2; /* V14.3c · mais tempo para o vídeo das resenhas */ const sai1 = p(t, 4.6 + R, 5.1 + R, E.acelera);
  const alb = p(t, 4.8 + R, 5.2 + R) * (1 - p(t, 7.3 + R, 7.7 + R)); const cheia = p(t, 7.2 + R, 7.8 + R, E.precisao); const sai2 = p(t, 9.0 + R, 9.5 + R);
  return <Fundo cor={PR}>
    {/* 1 · a impressa sobre a mesa */}
    {t < 3.2 && <div style={{ position: 'absolute', inset: 0, background: PAPEL }}><Cam s={mix(1, 1.03, p(t, 0, 3, E.contempla))}>
      {A.vis && <div style={{ transform: `translate(${A.x}px,${A.y}px) rotate(${A.r}deg)` }}><Foto id="31" x={220} y={150} w={560} h={700} rot={-3} moldura alt={A.alt} fita={A.fita} blur={A.blur} /></div>}
      <Linhas linhas={[tx('S23', 0)]} t={t} t0={.8} st={GE(100, 600)} cor={PR} x={900} y={460} /></Cam></div>}
    {/* 2 · resenhas em tela cheia */}
    {t >= 2.5 && t < 5.4 + R && <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', clipPath: `inset(0 0 0 ${(1 - lado) * 100}%)`, transform: `translateX(${-sai1 * 400}px)`, opacity: 1 - sai1 }}>
      <div style={{ position: 'absolute', inset: 0, background: GR }} />
      <div style={{ position: 'absolute', left: 230, top: 60, width: 540, height: 960, overflow: 'hidden', outline: `6px solid ${OFF}`, boxShadow: '0 30px 80px rgba(0,0,0,.5)', transform: 'rotate(-1.5deg)' }}>
        <Sequence from={Math.round(2.5 * 30)}><OffthreadVideo src={staticFile('videos/ensaio.mp4')} muted trimBefore={Math.round(7 * 30)} style={{ width: 540, height: 960, objectFit: 'cover' }} /></Sequence></div>
      <Linhas linhas={[tx('S23', 1)]} t={t} t0={3.0} st={GE(110, 700)} x={900} y={470} /></div>}
    {/* 3 · álbum: duas memórias lado a lado, sem sobreposição */}
    {t >= 4.8 + R && t < 7.8 + R && <div style={{ position: 'absolute', inset: 0, background: PAPEL, opacity: alb }}>
      <Cam s={mix(1, 1.03, p(t, 4.8 + R, 7.8 + R, E.contempla))}>
        {ALB.map((F) => { const k = mola(t, F.t0 + R, { k: 120, c: 17 });
          return <div key={F.id} style={{ transform: `translate(${(1 - k) * F.dx}px,${(1 - k) * F.dy}px)`, opacity: clamp(k * 3) }}><Foto id={F.id} x={F.x} y={F.y} w={F.w} h={F.h} rot={F.r} moldura s={1.01} fita={clamp((t - F.t0 - R - .5) / .2)} /></div>; })}
      </Cam>
      <Palavras texto={tx('S23', 2)} t={t} t0={5.7 + R} passo={.08} st={GE(64, 700)} cor={PR} x={0} y={860} w={1920} align="center" /></div>}
    {/* 4 · tela cheia sem texto: um momento para respirar */}
    {t >= 7.2 + R && t < 9.6 + R && <div style={{ position: 'absolute', inset: 0, clipPath: `inset(${(1 - cheia) * 50}% 0 ${(1 - cheia) * 50}% 0)`, opacity: 1 - sai2 }}>
      <Foto id="29" x={0} y={0} w={1920} h={1080} s={mix(1.0, 1.05, p(t, 7.2 + R, 9.6 + R, E.contempla))} /></div>}
    {/* 5 · a quadra se desenha por baixo da última frase */}
    {t >= 9.0 + R && <div style={{ position: 'absolute', inset: 0, opacity: p(t, 9.0 + R, 9.5 + R) }}>
      <Svg>{QUADRA_S23.map((dd, i) => <Traco key={i} d={dd} k={p(t, 9.1 + R + i * .25, 10.3 + R + i * .25, E.precisao)} cor={i === 1 ? AM : '#4A4A50'} sw={5} />)}</Svg>
      <Palavras texto={tx('S23', 3)} t={t} t0={9.5 + R} passo={.08} st={GE(64, 600)} x={260} y={430} w={1400} align="center" cores={{ 12: AM, 13: AM, 14: AM }} /></div>}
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
// V14.3b · atletas sérias / gritando (quadros do vídeo antigo do grito) num painel vertical que troca junto com o texto
// V14.3c · grade de vídeos verticais: as colunas entram uma a uma até preencher a tela e tocam ao mesmo tempo
const VID_OK = ['m1', 'm2', 'm3', 'm4', 't1', 't2', 't3', 't4', 'j1', 'j2', 'j3', 'j4'];
export const Grade: React.FC<{ ids: string[]; t: number; a: number; b: number }> = ({ ids, t, a, b }) => {
  if (t < a || t > b) return null; const n = ids.length; const w = 1920 / n; const sai = p(t, b - .35, b, E.acelera);
  return <div style={{ position: 'absolute', inset: 0, background: PR, opacity: 1 - sai }}>{ids.map((id, m) => { const t0 = a + m * .32; const k = p(t, t0, t0 + .45, E.precisao);
    return <div key={id} style={{ position: 'absolute', left: m * w, top: 0, width: w, height: 1080, overflow: 'hidden', clipPath: `inset(${(1 - k) * 100}% 0 0 0)`, borderLeft: m ? `4px solid ${PR}` : undefined }}>
      {VID_OK.includes(id)
        ? <Sequence from={Math.round(t0 * 30)} layout="none"><OffthreadVideo src={staticFile(`videos/grade/${id}.mp4`)} muted style={{ width: w, height: 1080, objectFit: 'cover', transform: `scale(${mix(1.12, 1.02, k)})` }} /></Sequence>
        : <div style={{ position: 'absolute', inset: 0, background: '#1A1A1E', display: 'flex', alignItems: 'center', justifyContent: 'center', ...ROT(28), color: '#55555C' }}>VÍDEO PENDENTE</div>}</div>; })}</div>;
};
// V14.3c · sem fotos: as duas frases grandes, a segunda em destaque
export const S26: React.FC<{ d: number }> = () => {
  const t = useT(); const vira = p(t, 2.6, 3.2, E.precisao); const [sx, sy] = tremor(t, 1.4, 12, .35, 26);
  const cen: React.CSSProperties = { width: 1920, textAlign: 'center' };
  return <Fundo cor={PR}><div style={{ opacity: 1 - vira, transform: `translate(${sx}px,${sy}px)` }}>
    <Palavras texto={tx('S26', 0)} t={t} t0={.15} passo={.06} st={GE(72, 500)} x={0} y={250} w={1920} align="center" />
    {divide(up(tx('S26', 1)), 'NEM SEMPRE', 'FOI FÁCIL.') && null}<Linhas linhas={['NEM SEMPRE']} t={t} t0={1.3} st={{ ...EST(190), ...cen }} cor={OFF} x={0} y={400} style={{ opacity: p(t, 1.3, 1.36) }} />
    <Linhas linhas={['FOI FÁCIL.']} t={t} t0={1.45} st={{ ...EST(190), ...cen }} cor={AM} x={0} y={610} style={{ opacity: p(t, 1.45, 1.51) }} /></div>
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

// V14.3c · sem fotos: cada frase grande e centralizada, num golpe
export const S28: React.FC<{ d: number }> = () => {
  const t = useT(); const T0 = [0, 1.5, 3.0]; const q = t < 1.5 ? 0 : t < 3.0 ? 1 : 2; const t0 = T0[q];
  const k = p(t, t0, t0 + .22, E.impacto); const [sx, sy] = tremor(t, t0, 12, .3, 28 + q);
  return <Fundo cor={PR}><div style={{ position: 'absolute', inset: 0, transform: `translate(${sx}px,${sy}px)` }}>
    <Faixa x={960 - 90 * k} y={330} w={180 * k} h={10} cor={AM} />
    <div style={{ position: 'absolute', left: 140, right: 140, top: 360, textAlign: 'center', ...EST(124), whiteSpace: 'normal', lineHeight: 1.05, color: q === 2 ? AM : OFF, transform: `scale(${mix(1.25, 1, k)})`, opacity: k, filter: k < 1 ? `blur(${(1 - k) * 8}px)` : undefined }}>{up(tx('S28', q))}</div>
  </div></Fundo>;
};

// V14.3 · VOLTOU / TREINOU / TENTOU DE NOVO: cada palavra num golpe, com troca seca de fundo e tremor
export const S29: React.FC<{ d: number }> = () => {
  const t = useT(); const g = [.95, 1.85, 9.15]; /* V14.3c · entre TREINOU e TENTOU DE NOVO: musculação e treinos, 4 vídeos por tela */ const fase = t < g[0] ? -1 : t < g[1] ? 0 : t < g[2] ? 1 : 2;
  const [sx, sy] = tremor(t, g[Math.max(0, fase)], fase === 2 ? 20 : 14, .35, 29 + fase);
  const fundo = [PR, PR, OFF, AM][fase + 1]; const cor = [OFF, OFF, PR, PR][fase + 1];
  const golpe = (i: number) => { const k = p(t, g[i], g[i] + .18, E.impacto); return { transform: `scale(${mix(1.6, 1, k)})`, opacity: k, filter: k < 1 ? `blur(${(1 - k) * 8}px)` : undefined }; };
  return <Fundo cor={fundo}><div style={{ position: 'absolute', inset: 0, transform: `translate(${sx}px,${sy}px)` }}>
    {fase < 0 && <Palavras texto={tx('S29', 0)} t={t} t0={.05} passo={.05} st={GE(62, 500)} cor={OFF} x={0} y={480} w={1920} align="center" />}
    {fase === 0 && <div style={{ position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', ...EST(250), color: cor, ...golpe(0) }}>{up(tx('S29', 1))}</div>}
    {fase === 1 && <div style={{ position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', ...EST(250), color: cor, ...golpe(1) }}>{up(tx('S29', 2))}</div>}
  </div>
    <Grade ids={['m1', 'm2', 'm3', 'm4']} t={t} a={2.75} b={5.95} />
    <Grade ids={['t1', 't2', 't3', 't4']} t={t} a={5.95} b={9.15} />
  <div style={{ position: 'absolute', inset: 0, transform: `translate(${sx}px,${sy}px)` }}>
    {fase === 1 && t < 2.75 && <div style={{ position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', ...EST(110), color: 'rgba(10,10,11,.18)' }}>{up(tx('S29', 1))}</div>}
    {fase === 2 && <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', ...EST(96), color: 'rgba(10,10,11,.22)', opacity: p(t, g[2], g[2] + .2) }}>{up(tx('S29', 1))} {up(tx('S29', 2))}</div>}
    {/* o grafite é o roteiro "Tentou de novo." em caixa alta */}
    {fase === 2 && <Spray k="TENTOU" x={(1920 - sprayTam('TENTOU').w) / 2} y={420} t={t} t0={g[2] + .1} dur={1.7} />}
  </div></Fundo>;
};

export const S30: React.FC<{ d: number }> = () => {
  const t = useT(); const linha = p(t, .2, 1.0, E.precisao); const barra = p(t, 2.3, 3.4, E.precisao);
  return <Fundo cor={PR}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 958, height: 700, overflow: 'hidden', opacity: mix(1, .55, barra) }}><Foto id="33" x={0} y={0} w={958} h={700} s={1.08} px={-20 * p(t, 0, 5)} /></div>
    <div style={{ position: 'absolute', left: 962, top: 0, width: 958, height: 700, overflow: 'hidden', clipPath: `inset(0 ${(1 - linha) * 100}% 0 0)` }}><Foto id="81" x={0} y={0} w={958} h={700} foco={[50, 60]} s={1.04} px={10 * p(t, 0, 5)} prop="ÚLTIMO AMISTOSO · VERTICAL" /></div>
    <Faixa x={958} y={0} w={4} h={700 * linha} cor={AM} />
    {/* barra do ano: a segunda metade acende (sem curva nem número inventado) */}
    <Faixa x={120} y={760} w={1680} h={10} cor="#2E2E33" /><Faixa x={962} y={754} w={838 * barra} h={22} cor={AM} />
    <Svg>{Array.from({ length: 13 }, (_, i) => <line key={i} x1={120 + i * 140} x2={120 + i * 140} y1={745} y2={i === 6 ? 800 : 785} stroke={i >= 6 && barra * 6 >= i - 6 ? AM : '#4A4A50'} strokeWidth={i === 6 ? 5 : 3} />)}</Svg>
    <Palavras texto={tx('S30', 0)} t={t} t0={1.0} passo={.06} st={GE(58, 600)} x={120} y={850} w={1700} cores={{ 7: AM, 8: AM, 9: AM, 10: AM }} />
  </Fundo>;
};

// V14.3 · grito de guerra: vídeo real em câmera lenta como fundo estilizado (duotone amarelo + distorção), texto grande por cima,
// no auge o grafite "OOOOO ECHO!!" com ondas; o áudio original entra como trilha separada (a trilha provisória não muda)
const VEL_GRITO = .5;
export const S31: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const ent = p(t, 0, .7, E.suave); const sai = p(t, d - .6, d);
  const limpa = p(t, 3.95, 4.35, E.acelera); const pico = t >= 4.3; const ec = eco(t, 4.5, 6, .3, 900, 2.4);
  const dist = .35 + (pico ? 1.4 * Math.exp(-(t - 4.4) * 1.3) : 0); const seed = Math.floor(t * 12); const [sx, sy] = tremor(t, 4.4, 18, .5, 31);
  const freq = (.008 + .004 * random(`f${seed}`)).toFixed(4); const { w: gw, h: gh } = sprayTam('GRITO');
  const glitch = random(`g${seed}`) > .82 ? (random(`gx${seed}`) - .5) * 60 * dist : 0;
  return <Fundo cor={PR}>
    <svg width={0} height={0} style={{ position: 'absolute' }}><filter id="distorce"><feTurbulence type="fractalNoise" baseFrequency={`${freq} ${(+freq * 6).toFixed(4)}`} numOctaves={2} seed={seed} />
      <feDisplacementMap in="SourceGraphic" scale={28 * dist} xChannelSelector="R" yChannelSelector="G" /></filter></svg>
    <div style={{ position: 'absolute', inset: -40, opacity: ent * (1 - sai), transform: `translate(${sx + glitch}px,${sy}px) scale(${mix(1.12, 1.04, p(t, 0, d, E.contempla))})`, filter: 'url(#distorce)' }}>
      {AUDIO.gritoVideo ? <OffthreadVideo src={staticFile('videos/grito.mp4')} muted playbackRate={VEL_GRITO} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 45%', filter: 'grayscale(1) contrast(1.45) brightness(1.08)' }} />
        : <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg,#4A4A50 0 8px,#2C2C31 8px 26px)' }} />}
      {/* duotone: preto continua preto, claros viram amarelo da marca */}
      <div style={{ position: 'absolute', inset: 0, background: AM, mixBlendMode: 'multiply' }} />
    </div>
    <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg,rgba(10,10,11,.16) 0 2px,transparent 2px 6px)', opacity: 1 - sai }} />
    <Vinheta op={.45} />
    {/* texto grande por cima: aprendendo → evoluindo → some tudo */}
    <Faixa x={0} y={0} w={1920} h={520} cor="linear-gradient(rgba(10,10,11,.78),rgba(10,10,11,.5) 60%,transparent)" style={{ opacity: (1 - limpa) * p(t, .3, .8) }} />
    <div style={{ position: 'absolute', inset: 0, transform: `translateY(${-limpa * 260}px)`, opacity: 1 - limpa }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center' }}><Linhas linhas={[up(tx('S31', 0))]} t={t} t0={.6} st={{ ...EST(84), width: 1920, textAlign: 'center' }} cor={t > 2.2 ? CZ : OFF} x={0} y={0} /></div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 240, textAlign: 'center' }}><Linhas linhas={[up(tx('S31', 1))]} t={t} t0={2.2} st={{ ...EST(84), width: 1920, textAlign: 'center' }} cor={AM} x={0} y={0} /></div></div>
    {pico && <div style={{ opacity: 1 - sai, transform: `translate(${sx}px,${sy}px)` }}>
      <Aneis cx={960} cy={540} raios={ec.raios.map((r) => r + 200 * (r > 0 ? 1 : 0))} ops={ec.ops.map((o) => o * .6)} cor={OFF} sw={5} />
      <Spray k="GRITO" x={(1920 - gw) / 2} y={540 - gh / 2} t={t} t0={4.45} dur={1.5} /></div>}
    {AUDIO.grito && !(AUDIO as any).v15 && <Sequence from={Math.round(2.0 * 30)}><Audio src={staticFile('audio/grito.wav')} volume={.95} /></Sequence>}
  </Fundo>;
};

export const S32: React.FC<{ d: number }> = () => {
  const t = useT(); const fr = divide(tx('S32', 0), 'E ISSO ERA SÓ O', 'COMEÇO.'); const apaga = p(t, 3.3, 3.8);
  return <Fundo cor={PR}><div style={{ opacity: 1 - apaga }}><Cam s={mix(1.02, 1, p(t, 0, 3.5, E.contempla))}>
    <Linhas linhas={[fr[0]]} t={t} t0={.05} st={EST(120)} x={160} y={290} />
    <Spray k="COMECO" x={170} y={470} t={t} t0={.55} dur={1.4} /></Cam></div>
    {/* V14.3c · depois da frase, os jogos: vídeos lado a lado, antes do troféu */}
    <Grade ids={['j1', 'j2', 'j3', 'j4']} t={t} a={3.7} b={7.6} /></Fundo>;
};

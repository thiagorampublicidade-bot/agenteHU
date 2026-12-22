// ATO 1 — Se você pudesse voltar (curiosidade) · ATO 2 — Onde tudo começou (nostalgia)
import React from 'react';
import { random, staticFile } from 'remotion';
import FOTOS from '../gerado/fotos.json';
import { AM, PR, OFF, CZ, PAPEL, EST, GE, Fundo, Cam, Foto, Linhas, Palavras, Letras, Spray, Aneis, eco, Traco, Svg, Faixa, Vinheta, p, E, mix, clamp, tx, up, useT, pouso, razao, divide } from '../lib/base';

// rasgo de fita: o quadro em fatias horizontais deslocadas (rebobinagem)
const Rasgo: React.FC<{ k: number; seed: number; children: React.ReactNode }> = ({ k, seed, children }) => {
  if (k <= 0.01) return <>{children}</>;
  const n = 7; return <>{Array.from({ length: n }, (_, i) => { const a = (i / n) * 100, b = 100 - ((i + 1) / n) * 100;
    const dx = (random(`r${seed}-${i}`) - .5) * 2 * k * 90; return <div key={i} style={{ position: 'absolute', inset: 0, clipPath: `inset(${a}% 0 ${b}% 0)`, transform: `translateX(${dx}px)` }}>{children}</div>; })}</>;
};
const faixaProp = (w: number, h: number, orig: string) => `JANELA ${razao(w, h)} · ORIGINAL ${orig}`;

// V14.3 · abertura: quadra vazia (FOTO 40) em zoom lento e contínuo, escurecimento leve; duas frases em momentos separados, sem corte
const TOPO_REDE = 362;
export const S01: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const z = p(t, 0, d, (x) => x); const ent = p(t, 0, 1.8, E.suave);
  const um = p(t, 1.8, 2.4) * (1 - p(t, 5.3, 5.9)); const dois = t > 6.0;
  return <Fundo cor={PR}>
    <div style={{ position: 'absolute', inset: 0, opacity: ent }}>
      <Foto id="40" x={0} y={0} w={1920} h={1080} s={mix(1.0, 1.24, z)} foco={[50, 56]} prop="16:9 · TELA CHEIA · ZOOM LENTO ATÉ O CENTRO DA QUADRA" /></div>
    <Vinheta op={.2} />
    {/* V14.3b: frase pequena, logo acima do topo da rede, mais conceitual */}
    <div style={{ opacity: um, filter: `blur(${p(t, 5.3, 5.9) * 6}px)` }}><Letras texto={tx('S01', 0)} t={t} t0={1.9} cps={22} st={{ ...GE(42, 400), letterSpacing: '.02em', textShadow: '0 2px 18px rgba(0,0,0,.5)' }} x={0} y={TOPO_REDE} w={1920} align="center" /></div>
    {dois && <Palavras texto={tx('S01', 1)} t={t} t0={6.2} passo={.11} dur={.7} st={{ ...GE(42, 500), letterSpacing: '.02em', textShadow: '0 2px 18px rgba(0,0,0,.5)' }} x={0} y={TOPO_REDE} w={1920} align="center" />}
  </Fundo>;
};

// V14.3 · rebobinagem VHS: 13 registros reais de 2026, do mais recente ao mais antigo, com mês/ano regredindo (aprovado).
// Fotos horizontais em tela cheia; verticais como quadros soltos na fita. Começa rápida e desacelera até virar o ponto da origem.
// V14.3b · 24 registros (amistosos e treinos), mais horizontais; as datas só passam a ideia do tempo voltando (aprovado pelo cliente)
// V14.3c · só fotos horizontais, todas em tela cheia (a data só passa a ideia do tempo voltando)
const ORDEM: [string, number?][] = ['70', '50', '71', '28', '72', '52', '73', '44', '74', '54', '75', '29', '76', '58', '77', '32', '78', '60', '79', '34', '80', '61', '02'].map((id) => [id]);
const MESES = ['DEZ', 'NOV', 'OUT', 'SET', 'AGO', 'JUL', 'JUN', 'MAI', 'ABR', 'MAR', 'FEV', 'JAN'];
const VOLTA = ORDEM.map(([id, v], j) => ({ id, v, dt: `${MESES[Math.floor(j / 2)]} 2026` }));
const DUR_V = VOLTA.map((_, j) => .17 + .75 * Math.pow(j / (VOLTA.length - 1), 3));
export const S03: React.FC<{ d: number }> = () => {
  const t = useT(); let acc = .1; const ini = VOLTA.map((_, j) => { const a = acc; acc += DUR_V[j]; return a; }); const fimF = acc;
  let i = 0; ini.forEach((a, j) => { if (t >= a) i = j; }); const loc = t - ini[i]; const vel = 1 - i / (VOLTA.length - 1); const V = VOLTA[i];
  const enc = p(t, fimF - .05, fimF + 1.0, E.acelera); const ponto = p(t, fimF + .7, fimF + 1.1, E.impacto);
  const anel = Array.from({ length: 6 }, (_, j) => Math.max(0, (1 - enc) * (260 + j * 170) - 40));
  const ent = p(loc, 0, Math.min(.2, DUR_V[i] * .55), E.impacto); const rasgo = .12 + .75 * vel * (1 - p(loc, 0, DUR_V[i]));
  const seed = Math.floor(t * 15); const jit = (random(`j${seed}`) - .5) * 14 * vel;
  const ant = i > 0 ? VOLTA[i - 1] : null;
  const quadro = (Q: typeof V, k: number, s0: number) => Q.v
    ? <div style={{ position: 'absolute', inset: 0 }}><div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg,#111114 0 300px,#0D0D10 300px 600px)' }} />
        <Rasgo k={k} seed={seed}><Foto id={Q.id} x={660} y={50} w={600} h={980} s={s0} blur={k * 1.6} style={{ boxShadow: '0 30px 80px rgba(0,0,0,.6)', outline: `6px solid ${OFF}` }} prop="VERTICAL · QUADRO NA FITA" /></Rasgo></div>
    : <Rasgo k={k} seed={seed}><Foto id={Q.id} x={0} y={0} w={1920} h={1080} s={s0} escurecer={.08} blur={k * 1.6} /></Rasgo>;
  const rgb = 3 + 20 * vel; const onda = 4 + 16 * vel; const fq = (.004 + .003 * random(`q${seed}`)).toFixed(4);
  return <Fundo cor={PR}>
    <svg width={0} height={0} style={{ position: 'absolute' }}><filter id="vhs" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency={`0.0005 ${fq}`} numOctaves={1} seed={seed} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={onda} xChannelSelector="R" yChannelSelector="B" result="w" />
      <feOffset in="w" dx={rgb} result="r0" /><feColorMatrix in="r0" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
      <feOffset in="w" dx={-rgb} result="b0" /><feColorMatrix in="b0" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
      <feColorMatrix in="w" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
      <feComposite in="r" in2="g" operator="arithmetic" k2="1" k3="1" result="rg" /><feComposite in="rg" in2="b" operator="arithmetic" k2="1" k3="1" /></filter></svg>
    <div style={{ position: 'absolute', inset: 0, transformOrigin: '960px 540px', transform: `translateY(${jit}px) scale(${mix(1, .02, enc)}) rotate(${-enc * 20}deg)`, opacity: 1 - p(t, fimF + .6, fimF + .85), filter: enc < .5 ? 'url(#vhs) saturate(1.25) contrast(1.08)' : undefined }}>
      {ant && <div style={{ position: 'absolute', inset: 0, transform: `translateX(${ent * 900}px)`, opacity: 1 - ent * .6 }}>{quadro(ant, .4 + .5 * vel, 1.04)}</div>}
      {/* o quadro novo entra da esquerda para a direita: a fita corre para trás */}
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${(1 - ent) * -1920}px)` }}>{quadro(V, rasgo, mix(1.1, 1.03, p(loc, 0, DUR_V[i], E.freia)))}</div>
      {/* aberração cromática e faixa de tracking */}
      <div style={{ position: 'absolute', inset: 0, mixBlendMode: 'screen', background: `linear-gradient(90deg, rgba(255,0,60,${.1 * vel}), transparent 8%, transparent 92%, rgba(0,200,255,${.1 * vel}))` }} />
      {[0, 1, 2].map((m) => <div key={m} style={{ position: 'absolute', left: 0, right: 0, top: (random(`b${seed}-${m}`) * 1080), height: [70, 14, 6][m] + 80 * vel * (m ? .3 : 1), background: m ? 'repeating-linear-gradient(90deg,rgba(255,255,255,.5) 0 3px,transparent 3px 9px,rgba(255,255,255,.25) 9px 11px,transparent 11px 23px)' : 'rgba(255,255,255,.12)', filter: m ? undefined : 'blur(5px)', opacity: (.4 + .6 * vel) * (random(`o${seed}-${m}`) > .25 ? 1 : 0) }} />)}
      {/* faixa de troca de cabeça: rodapé deslocado e com ruído */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 46, background: 'repeating-linear-gradient(90deg,rgba(255,255,255,.35) 0 2px,rgba(10,10,11,.6) 2px 7px)', transform: `translateX(${(random(`h${seed}`) - .5) * 80}px)`, opacity: .7 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg,rgba(255,255,255,.045) 0 2px,transparent 2px 5px)' }} />
    </div>
    <Aneis cx={960} cy={540} raios={anel} cor={AM} sw={3} ops={anel.map((_, j) => (.75 - j * .1) * p(t, fimF - .4, fimF) * (1 - ponto))} />
    <div style={{ position: 'absolute', left: 960 - 18, top: 540 - 18, width: 36, height: 36, borderRadius: '50%', background: AM, transform: `scale(${ponto})` }} />
    {/* contador VHS: ◀◀ e mês/ano regredindo */}
    {t < fimF + .3 && <div style={{ position: 'absolute', left: 96, top: 72, display: 'flex', alignItems: 'center', gap: 22, opacity: .95 * (1 - enc), fontFamily: 'Geist', fontWeight: 700, fontSize: 46, letterSpacing: '.08em', color: OFF, textShadow: '2px 0 rgba(255,0,60,.6), -2px 0 rgba(0,200,255,.6)' }}>
      <svg width={70} height={40}><path d="M34 0 L0 20 L34 40Z M70 0 L36 20 L70 40Z" fill={AM} /></svg><span>REW</span><span style={{ color: AM }}>{V.dt}</span></div>}
  </Fundo>;
};

// ── ATO 2
// V14.3 · a data em amarelo sólido sobre o preto, sem foto atrás dos algarismos; depois a frase
export const S04: React.FC<{ d: number }> = ({ d }) => {
  const t = useT();
  const linha = p(t, 0, .5, E.impacto); const abre = p(t, .45, 1.2, E.precisao); const sai = p(t, d - .55, d, E.acelera);
  return <Fundo cor={PR}>
    <div style={{ position: 'absolute', inset: 0, transformOrigin: '960px 470px', transform: `scale(${mix(1, 1.04, p(t, .5, d, E.linear)) * (1 + sai * .25)})`, opacity: 1 - sai, filter: sai > 0 ? `blur(${sai * 10}px)` : undefined, clipPath: `inset(${(1 - abre) * 50}% 0 ${(1 - abre) * 50}% 0)` }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', ...EST(228, '-.05em'), lineHeight: 1, color: AM }}>{tx('S04', 0)}</div></div>
    {/* o ponto da rebobinagem vira a linha que abre a data */}
    <Faixa x={960 - mix(18, 880, linha)} y={470 - 3 - abre * 150} w={mix(36, 1760, linha)} h={6} cor={AM} style={{ opacity: 1 - p(t, 1.0, 1.4), borderRadius: 3 }} />
    <Faixa x={960 - 880} y={467 + abre * 150} w={1760 * linha} h={6} cor={AM} style={{ opacity: (abre > 0 ? 1 : 0) * (1 - p(t, 1.0, 1.4)) }} />
    <div style={{ opacity: 1 - sai }}><Letras texto={tx('S04', 1)} t={t} t0={1.4} cps={30} st={GE(60, 500)} x={0} y={700} w={1920} align="center" /></div>
  </Fundo>;
};

// V14.3 · primeiro ensaio (29.11.2025): alterna momentos espontâneos e o resultado oficial; termina na FOTO 01
// retratos verticais do ensaio: no mosaico o recorte parte do topo para não cortar a cabeça
const VERT_ENS = ['63', '64', '65', '66', '67', '68'];
type Pl = { a: number; b: number; tipo: 'cheia' | 'dip' | 'trip' | 'mosaico'; ids: string[]; foco?: [number, number]; flash?: boolean };
const ENSAIO: Pl[] = [
  { a: 0, b: 2.3, tipo: 'mosaico', ids: ['82', '63', '83', '64', '65', '84', '66', '42', '67', '85', '68', '69'] },
  { a: 2.2, b: 4.0, tipo: 'dip', ids: ['63', '64'] },
  { a: 3.9, b: 5.7, tipo: 'cheia', ids: ['42'], foco: [50, 40] },
  { a: 5.6, b: 7.5, tipo: 'trip', ids: ['65', '66', '67'] },
  { a: 7.4, b: 9.2, tipo: 'cheia', ids: ['43'], foco: [50, 45], flash: true },
  { a: 9.1, b: 99, tipo: 'cheia', ids: ['01'], foco: [50, 50], flash: true },
];
export const S05: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const folha = p(t, d - .75, d, E.precisao);
  const [hx, hy] = [Math.sin(t * 1.7) * 6 + Math.sin(t * 4.1) * 2, Math.cos(t * 1.3) * 5]; // câmera na mão, discreta, só nos espontâneos
  const plano = (P: Pl, j: number) => { if (t < P.a || t > P.b + .5) return null; const k = p(t, P.a, P.a + .45, E.precisao); const u = p(t, P.a, Math.min(P.b + .5, d), E.linear);
    const oficial = P.flash; const mao = oficial ? [0, 0] : [hx, hy];
    if (P.tipo === 'cheia') return <div key={j} style={{ position: 'absolute', inset: 0, opacity: oficial ? 1 : k, clipPath: oficial ? undefined : j % 2 ? `inset(0 0 0 ${(1 - k) * 100}%)` : undefined, transform: `translate(${mao[0]}px,${mao[1]}px)` }}>
      <Foto id={P.ids[0]} x={-20} y={-20} w={1960} h={1120} foco={P.foco} s={oficial ? mix(1.08, 1.02, p(t, P.a, P.b, E.contempla)) : mix(1.04, 1.12, u)} py={oficial ? -16 * u : 0} prop="ENSAIO · 29.11.2025" /></div>;
    if (P.tipo === 'mosaico') { const ord = [5, 2, 9, 0, 7, 11, 3, 6, 1, 10, 4, 8]; const W = 480, H = 360;
      return <div key={j} style={{ position: 'absolute', inset: 0, transformOrigin: '960px 540px', transform: `scale(${mix(1.0, 1.06, u)})` }}>{P.ids.map((id, m) => { const c = m % 4, l = Math.floor(m / 4);
        const km = p(t, P.a + ord[m] * .07, P.a + ord[m] * .07 + .45, E.precisao);
        return <div key={id} style={{ position: 'absolute', left: c * W + 4, top: l * H + 4, width: W - 8, height: H - 8, overflow: 'hidden', opacity: clamp(km * 2), transform: `scale(${mix(.85, 1, km)})` }}>
          <Foto id={id} x={0} y={0} w={W - 8} h={H - 8} foco={VERT_ENS.includes(id) ? [50, 4] : [50, 28]} s={mix(1.15, 1.04, km)} prop="ENSAIO · MOSAICO" /></div>; })}</div>; }
    const n = P.ids.length; const w = 1920 / n;
    return <div key={j} style={{ position: 'absolute', inset: 0 }}>{P.ids.map((id, m) => { const km = p(t, P.a + m * .18, P.a + m * .18 + .5, E.precisao);
      return <div key={id} style={{ position: 'absolute', left: m * w, top: 0, width: w - (m < n - 1 ? 8 : 0), height: 1080, overflow: 'hidden', clipPath: `inset(${m % 2 ? 0 : (1 - km) * 100}% 0 ${m % 2 ? (1 - km) * 100 : 0}% 0)` }}>
        <Foto id={id} x={0} y={0} w={w} h={1080} foco={[50, 30]} s={mix(1.12, 1.03, p(t, P.a, P.b, E.contempla))} py={(m % 2 ? 1 : -1) * 18 * u} prop="RETRATO DO ENSAIO" /></div>; })}</div>; };
  const flash = Math.max(...ENSAIO.filter((P) => P.flash).map((P) => 1 - p(t, P.a, P.a + .35)) .map((v, j) => (t >= ENSAIO.filter((P) => P.flash)[j].a ? v : 0)));
  return <Fundo cor={PR}>
    {ENSAIO.map(plano)}
    <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: flash * .85 }} />
    <Faixa x={0} y={620} w={1920} h={460} cor="linear-gradient(transparent,rgba(10,10,11,.72) 60%)" />
    <div style={{ opacity: 1 - p(t, 3.6, 4.0) }}><Linhas linhas={[up(tx('S05', 0))]} t={t} t0={.55} st={EST(118)} x={120} y={860} /></div>
    <div style={{ opacity: p(t, 3.9, 4.0) * (1 - p(t, 7.0, 7.4)) }}><Linhas linhas={[up(tx('S05', 0))]} t={t} t0={-9} st={EST(118)} cor={CZ} x={120} y={740} />
      <Linhas linhas={[up(tx('S05', 1))]} t={t} t0={4.1} st={EST(118)} x={120} y={860} /></div>
    <Palavras texto={tx('S05', 2)} t={t} t0={9.7} passo={.1} dur={.6} st={GE(66, 600)} x={120} y={900} w={1680} cores={{ 5: AM }} />
    <Vinheta op={.25} />
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: PAPEL, transform: `translateX(${(1 - folha) * 2000}px) rotate(${(1 - folha) * 6}deg)`, transformOrigin: '0 100%', boxShadow: '-30px 0 60px rgba(0,0,0,.4)' }} />
  </Fundo>;
};

// V14.3 · primeiro treino: anotação à mão ("primeiro treino") e seta desenhada apontando a foto, sem cobrir rostos
export const S06: React.FC<{ d: number }> = () => {
  const t = useT(); const P = pouso(t, .15, { dx: -1100, dy: -220, r0: -14, dur: .8 }); const linha = p(t, 4.85, 5.5, E.precisao);
  const seta = p(t, 2.3, 2.9, E.precisao); const ponta = p(t, 2.8, 3.0, E.impacto);
  return <Fundo cor={PAPEL}><Cam s={mix(1, 1.035, p(t, 0, 5.5, E.contempla))}>
    {P.vis && <div style={{ transform: `translate(${P.x}px,${P.y}px) rotate(${P.r}deg)` }}><Foto id="02" x={90} y={190} w={1020} h={680} rot={-2.5} moldura alt={P.alt} fita={P.fita} blur={P.blur} s={1.04} /></div>}
    <Spray k="PRIMEIRO" x={150} y={36} t={t} t0={1.15} dur={1.0} />
    <Svg><Traco d="M600 92 C 690 96, 742 128, 760 196" k={seta} cor={PR} sw={6} cap="round" />
      <Traco d="M728 166 L760 202 L778 156" k={ponta} cor={PR} sw={6} cap="round" /></Svg>
    <Palavras texto={tx('S06', 0)} t={t} t0={.8} passo={.07} st={GE(54, 500)} cor={PR} x={1220} y={200} w={620} />
    <Linhas linhas={divide(tx('S06', 1), 'Só sabia', 'que queria', 'jogar.').slice(0, 2).map(up)} t={t} t0={2.1} st={EST(76)} cor={PR} x={1220} y={560} />
    <Spray k="JOGAR" x={1230} y={740} t={t} t0={2.55} dur={1.5} />
  </Cam>
    {/* a linha da quadra atravessa a página: vira a máscara da foto 03 */}
    <Faixa x={0} y={1010} w={1920 * linha} h={6} cor={PR} />
  </Fundo>;
};

export const S07: React.FC<{ d: number }> = () => {
  const t = useT(); const k = p(t, 0, .85, E.precisao); const sobe = p(t, 3.95, 4.6, E.precisao); const seta = p(t, 2.45, 2.95, E.precisao); const ponta = p(t, 2.9, 3.05, E.impacto);
  const linhas = ['M60 1080 L360 560 L780 560 L1080 1080', 'M290 680 L850 680', 'M200 840 L940 840', 'M570 560 L570 1080'];
  return <Fundo cor={PAPEL}>
    <div style={{ position: 'absolute', inset: 0, clipPath: `inset(${1010 * (1 - k)}px 0 ${70 * (1 - k)}px 0)`, background: PR }}>
      <Foto id="03" x={1140} y={0} w={780} h={1080} foco={[50, 40]} s={mix(1.0, 1.06, p(t, 0, 5, E.contempla))} blur={4 * (1 - p(t, .3, 1.3, E.suave))} prop="1º AMISTOSO · DEZ 2025 · VERTICAL" />
      <Faixa x={1132} y={0} w={8} h={1080} cor={AM} />
      <Cam s={mix(1, 1.08, p(t, 0, 5, E.contempla))} ox={570} oy={1080}><Svg>{linhas.map((dd, i) => <Traco key={i} d={dd} k={p(t, .8 + i * .3, 1.6 + i * .3, E.precisao)} cor={OFF} sw={6} op={.85} />)}</Svg></Cam>
      <Palavras texto={divide(tx('S07', 0), 'E, aos poucos, aquela quadra começou a virar', 'um lugar nosso.')[0]} t={t} t0={1.0} passo={.06} st={GE(54, 500)} x={110} y={110} w={940} />
      <Linhas linhas={[up(divide(tx('S07', 0), 'E, aos poucos, aquela quadra começou a virar', 'um lugar nosso.')[1])]} t={t} t0={2.1} st={EST(80)} cor={AM} x={106} y={300} />
      {/* V14.3b · anotação à mão, como na foto do primeiro treino: "primeiro amistoso" e a seta entrando na foto */}
      <Spray k="PRIMEIRO2" x={330} y={440} t={t} t0={1.5} dur={1.0} />
      <Svg><Traco d="M1000 560 C 1080 560, 1140 600, 1185 700" k={seta} cor={OFF} sw={6} cap="round" />
        <Traco d="M1150 680 L1188 706 L1200 658" k={ponta} cor={OFF} sw={6} cap="round" /></Svg>
    </div>
    <Faixa x={0} y={1010} w={1920} h={6} cor={OFF} style={{ opacity: 1 - k }} />
    {/* a linha de fundo sobe e vira o campo amarelo do Ato 3 */}
    <Faixa x={0} y={1080 - 1080 * sobe} w={1920} h={1080} cor={AM} />
  </Fundo>;
};

// ATO 7 — O primeiro troféu (emoção) · ATO 8 — 2027 (trailer) · ATO 9 — Para todas nós (crescendo)
import React from 'react';
import { Img, staticFile } from 'remotion';
import { AM, PR, OFF, CZ, GR, PAPEL, EST, ROT, GE, sprayTam, Fundo, Cam, Foto, Linhas, Palavras, Letras, Spray, Aneis, eco, Traco, Svg, Faixa, Vinheta, p, E, mix, clamp, mola, tremor, tx, up, useT, divide } from '../lib/base';

// luz rasante: só uma faixa de luz deixa ver o detalhe; o resto fica no escuro
const Luz: React.FC<{ x: number; larg?: number; ang?: number; base?: number }> = ({ x, larg = 26, ang = 105, base = .9 }) =>
  <div style={{ position: 'absolute', inset: 0, background: `rgba(10,10,11,${base})`, WebkitMaskImage: `linear-gradient(${ang}deg, #000 ${x - larg}%, transparent ${x}%, #000 ${x + larg}%)`, maskImage: `linear-gradient(${ang}deg, #000 ${x - larg}%, transparent ${x}%, #000 ${x + larg}%)` }} />;

// ── ATO 7 (V14.3)
// troféu: a foto horizontal real (37) em tela cheia, sem fundo desfocado nem repetição. Uma única câmera contínua atravessa
// as quatro cenas: começa no troféu e abre devagar até o grupo (o enquadramento deixa de fora quem não precisa aparecer).
// V14.3b · foto nova (Foto mais atuall.jpeg, 4160 px): a câmera termina mostrando todo mundo (s = 1)
const TROF = { s0: 2.1, f0: [45.2, 34] as [number, number], s1: 1.0, f1: [50, 50] as [number, number] };
const Trofeu: React.FC<{ k: number }> = ({ k }) => { const e = E.suave(clamp(k));
  return <Foto id="37" x={0} y={0} w={1920} h={1080} s={mix(TROF.s0, TROF.s1, e)} foco={[mix(TROF.f0[0], TROF.f1[0], e), mix(TROF.f0[1], TROF.f1[1], e)]} prop="ATLETAS COM O TROFÉU · 16:9 · TELA CHEIA" />; };
const Lado: React.FC<{ op?: number }> = ({ op = 1 }) => <Faixa x={0} y={0} w={1920} h={1080} cor="linear-gradient(90deg,rgba(10,10,11,.72),rgba(10,10,11,.35) 38%,transparent 55%)" style={{ opacity: op }} />;
export const S33: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const ent = p(t, 0, 1.1, E.suave);
  return <Fundo cor={PR}><div style={{ opacity: ent }}><Trofeu k={mix(0, .2, t / d)} /></div><Lado op={ent} />
    <Palavras texto={tx('S33', 0)} t={t} t0={.5} passo={.07} st={GE(58, 500)} x={110} y={420} w={640} />
    <Palavras texto={tx('S33', 1)} t={t} t0={1.9} passo={.06} st={GE(58, 600)} x={110} y={560} w={640} />
  </Fundo>;
};
export const S34: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const troca = p(t, 0, .35);
  return <Fundo cor={PR}><Trofeu k={mix(.2, .45, t / d)} /><Lado />
    <div style={{ opacity: troca }}><Palavras texto={tx('S34', 0)} t={t} t0={.35} passo={.07} st={GE(58, 500)} x={110} y={420} w={640} />
      <Palavras texto={tx('S34', 1)} t={t} t0={2.4} passo={.08} st={GE(58, 700)} cor={AM} x={110} y={560} w={640} /></div>
  </Fundo>;
};
export const S35: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const ec = eco(t, .9, 3, .7, 300, 2.8); const lado = 1 - p(t, d - .6, d);
  // com a foto quase inteira, o título vai para a faixa do teto (acima dos rostos)
  return <Fundo cor={PR}><Trofeu k={mix(.45, .8, t / d)} />
    <Faixa x={0} y={0} w={1920} h={300} cor="linear-gradient(rgba(10,10,11,.8),rgba(10,10,11,.45) 55%,transparent)" style={{ opacity: lado }} />
    <Aneis cx={960} cy={110} raios={ec.raios.map((r) => r + 200 * (r > 0 ? 1 : 0))} ops={ec.ops.map((o) => o * .25)} cor={AM} sw={3} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 52, opacity: lado }}><Linhas linhas={[up(tx('S35', 0))]} t={t} t0={.8} dur={.7} st={{ ...EST(86), width: 1920, textAlign: 'center' }} x={0} y={0} /></div>
  </Fundo>;
};
export const S36: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const sai = p(t, d - .6, d); const txt = p(t, 3.6, 4.0) ;
  return <Fundo cor={PR}><div style={{ opacity: 1 - sai }}>
    <Trofeu k={mix(.8, 1, t / d)} />
    <Faixa x={0} y={800} w={1920} h={280} cor="linear-gradient(transparent,rgba(10,10,11,.75) 60%)" />
    {/* espaço para contemplar: a frase só entra depois de alguns segundos */}
    <div style={{ opacity: txt > 0 ? 1 : 0 }}><Palavras texto={tx('S36', 0)} t={t} t0={3.6} passo={.08} st={GE(58, 500)} x={0} y={960} w={1920} align="center" /></div></div>
  </Fundo>;
};

// V14.3 · patrocinadores: as três marcas oficiais em cartões iguais, mesmo tamanho e mesmo tempo de tela (arquivos sem alteração)
const MARCAS = ['marca/patrocinio-acai.png', 'marca/patrocinio-studio.png', 'marca/patrocinio-mestre.png'];
export const S36P: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const ec = eco(t, .2, 6, 1.1, 260, 4.5); const sai = p(t, d - .5, d);
  return <Fundo cor={PR}><div style={{ opacity: 1 - sai }}>
    <Aneis cx={960} cy={500} raios={ec.raios.map((r) => r + 260 * (r > 0 ? 1 : 0))} ops={ec.ops.map((o) => o * .22)} cor={AM} sw={2} />
    <div style={{ opacity: 1 - p(t, 3.0, 3.4) }}><Palavras texto={tx('S36P', 0)} t={t} t0={.2} passo={.06} st={GE(56, 500)} x={0} y={140} w={1920} align="center" /></div>
    <div style={{ opacity: p(t, 3.4, 3.6) }}><Palavras texto={tx('S36P', 1)} t={t} t0={3.45} passo={.06} st={GE(52, 500)} x={160} y={120} w={1600} align="center" /></div>
    {MARCAS.map((m, i) => { const x = 165 + i * 545; const k = mola(t, 1.0 + i * .14, { k: 140, c: 18 });
      return <div key={m} style={{ position: 'absolute', left: x, top: 340, width: 500, height: 340, background: '#FFFFFF', borderRadius: 18, boxShadow: '0 30px 70px rgba(0,0,0,.45)', transform: `translateY(${(1 - k) * 140}px) scale(${mix(1, 1.02, p(t, 1, d, E.contempla))})`, opacity: clamp(k * 2), display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 44, boxSizing: 'border-box' }}>
        <Img src={staticFile(m)} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} /></div>; })}
    <div style={{ position: 'absolute', left: 0, right: 0, top: 812 }}><Linhas linhas={[up(tx('S36P', 2))]} t={t} t0={5.6} st={{ ...EST(84), width: 1920, textAlign: 'center' }} cor={AM} x={0} y={0} /></div>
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
    {/* V14.3: grafite branco com traço mais encorpado, sobreposto aos algarismos; sem contorno, sombra ou faixa */}
    <Spray k="QUERMAIS" x={(1920 - w) / 2} y={440} t={t} t0={1.15} dur={1.9} />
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

// V14.3 · manto 2027: a foto horizontal em tela cheia; o texto fica na parte de baixo, longe dos escudos
export const S39: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const abre = p(t, 2.1, 2.9, E.precisao); const luz = p(t, 3.0, 4.6, E.suave);
  return <Fundo cor={PR}>
    <div style={{ opacity: 1 - p(t, 2.0, 2.4) }}><Palavras texto={tx('S39', 0)} t={t} t0={.1} st={GE(58, 400)} cor={CZ} x={0} y={380} w={1920} align="center" />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 470 }}><Linhas linhas={[up(tx('S39', 1))]} t={t} t0={.9} st={{ ...EST(100), width: 1920, textAlign: 'center' }} x={0} y={0} /></div></div>
    <div style={{ position: 'absolute', inset: 0, clipPath: `inset(${(1 - abre) * 50}% 0 ${(1 - abre) * 50}% 0)` }}>
      <Foto id="38" x={0} y={0} w={1920} h={1080} s={mix(1.08, 1.0, p(t, 2.1, d, E.contempla))} prop="UNIFORME 2027 · 16:9 · TELA CHEIA" />
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(110deg, transparent ${mix(-20, 120, luz)}%, rgba(255,255,255,.14) ${mix(-10, 130, luz)}%, transparent ${mix(0, 140, luz)}%)` }} />
      <Faixa x={0} y={820} w={1920} h={260} cor="linear-gradient(transparent,rgba(10,10,11,.8) 55%)" />
      <div style={{ opacity: 1 - p(t, 4.7, 5.0) }}><Linhas linhas={[up(tx('S39', 2))]} t={t} t0={2.9} st={EST(90)} cor={AM} x={120} y={930} /></div>
      <Palavras texto={tx('S39', 3)} t={t} t0={5.0} passo={.06} st={GE(58, 600)} x={120} y={955} /></div>
  </Fundo>;
};

export const S40: React.FC<{ d: number }> = () => {
  const t = useT(); const sai = p(t, .3, 2.0, E.contempla); const ec = eco(t, 1.9, 4, .6, 520, 3.2); const w = sprayTam('SOCIAL').w, h = sprayTam('SOCIAL').h;
  const L = ['M-200 800 L2200 740', 'M-200 930 L2200 890', 'M360 1200 L760 -100', 'M1560 1200 L1160 -100'];
  return <Fundo cor={PR}>
    <Aneis cx={960} cy={540} raios={ec.raios.map((r) => r + 260 * (r > 0 ? 1 : 0))} ops={ec.ops.map((o) => o * .4)} cor={AM} sw={3} />
    <div style={{ opacity: 1 - p(t, 1.5, 1.9) }}><Palavras texto={tx('S40', 0)} t={t} t0={.2} passo={.05} st={GE(60, 500)} x={260} y={460} w={1400} align="center" /></div>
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
      {[{ id: '32', x: 80, y: 90, w: 860, h: 484, r: -2 }, { id: '34', x: 980, y: 70, w: 860, h: 484, r: 1.5 }, { id: '35', x: 140, y: 500, w: 760, h: 428, r: 2 }, { id: '28', x: 1020, y: 480, w: 760, h: 428, r: -1.5 }].map((c, i) =>
        <div key={c.id} style={{ transform: `translateY(${(1 - mola(loc, i * .15, { k: 150, c: 18 })) * 900}px)` }}><Foto id={c.id} x={c.x} y={c.y} w={c.w} h={c.h} rot={c.r} moldura s={1.02} /></div>)}</div>}
    <Faixa x={0} y={780} w={1920} h={300} cor="linear-gradient(transparent,rgba(10,10,11,.85) 55%)" />
    {texto}
  </Fundo>;
};

// V14.3 · comparação 01 → 39: a primeira foto ocupa a tela; depois as duas lado a lado, do mesmo tamanho, e a frase centralizada
export const S43: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const lado = p(t, 2.6, 3.5, E.precisao); const ch = p(t, 3.2, 4.0, E.precisao);
  const A = { x: mix(0, 60, lado), y: mix(0, 230, lado), w: mix(1920, 880, lado), h: mix(1080, 495, lado) };
  return <Fundo cor={PR}>
    <div style={{ position: 'absolute', left: A.x, top: A.y, width: A.w, height: A.h, overflow: 'hidden' }}><Foto id="01" x={0} y={0} w={A.w} h={A.h} s={mix(1.06, 1.02, p(t, 0, d, E.contempla))} /></div>
    <div style={{ position: 'absolute', left: 980, top: 230, width: 880, height: 495, overflow: 'hidden', clipPath: `inset(0 ${(1 - ch) * 100}% 0 0)` }}>
      <Foto id="39" x={0} y={0} w={880} h={495} s={1.0} /></div>
    <Faixa x={960 - 3} y={230} w={6} h={495 * ch} cor={AM} />
    <div style={{ opacity: 1 - lado }}><Faixa x={0} y={760} w={1920} h={320} cor="linear-gradient(transparent,rgba(10,10,11,.75) 60%)" />
      <Palavras texto={tx('S43', 0)} t={t} t0={.4} passo={.08} st={GE(66, 600)} x={0} y={930} w={1920} align="center" /></div>
    <Palavras texto={tx('S43', 1)} t={t} t0={4.0} passo={.14} st={EST(78)} cor={OFF} x={0} y={830} w={1920} align="center" cores={{ 5: AM, 6: AM }} />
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
  const t = useT(); const { w, h } = sprayTam('VAMOS'); const some = p(t, 3.3, 3.8); const esc = p(t, 3.9, 4.7, E.suave); const ec = eco(t, 4.2, 5, 1.2, 80, 4.2);
  return <Fundo cor={PR}>
    <div style={{ opacity: 1 - some, filter: `blur(${some * 10}px)` }}><Spray k="VAMOS" x={(1920 - w) / 2} y={540 - h / 2} t={t} t0={.35} dur={1.35} /></div>
    <Aneis cx={960} cy={540} raios={ec.raios.map((r) => r + 210 * (r > 0 ? 1 : 0))} ops={ec.ops.map((o) => o * .35)} cor={AM} sw={2} />
    <Img src={staticFile('marca/escudo-echo-400.png')} style={{ position: 'absolute', left: 960 - 200, top: 540 - 200, width: 400, height: 400, objectFit: 'contain', opacity: esc, transform: `scale(${mix(.94, 1, esc)})` }} />
  </Fundo>;
};

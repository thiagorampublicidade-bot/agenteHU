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

// V14.2 · abertura: quadra vazia (FOTO 40) em zoom lento e contínuo até o centro; as duas frases em momentos separados, sem corte
export const S01: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const z = p(t, 0, d, (x) => x); const ent = p(t, 0, 1.6, E.suave);
  const um = p(t, 1.6, 2.2) * (1 - p(t, 4.9, 5.5)); const dois = t > 5.6;
  return <Fundo cor={PR}>
    <div style={{ position: 'absolute', inset: 0, opacity: ent, filter: 'contrast(1.04) saturate(.94)' }}>
      <Foto id="40" x={0} y={0} w={1920} h={1080} s={mix(1.0, 1.34, z)} foco={[50, 56]} prop="16:9 · TELA CHEIA · ZOOM LENTO ATÉ O CENTRO DA QUADRA" /></div>
    <Faixa x={0} y={700} w={1920} h={380} cor="linear-gradient(transparent,rgba(10,10,11,.62) 60%)" />
    <Vinheta op={.28} />
    <div style={{ opacity: um, filter: `blur(${p(t, 4.9, 5.5) * 6}px)` }}><Letras texto={tx('S01', 0)} t={t} t0={1.7} cps={22} st={GE(64, 400)} x={0} y={880} w={1920} align="center" /></div>
    {dois && <Palavras texto={tx('S01', 1)} t={t} t0={5.8} passo={.11} dur={.7} st={GE(64, 500)} x={0} y={880} w={1920} align="center" />}
  </Fundo>;
};

// V14.2 · rebobinagem: fotos reais de 2026 de trás para frente (datas conhecidas: rede 25.11, bolas 29.05, Páscoa 04.04, Dia da Mulher 07.03).
// Começa rápida e desacelera até o ponto que vira 29.11.2025. Nenhuma data é mostrada além da real (na cena seguinte).
const VOLTA = [{ id: '36', d: .34 }, { id: '25', d: .38 }, { id: '35', d: .46 }, { id: '24', d: .58 }, { id: '44', d: .8 }, { id: '29', d: 1.25 }];
export const S03: React.FC<{ d: number }> = () => {
  const t = useT(); let acc = .15; const ini = VOLTA.map((v) => { const a = acc; acc += v.d; return a; }); const fimF = acc;
  let i = 0; ini.forEach((a, j) => { if (t >= a) i = j; }); const loc = t - ini[i]; const vel = 1 - i / (VOLTA.length - 1);
  const enc = p(t, fimF - .05, fimF + 1.0, E.acelera); const ponto = p(t, fimF + .7, fimF + 1.1, E.impacto);
  const anel = Array.from({ length: 6 }, (_, j) => Math.max(0, (1 - enc) * (260 + j * 170) - 40));
  const wipe = p(loc, 0, Math.min(.22, VOLTA[i].d * .6), E.impacto);
  const ant = i > 0 ? VOLTA[i - 1].id : null;
  const quadro = (id: string, k: number, s0: number) => <Rasgo k={k} seed={Math.floor(t * 14)}><Foto id={id} x={0} y={0} w={1920} h={1080} s={s0} escurecer={.18} blur={k * 2} /></Rasgo>;
  return <Fundo cor={PR}>
    <div style={{ position: 'absolute', inset: 0, transformOrigin: '960px 540px', transform: `scale(${mix(1, .02, enc)}) rotate(${-enc * 20}deg)`, opacity: 1 - p(t, fimF + .6, fimF + .85) }}>
      {ant && quadro(ant, .3 + .6 * vel, 1.06)}
      {/* o quadro novo entra por máscara diagonal, da direita para a esquerda (sentido de rebobinagem) */}
      <div style={{ position: 'absolute', inset: 0, clipPath: `polygon(${mix(110, -10, wipe)}% 0, 110% 0, 110% 100%, ${mix(120, 0, wipe)}% 100%)` }}>{quadro(VOLTA[i].id, .15 + .7 * vel * (1 - p(loc, 0, VOLTA[i].d)), mix(1.12, 1.04, p(loc, 0, VOLTA[i].d, E.freia)))}</div>
      <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 2px,transparent 2px 6px)' }} />
    </div>
    <Aneis cx={960} cy={540} raios={anel} cor={AM} sw={3} ops={anel.map((_, j) => (.75 - j * .1) * p(t, fimF - .4, fimF) * (1 - ponto))} />
    <div style={{ position: 'absolute', left: 960 - 18, top: 540 - 18, width: 36, height: 36, borderRadius: '50%', background: AM, transform: `scale(${ponto})` }} />
    {t < fimF + .3 && <Svg style={{ opacity: .9 * (1 - enc) }}><path d="M1792 96 L1762 116 L1792 136Z M1828 96 L1798 116 L1828 136Z" fill={AM} /></Svg>}
  </Fundo>;
};

// ── ATO 2
// data como janela para a foto 01 (fundo recortado pelo texto, contra-escalado para ficar fixo na tela)
const FOTO_01 = (FOTOS as any)['01'];
export const S04: React.FC<{ d: number }> = () => {
  const t = useT();
  const linha = p(t, 0, .5, E.impacto); const abre = p(t, .45, 1.25, E.precisao);
  const S = mix(1, 16, p(t, 2.7, 4.3, E.acelera)); const cheia = p(t, 3.0, 3.7);
  const ox = 960, oy = 540;
  const fundo = FOTO_01.arquivo ? { backgroundImage: `url(${staticFile(FOTO_01.arquivo)})`, backgroundSize: `${2150 / S}px auto`, backgroundPosition: `${ox - 1075 / S}px ${oy - 605 / S}px`, backgroundRepeat: 'no-repeat' }
    : { backgroundImage: `repeating-linear-gradient(45deg,#4A4A50 0 ${8 / S}px,#2C2C31 ${8 / S}px ${26 / S}px)` };
  return <Fundo cor={PR}>
    <div style={{ opacity: cheia }}><Foto id="01" x={0} y={0} w={1920} h={1080} s={1.12} /></div>
    <div style={{ position: 'absolute', inset: 0, transformOrigin: `${ox}px ${oy}px`, transform: `scale(${S})`, opacity: 1 - p(t, 3.5, 3.9), clipPath: `inset(${(1 - abre) * 50}% 0 ${(1 - abre) * 50}% 0)` }}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ ...EST(268, '-.05em'), lineHeight: 1, ...fundo, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', position: 'relative', top: -20 }}>{tx('S04', 0)}</div></div></div>
    {/* o ponto da rebobinagem vira a linha que abre a data */}
    <Faixa x={960 - mix(18, 880, linha)} y={540 - 3 - abre * 140} w={mix(36, 1760, linha)} h={6} cor={AM} style={{ opacity: 1 - p(t, 1.0, 1.4), borderRadius: 3 }} />
    <Faixa x={960 - 880} y={537 + abre * 140} w={1760 * linha} h={6} cor={AM} style={{ opacity: (abre > 0 ? 1 : 0) * (1 - p(t, 1.0, 1.4)) }} />
    {!FOTO_01.arquivo && <div style={{ position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: 'Geist', fontWeight: 700, fontSize: 24, letterSpacing: '.12em', color: '#8A8A92', opacity: abre * (1 - p(t, 2.7, 3.0)) }}>FOTO 01 · PRIMEIRO ENSAIO OFICIAL DO ECHO · VISTA ATRAVÉS DOS ALGARISMOS · PROPORÇÃO 16:9</div>}
    <div style={{ opacity: 1 - p(t, 2.6, 2.9) }}><Letras texto={tx('S04', 1)} t={t} t0={1.35} cps={30} st={GE(58, 400)} x={0} y={715} w={1920} align="center" /></div>
  </Fundo>;
};

// V14.2 · bastidores do primeiro ensaio (41–43) em sequência documental, depois a FOTO 01 (marco da origem)
const BAST = [{ id: '41', a: 0, b: 1.55, s: [1.1, 1.03], px: [-30, 20] }, { id: '42', a: 1.4, b: 2.95, s: [1.04, 1.1], px: [25, -25] }, { id: '43', a: 2.8, b: 4.35, s: [1.12, 1.05], px: [0, 0] }];
export const S05: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const umaF = p(t, 4.2, 4.75, E.suave); const folha = p(t, 7.25, 8, E.precisao);
  const [hx, hy] = [Math.sin(t * 1.7) * 6 + Math.sin(t * 4.1) * 2, Math.cos(t * 1.3) * 5]; // câmera na mão, discreta
  return <Fundo cor={PR}>
    {BAST.map((B, i) => { const ent = p(t, B.a, B.a + .3, E.impacto); if (t < B.a || t > B.b + .4) return null;
      return <div key={B.id} style={{ position: 'absolute', inset: 0, clipPath: i === 1 ? `inset(0 0 0 ${(1 - ent) * 100}%)` : i === 2 ? `inset(${(1 - ent) * 100}% 0 0 0)` : undefined, opacity: i === 0 ? ent : 1, transform: `translate(${hx}px,${hy}px)` }}>
        <Foto id={B.id} x={-20} y={-20} w={1960} h={1120} s={mix(B.s[0], B.s[1], p(t, B.a, B.b))} px={mix(B.px[0], B.px[1], p(t, B.a, B.b))} prop="BASTIDORES · 29.11.2025 · 16:9" /></div>; })}
    <div style={{ position: 'absolute', inset: 0, opacity: umaF }}><Foto id="01" x={0} y={0} w={1920} h={1080} s={mix(1.1, 1.03, p(t, 4.2, d, E.contempla))} py={-20 * p(t, 4.2, d, E.contempla)} /></div>
    <Faixa x={0} y={600} w={1920} h={480} cor="linear-gradient(transparent,rgba(10,10,11,.84) 55%)" />
    <div style={{ opacity: 1 - p(t, 4.0, 4.4) }}>
      <Linhas linhas={[up(tx('S05', 0))]} t={t} t0={.5} st={EST(110)} x={120} y={760} />
      <Linhas linhas={[up(tx('S05', 1))]} t={t} t0={2.95} st={EST(110)} x={120} y={880} /></div>
    <Palavras texto={tx('S05', 2)} t={t} t0={4.7} passo={.1} dur={.6} st={GE(64, 500)} x={120} y={900} w={1680} cores={{ 5: AM }} />
    <Vinheta op={.35} />
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: PAPEL, transform: `translateX(${(1 - folha) * 2000}px) rotate(${(1 - folha) * 6}deg)`, transformOrigin: '0 100%', boxShadow: '-30px 0 60px rgba(0,0,0,.4)' }} />
  </Fundo>;
};

export const S06: React.FC<{ d: number }> = () => {
  const t = useT(); const P = pouso(t, .15, { dx: -1100, dy: -220, r0: -14, dur: .8 }); const linha = p(t, 4.85, 5.5, E.precisao);
  return <Fundo cor={PAPEL}><Cam s={mix(1, 1.035, p(t, 0, 5.5, E.contempla))}>
    {P.vis && <div style={{ transform: `translate(${P.x}px,${P.y}px) rotate(${P.r}deg)` }}><Foto id="02" x={90} y={170} w={1020} h={680} rot={-2.5} moldura alt={P.alt} fita={P.fita} blur={P.blur} s={1.04} /></div>}
    <Palavras texto={tx('S06', 0)} t={t} t0={.8} passo={.07} st={GE(54, 500)} cor={PR} x={1220} y={200} w={620} />
    <Linhas linhas={divide(tx('S06', 1), 'Só sabia', 'que queria', 'jogar.').slice(0, 2).map(up)} t={t} t0={2.1} st={EST(76)} cor={PR} x={1220} y={560} />
    <Spray k="JOGAR" x={1230} y={740} t={t} t0={2.55} dur={1.5} />
  </Cam>
    {/* a linha da quadra atravessa a página: vira a máscara da foto 03 */}
    <Faixa x={0} y={1010} w={1920 * linha} h={6} cor={PR} />
  </Fundo>;
};

export const S07: React.FC<{ d: number }> = () => {
  const t = useT(); const k = p(t, 0, .85, E.precisao); const sobe = p(t, 3.95, 4.6, E.precisao);
  const linhas = ['M260 1080 L720 640 L1200 640 L1660 1080', 'M560 760 L1360 760', 'M418 900 L1502 900', 'M720 640 L650 700'];
  return <Fundo cor={PAPEL}>
    <div style={{ position: 'absolute', inset: 0, clipPath: `inset(${1010 * (1 - k)}px 0 ${70 * (1 - k)}px 0)`, background: PR }}>
      <Foto id="03" x={0} y={0} w={1920} h={1080} s={mix(1.0, 1.065, p(t, 0, 5, E.contempla))} blur={4 * (1 - p(t, .3, 1.3, E.suave))} />
      <Cam s={mix(1, 1.11, p(t, 0, 5, E.contempla))} oy={1080}><Svg>{linhas.map((dd, i) => <Traco key={i} d={dd} k={p(t, .8 + i * .3, 1.6 + i * .3, E.precisao)} cor={OFF} sw={6} op={.85} />)}</Svg></Cam>
      <Faixa x={0} y={0} w={1920} h={360} cor="linear-gradient(rgba(10,10,11,.85),transparent)" />
      <Palavras texto={divide(tx('S07', 0), 'E, aos poucos, aquela quadra começou a virar', 'um lugar nosso.')[0]} t={t} t0={1.0} passo={.06} st={GE(52, 500)} x={120} y={86} />
      <Linhas linhas={[up(divide(tx('S07', 0), 'E, aos poucos, aquela quadra começou a virar', 'um lugar nosso.')[1])]} t={t} t0={2.1} st={EST(108)} cor={AM} x={116} y={160} />
    </div>
    <Faixa x={0} y={1010} w={1920} h={6} cor={OFF} style={{ opacity: 1 - k }} />
    {/* a linha de fundo sobe e vira o campo amarelo do Ato 3 */}
    <Faixa x={0} y={1080 - 1080 * sobe} w={1920} h={1080} cor={AM} />
  </Fundo>;
};

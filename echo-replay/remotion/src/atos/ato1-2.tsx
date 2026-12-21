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
const dataBR = (d: Date) => `${String(d.getUTCDate()).padStart(2, '0')}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${d.getUTCFullYear()}`;
const faixaProp = (w: number, h: number, orig: string) => `JANELA ${razao(w, h)} · ORIGINAL ${orig}`;

export const S01: React.FC<{ d: number }> = () => {
  const t = useT(); const weave = Math.sin(t * 31) * 1.1;
  // memórias recuperadas: faixas de fotos (fragmentos) alternam com quadros em tela cheia
  const faixa = (id: string, y: number, w: number, h: number, x: number, t0: number, vel: number, orig: string, dir = 1) => {
    const k = p(t, t0, t0 + .7, E.freia); const xx = x + dir * (1 - k) * 1300;
    return <Foto id={id} x={xx} y={y} w={w} h={h} s={1.25} px={mix(-60, 60, t / 5) * vel} prop={faixaProp(w, h, orig)} />;
  };
  const cheia = (id: string, a: number, b: number, s0: number, s1: number) => t >= a && t < b && <Foto id={id} x={0} y={0} w={1920} h={1080} s={mix(s0, s1, p(t, a, b, E.contempla))} escurecer={.12} />;
  return <Fundo cor={PR}><Cam y={weave}>
    {t < 1.5 && <>{faixa('29', 150, 1180, 230, 0, 0, 1, '3:2')}{faixa('30', 430, 1160, 220, 760, .2, -1.4, '4:5', -1)}{faixa('33', 690, 1080, 210, 140, .4, .8, '16:9')}</>}
    {cheia('29', 1.5, 2.3, 1.16, 1.1)}
    {t >= 2.3 && t < 3.7 && <>{faixa('30', 120, 900, 300, 980, 2.3, 1.2, '4:5', -1)}{faixa('33', 470, 1300, 250, 0, 2.4, -1, '16:9')}{faixa('29', 770, 820, 200, 1040, 2.5, .7, '3:2', -1)}</>}
    {cheia('33', 3.7, 5.2, 1.14, 1.06)}
  </Cam>
    <Faixa x={0} y={880} w={1920} h={200} cor="linear-gradient(transparent,rgba(10,10,11,.88) 40%)" />
    <Letras texto={tx('S01', 0)} t={t} t0={1.0} cps={24} st={GE(60, 400)} x={140} y={950} />
    <Vinheta op={.6} /></Fundo>;
};

export const S02: React.FC<{ d: number }> = () => {
  const t = useT(); const k = p(t, 0, .45, E.freia);
  // congelamento: a imagem "trava" com um tranco e segue quase parada
  const s = mix(1.2, 1.045, k) - .02 * p(t, .45, 4, E.contempla); const cantos = p(t, .45, .8);
  return <Fundo cor={PR}>
    <Foto id="35" x={0} y={0} w={1920} h={1080} s={s} blur={(1 - k) * 7} />
    <Svg style={{ opacity: cantos * .8 }}>{[[80, 80, 1, 1], [1840, 80, -1, 1], [80, 1000, 1, -1], [1840, 1000, -1, -1]].map(([x, y, a, b], i) =>
      <path key={i} d={`M${x} ${y + 60 * b} V${y} H${x + 60 * a}`} fill="none" stroke={OFF} strokeWidth={4} />)}</Svg>
    <Faixa x={0} y={850} w={1920} h={230} cor="linear-gradient(transparent,rgba(10,10,11,.9) 45%)" />
    <Palavras texto={tx('S02', 0)} t={t} t0={.7} passo={.08} st={GE(66, 500)} x={140} y={930} />
    <Vinheta /></Fundo>;
};

export const S03: React.FC<{ d: number }> = () => {
  const t = useT();
  const rb = p(t, 1.7, 4.3, E.acelera); // rebobinagem acelera
  const quadros = ['35', '33', '30', '29']; const iq = Math.min(3, Math.floor(clamp((t - 1.7) / 2.4) * 4));
  const fim = new Date(Date.UTC(2026, 11, 21)), ini = new Date(Date.UTC(2025, 10, 29));
  const dia = new Date(fim.getTime() - (fim.getTime() - ini.getTime()) * p(t, 1.7, 4.2, E.acelera));
  const enc = p(t, 3.6, 4.6, E.acelera); // tudo encolhe para o ponto
  const anel = Array.from({ length: 6 }, (_, i) => Math.max(0, (1 - enc) * (260 + i * 170) - 40));
  const ponto = p(t, 4.3, 4.7, E.impacto);
  const textoOp = 1 - p(t, 1.5, 2.0);
  return <Fundo cor={PR}>
    <div style={{ position: 'absolute', inset: 0, transformOrigin: '960px 540px', transform: `scale(${mix(1, .02, enc)}) rotate(${-enc * 25}deg)`, opacity: 1 - p(t, 4.2, 4.5) }}>
      {t < 1.7 ? <Foto id="35" x={0} y={0} w={1920} h={1080} s={1.025} escurecer={.35 + .3 * p(t, 0, 1)} />
        : <Rasgo k={.4 + rb * .6} seed={Math.floor(t * 15)}><Foto id={quadros[iq]} x={0} y={0} w={1920} h={1080} s={mix(1.05, 1.25, rb)} escurecer={.25} blur={rb * 2.5} /></Rasgo>}
      {t >= 1.7 && <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 2px,transparent 2px 6px)' }} />}
    </div>
    <Aneis cx={960} cy={540} raios={anel} cor={AM} sw={3} ops={anel.map((_, i) => (.75 - i * .1) * p(t, 2.6, 3.4) * (1 - ponto))} />
    <div style={{ position: 'absolute', left: 960 - 18, top: 540 - 18, width: 36, height: 36, borderRadius: '50%', background: AM, transform: `scale(${ponto})` }} />
    <div style={{ opacity: textoOp, filter: `blur(${(1 - textoOp) * 8}px)` }}><Palavras texto={tx('S03', 0)} t={t} t0={.15} passo={.07} st={GE(76, 600)} x={140} y={450} w={1400} /></div>
    {t > 1.7 && t < 4.4 && <div style={{ position: 'absolute', right: 120, bottom: 90, fontFamily: 'Geist', fontWeight: 600, fontSize: 46, letterSpacing: '.08em', color: AM, opacity: .9 }}>◀◀ {dataBR(dia)}</div>}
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

export const S05: React.FC<{ d: number }> = ({ d }) => {
  const t = useT(); const s = mix(1.12, 1.03, p(t, 0, d, E.contempla)); const py = -28 * p(t, 0, d, E.contempla);
  const folha = p(t, 5.25, 6, E.precisao);
  return <Fundo cor={PR}>
    <Foto id="01" x={0} y={0} w={1920} h={1080} s={s} py={py} />
    <Faixa x={0} y={640} w={1920} h={440} cor="linear-gradient(transparent,rgba(10,10,11,.86) 55%)" />
    <div style={{ transform: `translateY(${-t * 5}px)` }}>
      <Linhas linhas={[up(tx('S05', 0))]} t={t} t0={.5} st={EST(100)} x={120} y={700} />
      <Linhas linhas={[up(tx('S05', 1))]} t={t} t0={1.7} st={EST(100)} x={120} y={790} />
      <Palavras texto={tx('S05', 2)} t={t} t0={3.0} passo={.09} st={GE(56, 500)} x={124} y={930} cores={{ 5: AM }} />
    </div>
    <Vinheta op={.45} />
    {/* uma folha de álbum entra e vira o fundo da próxima cena */}
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: PAPEL, transform: `translateX(${(1 - folha) * 2000}px) rotate(${(1 - folha) * 6}deg)`, transformOrigin: '0 100%', boxShadow: '-30px 0 60px rgba(0,0,0,.4)' }} />
  </Fundo>;
};

export const S06: React.FC<{ d: number }> = () => {
  const t = useT(); const P = pouso(t, .15, { dx: -1100, dy: -220, r0: -14, dur: .8 }); const linha = p(t, 4.2, 4.85, E.precisao);
  return <Fundo cor={PAPEL}><Cam s={mix(1, 1.035, p(t, 0, 5, E.contempla))}>
    {P.vis && <div style={{ transform: `translate(${P.x}px,${P.y}px) rotate(${P.r}deg)` }}><Foto id="02" x={90} y={170} w={1020} h={680} rot={-2.5} moldura alt={P.alt} fita={P.fita} blur={P.blur} s={1.04} /></div>}
    <Palavras texto={tx('S06', 0)} t={t} t0={.8} passo={.07} st={GE(54, 500)} cor={PR} x={1220} y={200} w={620} />
    <Linhas linhas={divide(tx('S06', 1), 'Só sabia', 'que queria', 'jogar.').slice(0, 2).map(up)} t={t} t0={2.1} st={EST(76)} cor={PR} x={1220} y={560} />
    <Spray k="JOGAR" x={1230} y={740} t={t} t0={2.8} dur={1.5} />
  </Cam>
    {/* a linha da quadra atravessa a página: vira a máscara da foto 03 */}
    <Faixa x={0} y={1010} w={1920 * linha} h={6} cor={PR} />
  </Fundo>;
};

export const S07: React.FC<{ d: number }> = () => {
  const t = useT(); const k = p(t, 0, .85, E.precisao); const sobe = p(t, 4.35, 5, E.precisao);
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

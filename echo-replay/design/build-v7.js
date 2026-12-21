// Styleframes v7 — refinamento tipográfico (lettering autoral) sobre o sistema v6 aprovado.
// Textos literais do roteiro (beats 14, 30, 34). Fotos em cores naturais (amostras do Drive como marcação).
const fs = require('fs'), path = require('path');
const M = require('./sistema/materia.js'); const { C } = M;
const OUT = path.join(__dirname, 'frames-v7'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
const F = (n) => `../../materiais/fotos/${n}.jpg`;
const FN = '../../materiais/fontes/';
// ---- sistema tipográfico v7 ----
// 60% estrutural: Anybody (números, dados) e Big Shoulders (palavras de leitura imediata)
// 30% lettering experimental: Knewave (pincel display) + intervenções por caractere
// 10% gestual: Kaushan Script (palavras curtas, conjunções, pontuação)
const T = {
  any: (wg, wd) => `font-family:Anybody;font-variation-settings:'wght' ${wg},'wdth' ${wd}`,
  big: (wg) => `font-family:BigShoulders;font-weight:${wg}`,
  let: 'font-family:Knewave',
  ges: 'font-family:Kaushan',
};
// Intervenção controlada por caractere (altura/largura 5–15%, rotação ±3°, linha de base sutil).
// mods[i] = { s: escala, sx: largura extra, r: graus, dy: px, mx: margem px, st: css extra, fx: filtro }
const L = (txt, mods = {}) => [...txt].map((ch, i) => {
  const m = mods[i]; if (!m) return ch;
  const sy = m.s || 1, sx = (m.sx || 1) * sy;
  return `<span style="display:inline-block;transform:translateY(${m.dy || 0}px) rotate(${m.r || 0}deg) scale(${sx},${sy});transform-origin:50% 88%;${m.mx ? `margin:0 ${m.mx}px;` : ''}${m.fx ? `filter:url(#${m.fx});` : ''}${m.st || ''}">${ch}</span>`;
}).join('');
const sombra = (cor, d = 6) => `text-shadow:${d}px ${d}px 0 ${cor}`;
const base = (body, bg, tom = 'escuro') => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face{font-family:Geist;src:url(${FN}Geist-Variable.woff2);font-weight:300 700}
@font-face{font-family:Anybody;src:url(${FN}Anybody-Variable.woff2);font-weight:100 900;font-stretch:50% 150%}
@font-face{font-family:BigShoulders;src:url(${FN}BigShouldersDisplay-Variable.woff2);font-weight:100 900}
@font-face{font-family:Unbounded;src:url(${FN}Unbounded-Variable.woff2);font-weight:200 900}
@font-face{font-family:Fraunces;src:url(${FN}Fraunces-Variable.woff2);font-weight:100 900}
@font-face{font-family:FrauncesI;src:url(${FN}Fraunces-Italic-Variable.woff2);font-weight:100 900}
@font-face{font-family:Knewave;src:url(${FN}Knewave-Regular.woff2)}
@font-face{font-family:Kaushan;src:url(${FN}KaushanScript-Regular.woff2)}
*{box-sizing:border-box;margin:0}
body{width:1920px;height:1080px;overflow:hidden;position:relative;background:${M.texturaPapel(99, tom)},${M.densidade(42, tom)},${bg}}
.a{position:absolute}.n{line-height:.8;white-space:nowrap}svg.a{overflow:visible}
.foto{position:absolute;background-size:cover;background-position:center}
</style></head><body>${M.filtros}${body}${M.papelGeral()}</body></html>`;
const svg = (inner) => `<svg class="a" style="left:0;top:0" width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`;
const fr = {};

// ===== SF01 — pergunta · intensidade média =====
fr['01-pergunta'] = base(`
  ${M.papel({ x: -40, y: -40, w: 1140, h: 540, cor: C.amarelo, rot: -1.6, seed: 3, lados: 'db', amp: 16,
    conteudo: `<div class="a n" style="left:118px;top:252px;${T.let};font-size:184px;letter-spacing:.005em;color:${C.preto};filter:url(#organico)">${L('Quantos', { 0: { s: 1.12, r: -3, dy: 6, mx: 4 }, 3: { s: 1.08, dy: -4 }, 5: { s: .94, r: 2, dy: 2 } })}</div>` })}
  <div class="a n" style="left:110px;top:560px;${T.big(900)};font-size:330px;letter-spacing:.01em;color:${C.off};filter:url(#organico)">${L('treinos', { 0: { s: 1.08, dy: -2 }, 2: { st: 'font-weight:780' }, 4: { st: 'font-weight:800' }, 5: { sx: 1.1, mx: 8 }, 6: { fx: 'seco' } })}</div>
  ${svg(M.pincelSuporte({ x: 640, y: 880, w: 560, h: 120, seed: 5, rot: -2 }))}
  <div class="a n" style="left:696px;top:886px;${T.ges};font-size:96px;line-height:1;color:${C.preto};transform:rotate(-3deg)">a gente fez</div>
  <div class="a n" style="left:1370px;top:150px;${T.let};font-size:760px;color:${C.amarelo};transform:rotate(3deg);filter:url(#organico)">?</div>
  <div class="foto" style="left:1384px;top:676px;width:176px;height:176px;border-radius:50%;background-image:url(${F('levantamento')});background-position:center 28%;outline:10px solid ${C.preto}"></div>
  ${svg(M.ondasMao({ cx: 1472, cy: 764, r0: 124, passo: 44, n: 4, seed: 4, cor: C.amarelo, sw: 3, amp: 4 }) +
    M.seta({ x1: 1225, y1: 940, x2: 1350, y2: 830, curva: 60, cor: C.off, sw: 6 }) + M.xis({ cx: 1760, cy: 500, s: 26, seed: 2, cor: C.off, sw: 9 }))}
`, C.preto);

// ===== SF02 — 72 treinos. · intensidade média =====
const t72 = M.tally({ x: 40, y: 22, h: 56, n: 72, gap: 18, grupoGap: 40, seed: 12, cor: C.preto, sw: 6 });
const num72 = (extra) => `<div class="a n" style="left:150px;top:280px;${T.any(900, 115)};font-size:780px;letter-spacing:-.04em;${extra}">72</div>`;
fr['02-72'] = base(`
  ${M.papel({ x: 80, y: 56, w: 1700, h: 100, cor: C.amarelo, rot: -.6, seed: 15, lados: 'db', amp: 9,
    conteudo: `<svg class="a" style="left:0;top:0" width="1700" height="100">${t72.svg}</svg>` })}
  ${num72(`color:transparent;-webkit-text-stroke:3px ${C.amarelo};transform:translate(22px,12px) rotate(1.2deg);filter:url(#marcador)`)}
  ${num72(`color:transparent;-webkit-text-stroke:2px ${C.off};transform:translate(-14px,20px) rotate(-.8deg);opacity:.45;filter:url(#marcador)`)}
  ${num72(`background:url(${F('comemoracao')}) 42% 40%/cover;-webkit-background-clip:text;background-clip:text;color:transparent`)}
  ${M.papel({ x: 1210, y: 800, w: 600, h: 200, cor: C.off, rot: -3, seed: 22, lados: 'de', amp: 12, tom: 'claro',
    conteudo: `<div class="a n" style="left:44px;top:30px;${T.big(800)};font-size:176px;letter-spacing:.01em;color:${C.preto};filter:url(#organico)">${L('treinos.', { 0: { st: 'font-weight:900', s: 1.06 }, 3: { st: 'font-weight:900' }, 5: { st: 'font-weight:900', sx: 1.14, r: -3, dy: 3, mx: 6 }, 6: { st: 'font-weight:900', fx: 'seco' } })}</div>` })}
`, C.preto);

// ===== SF03 — 10 vitórias, · intensidade alta =====
fr['03-10'] = base(`
  ${svg(M.pinceladas({ cx: 1290, cy: 500, n: 26, r0: 540, r1: 1120, seed: 5, cor: C.preto }) +
    M.estrelaTorta({ cx: 1290, cy: 500, R: 620, r: 440, n: 13, seed: 9, cor: C.off, rot: .2 }))}
  <div class="foto" style="left:1000px;top:210px;width:600px;height:520px;border-radius:46% 54% 41% 59%/55% 43% 57% 45%;background-image:url(${F('comemoracao')});background-position:68% 42%"></div>
  ${svg(M.circuloMao({ cx: 1300, cy: 470, rx: 330, ry: 290, voltas: 1.15, seed: 6, cor: C.preto, sw: 8 }) +
    M.asteriscoMao({ cx: 1790, cy: 140, s: 56, seed: 2, cor: C.preto, sw: 15 }) + M.xis({ cx: 900, cy: 120, s: 26, seed: 3, cor: C.preto, sw: 10 }) +
    M.respingos({ cx: 820, cy: 760, n: 16, raio: 110, seed: 7, cor: C.preto }) + M.estrelaTorta({ cx: 1770, cy: 860, R: 64, r: 30, n: 7, seed: 4, cor: C.preto }))}
  <div class="a n" style="left:80px;top:110px;${T.any(900, 128)};font-size:820px;letter-spacing:-.05em;color:${C.preto};filter:url(#gasto)">10</div>
  ${M.papel({ x: 560, y: 800, w: 840, h: 230, cor: C.preto, rot: -4, seed: 21, lados: 'tdbe', amp: 9,
    conteudo: `<div class="a n" style="left:52px;top:8px;${T.let};font-size:190px;line-height:1.05;color:${C.amarelo};${sombra(C.off, 7)};filter:url(#organico)">${L('vitórias', { 0: { s: 1.14, r: -3, dy: 8, mx: 2 }, 2: { s: 1.1, dy: -6 }, 3: { s: 1.05, r: 2 }, 7: { fx: 'seco' } })}<span style="${T.ges};font-size:150px;color:${C.off};text-shadow:none;margin-left:4px">,</span></div>` })}
`, C.amarelo, 'claro');

// ===== SF04 — 5 empates · intensidade média =====
const cinco = (cor, clip, dy = 0) => `<div class="a" style="inset:0;clip-path:${clip}"><div class="a n" style="left:620px;top:${150 + dy}px;width:680px;text-align:center;${T.any(900, 100)};font-size:1000px;color:${cor};filter:url(#tinta)">5</div></div>`;
fr['04-5'] = base(`
  ${M.papel({ x: 930, y: -30, w: 1020, h: 1140, cor: C.off, seed: 33, lados: '', tom: 'claro' })}
  ${M.papel({ x: -30, y: -30, w: 1010, h: 1140, cor: C.preto, seed: 34, lados: 'd', amp: 22, vinco: true })}
  ${cinco(C.off, 'polygon(0 0, 958px 0, 952px 1080px, 0 1080px)')}${cinco(C.preto, 'polygon(958px 0, 1920px 0, 1920px 1080px, 952px 1080px)', 6)}
  ${svg([[150, 128, 26], [226, 131, 23], [300, 126, 27], [377, 130, 24], [452, 127, 25]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.amarelo}" filter="url(#gasto)"/>`).join('') +
    M.sublinhado({ x: 1340, y: 170, w: 380, seed: 3, cor: C.amarelo, sw: 14 }) + M.sublinhado({ x: 1340, y: 212, w: 380, seed: 7, cor: C.amarelo, sw: 14 }))}
  <div class="a n" style="left:1336px;top:286px;${T.any(880, 125)};font-size:72px;letter-spacing:-.01em;color:${C.preto};${sombra(C.amarelo, 5)};filter:url(#organico)">empates</div>
`, C.preto);

// ===== SF05 — e 9 derrotas. · intensidade baixa =====
fr['05-9'] = base(`
  <div class="a" style="inset:0;background:linear-gradient(90deg,transparent 66.2%,rgba(255,255,255,.035) 66.4%,rgba(0,0,0,.3) 66.6%,transparent 67.2%)"></div>
  ${svg(M.ondasMao({ cx: 830, cy: 560, r0: 380, passo: 64, n: 4, seed: 8, cor: '#34343A', sw: 2.5, amp: 7 }))}
  <div class="a n" style="left:430px;top:300px;${T.ges};font-size:220px;line-height:1;color:${C.amarelo};transform:rotate(-6deg)">e</div>
  <div class="a n" style="left:610px;top:250px;${T.any(860, 96)};font-size:660px;letter-spacing:-.04em;color:${C.off};filter:url(#tinta)">9</div>
  <div class="a n" style="left:1000px;top:610px;${T.big(340)};font-size:200px;letter-spacing:.01em;color:${C.off};filter:url(#organico)">${L('derrotas.', { 3: { st: 'font-weight:420' }, 5: { s: 1.06, dy: -2 } })}</div>
`, C.preto);

// ===== SF06 — Treinos registrados: 47. · intensidade média =====
// 47 quadros exatos. As 10 amostras do Drive aparecem uma vez cada; os outros 37 são placeholders técnicos neutros.
const amostras = ['comemoracao', 'treino-2025-12-23', 'equipe-central-volei', 'levantamento', 'amistoso-2026-04-11', 'amistoso-grupo-grande', 'amistoso-2025-12-03', 'treino-2026-01-31', 'amistoso-2026-12-03', 'bandeira-gato-mvp'];
const posFoto = [0, 7, 13, 18, 24, 29, 33, 38, 42, 46];
let tiras = '', k = 0;
[10, 10, 10, 10, 7].forEach((qtd, r) => {
  const y = 64 + r * 172, w = qtd * 100 + 24;
  let q = '';
  for (let i = 0; i < qtd; i++, k++) {
    const fi = posFoto.indexOf(k);
    q += fi >= 0
      ? `<div class="foto" style="left:${16 + i * 100}px;top:26px;width:92px;height:100px;background-image:url(${F(amostras[fi])})"></div>`
      : `<div class="a" style="left:${16 + i * 100}px;top:26px;width:92px;height:100px;background:repeating-linear-gradient(135deg,#2A2A2F 0 8px,#26262B 8px 16px)"></div>`;
    q += `<div class="a" style="left:${20 + i * 100}px;top:132px;font:600 12px Geist;color:${C.amarelo};opacity:.8">${k + 1}</div>`;
  }
  const furos = Array.from({ length: Math.floor(w / 26) }, (_, i) => `<div class="a" style="left:${9 + i * 26}px;top:7px;width:12px;height:10px;border-radius:2px;background:${C.papel}"></div><div class="a" style="left:${9 + i * 26}px;top:151px;width:12px;height:10px;border-radius:2px;background:${C.papel}"></div>`).join('');
  tiras += `<div class="a" style="left:44px;top:${y}px;width:${w}px;height:168px;background:${M.texturaPapel(60 + r)},${C.preto}">${furos}${q}</div>`;
});
fr['06-47'] = base(`
  ${M.papel({ x: 60, y: 50, w: 1120, h: 990, cor: C.papel, rot: -1.5, seed: 51, lados: 't', amp: 12, tom: 'claro', vinco: true,
    conteudo: tiras + `<svg class="a" style="left:0;top:0" width="1120" height="990">${M.circuloMao({ cx: 760, cy: 140, rx: 64, ry: 62, seed: 3, cor: C.amarelo, sw: 7 })}${M.circuloMao({ cx: 360, cy: 652, rx: 64, ry: 60, seed: 9, cor: C.amarelo, sw: 7 })}</svg>` })}
  ${M.fita({ x: 470, y: 22, w: 230, rot: -6, seed: 70 })}
  ${M.papel({ x: 1220, y: 250, w: 620, h: 740, cor: C.amarelo, rot: 2.2, seed: 52, lados: 'tb', amp: 10, vinco: true,
    conteudo: `<div class="a n" style="left:44px;top:170px;${T.big(900)};font-size:440px;color:${C.preto};filter:url(#gasto)">47.</div>` })}
  ${M.papel({ x: 1200, y: 120, w: 660, h: 140, cor: C.off, rot: -3, seed: 53, lados: 'de', amp: 10, tom: 'claro',
    conteudo: `<div class="a n" style="left:30px;top:34px;color:${C.preto};filter:url(#organico)"><span style="${T.let};font-size:74px;margin-right:16px">${L('Treinos', { 0: { s: 1.1, r: -3, dy: 3 } })}</span><span style="${T.any(560, 100)};font-size:40px;letter-spacing:.01em">registrados:</span></div>` })}
`, C.preto);

for (const [k2, v] of Object.entries(fr)) fs.writeFileSync(path.join(OUT, k2 + '.html'), v);
console.log(Object.keys(fr).join(' '));

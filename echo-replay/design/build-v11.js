// Styleframes v11 — Retrospectiva integrada à identidade Confra Echo 2026.
// Estrutura sólida (Archivo black expandida, ~65%) + uma intervenção de grafite em spray por cena (~25%)
// + apoio neutro condensado (~10%). Textos literais do roteiro, em caixa alta. Fotos em cores naturais (amostras).
const fs = require('fs'), path = require('path');
const M = require('./sistema/materia.js'); const { C } = M;
const OUT = path.join(__dirname, 'frames-v11'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
const F = (n) => `../../materiais/fotos/${n}.jpg`;
const FN = '../../materiais/fontes/';
const T = {
  est: (size, ls = '-.04em') => `font-family:Archivo;font-weight:900;font-stretch:125%;font-size:${size}px;letter-spacing:${ls};line-height:.78;white-space:nowrap`,
  apoio: (size, wg = 600, ls = '.07em') => `font-family:Archivo;font-weight:${wg};font-stretch:72%;font-size:${size}px;letter-spacing:${ls};line-height:1;white-space:nowrap`,
};
const base = (body, tom, grao = .8) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url(${FN}Archivo-Variable.woff2);font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Marker;src:url(${FN}PermanentMarker-Regular.woff2)}
*{box-sizing:border-box;margin:0}
body{width:1920px;height:1080px;overflow:hidden;position:relative;background:${M.fundoConfra(tom, 3)}}
.a{position:absolute}svg.a{overflow:visible}
</style></head><body>${M.filtros}${body}${M.graoLeve(grao)}</body></html>`;
const svg = (inner) => `<svg class="a" style="left:0;top:0" width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`;
const estrela = (o) => M.estouro({ n: 5, r: o.R * .46, fill: o.cor, ...o });
const fr = {};

// ===== 01 — QUANTOS TREINOS A GENTE FEZ? · relação B (grafite sobre palavra) =====
fr['01-pergunta'] = base(`
  <div class="a" style="left:236px;top:540px;${T.est(214)};color:${C.off}">TREINOS</div>
  <div class="a" style="left:1468px;top:472px;${T.est(250, 0)};color:${C.amarelo}">?</div>
  ${M.grafite({ x: 262, y: 400, texto: 'QUANTOS', cor: C.amarelo, size: 168, rot: -8, skew: -9, contorno: C.preto, gotas: [[96, 34, 6]] })}
  <div class="a" style="left:986px;top:754px;${T.apoio(66)};color:${C.off}">A GENTE FEZ</div>
  ${svg(M.faiscas({ cx: 1560, cy: 484, r0: 120, r1: 168, a0: -1.2, a1: -.3, n: 3, seed: 3, cor: C.off, sw: 9 }))}
`, 'preto', .6);

// ===== 02 — 72 TREINOS. · relação A (grafite sobre números) =====
const t72 = M.tally({ x: 140, y: 954, h: 26, n: 72, gap: 9, grupoGap: 20, seed: 12, cor: C.cinza, sw: 3.5 });
fr['02-72'] = base(`
  ${M.polaroid({ x: 1240, y: 150, w: 520, h: 334, foto: F('treino-2026-01-31'), pos: '50% 45%', rot: 4, seed: 21, fita: { x: 210, w: 130, rot: -4 } })}
  ${M.polaroid({ x: 1400, y: 560, w: 260, h: 326, foto: F('treino-2025-12-23'), pos: '50% 40%', rot: -5, seed: 22 })}
  <div class="a" style="left:128px;top:196px;${T.est(640)};color:${C.amarelo}">72</div>
  ${M.grafite({ x: 300, y: 600, texto: 'TREINOS.', cor: C.off, size: 176, rot: -6, skew: -8, contorno: C.preto, gotas: [[120, 44, 6], [560, 28, 5]] })}
  ${svg(`<g opacity=".55">${t72.svg}</g>` + estrela({ cx: 1180, cy: 118, R: 40, seed: 5, cor: C.amarelo, sw: 6 }))}
`, 'preto', .6);

// ===== 03 — 10 VITÓRIAS, · relação A (grafite branco sobre o 10 preto) — tela-vitrine =====
fr['03-10'] = base(`
  ${M.polaroid({ x: 1200, y: 140, w: 540, h: 360, foto: F('comemoracao'), pos: '55% 42%', rot: -4, seed: 31, fita: { x: 240, w: 120, rot: 3 } })}
  ${M.polaroid({ x: 1330, y: 590, w: 400, h: 266, foto: F('equipe-central-volei'), pos: '50% 35%', rot: 5, seed: 32 })}
  <div class="a" style="left:116px;top:190px;${T.est(660)};color:${C.preto}">10</div>
  ${M.grafite({ x: 168, y: 470, texto: 'VITÓRIAS,', cor: C.off, size: 170, rot: -7, skew: -8, contorno: C.preto, gotas: [[70, 50, 6], [420, 32, 5], [700, 22, 5]] })}
  ${svg(estrela({ cx: 1170, cy: 132, R: 50, seed: 6, cor: C.preto, sw: 6 }) + estrela({ cx: 1108, cy: 206, R: 20, seed: 7, cor: C.preto, sw: 5 }))}
`, 'amarelo', .5);

// ===== 04 — 5 EMPATES · equilíbrio preto/branco; grafite pequeno como complemento (relação E) =====
const cinco = (cor, clip) => `<div class="a" style="inset:0;clip-path:${clip}"><div class="a" style="left:435px;top:226px;width:700px;text-align:center;${T.est(680, 0)};color:${cor}">5</div></div>`;
fr['04-5'] = base(`
  <div class="a" style="left:785px;top:170px;width:620px;height:740px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.2))">${M.papel({ x: 0, y: 0, w: 620, h: 740, cor: C.preto, seed: 42, lados: 'te', amp: 6 })}</div>
  ${cinco(C.preto, 'polygon(0 0, 785px 0, 785px 1080px, 0 1080px)')}${cinco(C.off, 'polygon(785px 0, 1920px 0, 1920px 1080px, 785px 1080px)')}
  ${M.grafite({ x: 837, y: 742, texto: 'EMPATES', cor: C.amarelo, size: 112, rot: -6, skew: -8, gotas: [[60, 30, 5]] })}
`, 'papel', .5);

// ===== 05 — E 9 DERROTAS. · relação C (grafite ao lado) · clima reflexivo =====
fr['05-9'] = base(`
  ${svg(M.ondasMao({ cx: 870, cy: 520, r0: 330, passo: 70, n: 1, seed: 8, cor: '#26262B', sw: 2.5, amp: 5 }))}
  <div class="a" style="left:680px;top:250px;${T.est(600, 0)};color:${C.off}">9</div>
  ${M.grafite({ x: 470, y: 360, texto: 'E', cor: C.amarelo, size: 230, rot: -8, skew: -8, gotas: [[48, 46, 7]] })}
  <div class="a" style="left:1106px;top:666px;${T.apoio(78, 500, '.1em')};color:${C.off}">DERROTAS.</div>
`, 'preto', .5);

// ===== 06 — TREINOS REGISTRADOS: 47. · relação D (grafite ligando as fotos à informação) =====
fr['06-47'] = base(`
  ${M.polaroid({ x: 120, y: 110, w: 400, h: 266, foto: F('amistoso-grupo-grande'), rot: -5, seed: 61 })}
  ${M.polaroid({ x: 540, y: 78, w: 230, h: 300, foto: F('amistoso-2025-12-03'), pos: '50% 40%', rot: 4, seed: 62, fita: { x: 70, w: 110, rot: 5 } })}
  ${M.polaroid({ x: 790, y: 190, w: 380, h: 253, foto: F('equipe-central-volei'), pos: '50% 35%', rot: -3, seed: 63 })}
  ${M.polaroid({ x: 140, y: 470, w: 240, h: 320, foto: F('levantamento'), pos: '50% 30%', rot: 3, seed: 64 })}
  ${M.polaroid({ x: 430, y: 440, w: 400, h: 225, foto: F('treino-2026-01-31'), rot: -2, seed: 65 })}
  ${M.polaroid({ x: 880, y: 520, w: 230, h: 330, foto: F('amistoso-2026-12-03'), pos: '50% 50%', rot: 5, seed: 66, fita: { x: 60, w: 110, rot: -6 } })}
  ${M.polaroid({ x: 450, y: 740, w: 360, h: 220, foto: F('treino-2025-12-23'), pos: '50% 45%', rot: 2.5, seed: 67 })}
  ${M.grafite({ x: 1250, y: 226, texto: 'TREINOS', cor: C.off, size: 128, rot: -7, skew: -8 })}
  <div class="a" style="left:1276px;top:400px;${T.apoio(62, 600, '.08em')};color:${C.off}">REGISTRADOS:</div>
  <div class="a" style="left:1262px;top:500px;${T.est(300)};color:${C.amarelo}">47.</div>
  ${svg(M.circuloMao({ cx: 655, cy: 245, rx: 160, ry: 190, seed: 3, cor: C.amarelo, sw: 6 }) +
    M.seta({ x1: 1130, y1: 880, x2: 1300, y2: 820, curva: 50, cor: C.off, sw: 6 }))}
`, 'preto', .6);

for (const [k, v] of Object.entries(fr)) fs.writeFileSync(path.join(OUT, k + '.html'), v);
console.log(Object.keys(fr).join(' '));

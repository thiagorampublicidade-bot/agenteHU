// Styleframes v5 — cartazes de festival / lambe-lambe esportivo. Estáticos, 1920×1080, para aprovação.
// Textos literais do roteiro (beats 14, 30, 34). Fotos = amostras do Drive (marcação provisória, sem aviso na imagem).
const fs = require('fs'), path = require('path');
const M = require('./sistema/materia.js'); const { C } = M;
const OUT = path.join(__dirname, 'frames-v5'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
const F = (n) => `../../materiais/fotos/${n}.jpg`;
const FN = '../../materiais/fontes/';
const any = (wght, wdth) => `font-family:Anybody;font-variation-settings:'wght' ${wght},'wdth' ${wdth};font-weight:${wght}`;

const base = (body, bg, tom = 'escuro') => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face{font-family:Geist;src:url(${FN}Geist-Variable.woff2);font-weight:300 700}
@font-face{font-family:Anybody;src:url(${FN}Anybody-Variable.woff2);font-weight:100 900;font-stretch:50% 150%}
@font-face{font-family:Anton;src:url(${FN}Anton-Regular.woff2)}
@font-face{font-family:Marker;src:url(${FN}PermanentMarker-Regular.woff2)}
*{box-sizing:border-box;margin:0}
body{width:1920px;height:1080px;overflow:hidden;position:relative;background:${M.texturaPapel(99, tom)},${M.densidade(42, tom)},${bg}}
.a{position:absolute}.n{line-height:.8;white-space:nowrap}
svg.a{overflow:visible}
</style></head><body>${M.filtros}${body}${M.papelGeral()}</body></html>`;
const svg = (inner) => `<svg class="a" style="left:0;top:0" width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`;
const fr = {};

// ===== SF01 — pergunta (editorial experimental) =====
fr['01-pergunta'] = base(`
  ${M.papel({ x: -40, y: -40, w: 1200, h: 640, cor: C.amarelo, rot: -2, seed: 3, lados: 'db', amp: 14, vinco: true,
    conteudo: `<div class="a n" style="left:80px;top:236px;${any(900, 104)};font-size:212px;letter-spacing:-.03em;color:${C.preto};filter:url(#tinta)">Quantos</div>` })}
  <div class="a n" style="left:66px;top:530px;font-family:Anton;font-size:400px;letter-spacing:.005em;color:${C.off};filter:url(#gasto)">treinos</div>
  <div class="a n" style="left:1262px;top:-60px;${any(900, 100)};font-size:1180px;color:${C.amarelo};filter:url(#tinta)">?</div>
  <div class="a" style="left:1555px;top:488px;width:270px;height:270px;border-radius:50%;background:${M.reticula(7)},url(${F('levantamento')}) center 28%/cover;filter:url(#duo) url(#borda);outline:14px solid ${C.preto}"></div>
  ${svg(M.ondasMao({ cx: 1690, cy: 623, r0: 175, passo: 46, n: 6, seed: 4, cor: C.amarelo, sw: 4, amp: 5 }) +
    M.seta({ x1: 1200, y1: 990, x2: 1500, y2: 800, curva: 90, cor: C.off, sw: 6 }))}
  ${M.papel({ x: 520, y: 900, w: 700, h: 140, cor: C.off, rot: 2.6, seed: 8, lados: 'de', amp: 12,
    conteudo: `<div class="a n" style="left:40px;top:30px;${any(800, 112)};font-size:92px;color:${C.preto};filter:url(#tinta)">a gente fez</div>` })}
`, C.preto);

// ===== SF02 — 72 (tipografia monumental) =====
const t72 = M.tally({ x: 70, y: 32, h: 86, n: 72, gap: 19, grupoGap: 38, seed: 12, cor: C.preto, sw: 7 });
const num72 = (extra) => `<div class="a n" style="left:70px;top:250px;${any(900, 118)};font-size:930px;letter-spacing:-.04em;${extra}">72</div>`;
const chips = [...'treinos.'].map((ch, i) => {
  const cores = [[C.amarelo, C.preto], [C.off, C.preto], [C.preto, C.amarelo], [C.amarelo, C.preto], [C.off, C.preto], [C.preto, C.off], [C.amarelo, C.preto], [C.off, C.preto]][i];
  const fonte = i % 3 === 1 ? `${any(900, 140)}` : i % 3 === 2 ? `${any(800, 60)}` : 'font-family:Anton';
  const rot = [-4, 3, -2, 5, -3, 2, -5, 3][i];
  return `<span style="display:inline-block;position:relative;margin-right:6px;transform:rotate(${rot}deg) translateY(${[0, 14, -8, 10, -4, 8, -10, 16][i]}px);
    background:${M.texturaPapel(30 + i, cores[0] === C.preto ? 'escuro' : 'claro')},${cores[0]};clip-path:${M.rasgado(100, 140, 'tdbe', 40 + i, 4, 9)};padding:8px 14px 18px;
    ${fonte};font-size:126px;line-height:.9;color:${cores[1]}">${ch}</span>`;
}).join('');
const sf02 = (duo = true) => base(`
  ${M.papel({ x: 40, y: 34, w: 1840, h: 160, cor: C.amarelo, rot: -.8, seed: 15, lados: 'tdbe', amp: 8,
    conteudo: `<svg class="a" style="left:0;top:0" width="1840" height="160">${t72.svg}</svg>` })}
  ${num72(`color:transparent;-webkit-text-stroke:3px ${C.amarelo};transform:translate(26px,14px) rotate(1.4deg);filter:url(#marcador)`)}
  ${num72(`color:transparent;-webkit-text-stroke:3px ${C.off};transform:translate(-18px,24px) rotate(-1deg);opacity:.5;filter:url(#marcador)`)}
  ${num72(`background:${M.reticula(8, 'rgba(10,10,11,.5)')},url(${F('comemoracao')}) 42% 42%/cover;-webkit-background-clip:text;background-clip:text;color:transparent;filter:${duo ? 'url(#duo) ' : ''}url(#tinta)`)}
  <div class="a" style="left:1010px;top:800px;white-space:nowrap">${chips}</div>
`, C.preto);
fr['02-72'] = sf02(true); fr['02-72-cor'] = sf02(false);

// ===== SF03 — 10 vitórias (maximalismo / festival) =====
fr['03-10'] = base(`
  ${svg(M.pinceladas({ cx: 1260, cy: 520, n: 30, r0: 600, r1: 1300, seed: 5, cor: C.preto }) +
    M.estrelaTorta({ cx: 1260, cy: 520, R: 720, r: 500, n: 13, seed: 9, cor: C.off, rot: .2 }))}
  <div class="a" style="left:930px;top:150px;width:700px;height:600px;border-radius:46% 54% 41% 59%/55% 43% 57% 45%;background:${M.reticula(6, 'rgba(10,10,11,.35)')},url(${F('comemoracao')}) 68% 42%/cover;filter:url(#xerox) url(#borda)"></div>
  ${svg(M.circuloMao({ cx: 1290, cy: 450, rx: 380, ry: 330, voltas: 1.2, seed: 6, cor: C.preto, sw: 9 }) +
    M.asteriscoMao({ cx: 1800, cy: 120, s: 70, seed: 2, cor: C.preto, sw: 18 }) + M.asteriscoMao({ cx: 860, cy: 90, s: 36, seed: 3, cor: C.preto, sw: 11 }) +
    M.estrelaTorta({ cx: 1780, cy: 900, R: 80, r: 38, n: 7, seed: 4, cor: C.preto }))}
  <div class="a n" style="left:30px;top:60px;${any(900, 112)};font-size:1040px;letter-spacing:-.05em;color:${C.preto};filter:url(#gasto)">10</div>
  ${M.papel({ x: 560, y: 790, w: 1150, h: 250, cor: C.preto, rot: -4, seed: 21, lados: 'tdbe', amp: 10,
    conteudo: `<div class="a n" style="left:46px;top:18px;font-family:Anton;font-size:250px;letter-spacing:.01em;color:${C.amarelo};filter:url(#tinta)">vitórias,</div>` })}
`, C.amarelo, 'claro');

// ===== SF04 — 5 empates (equilíbrio, duas superfícies) =====
const cinco = (cor, clip, dy = 0) => `<div class="a" style="inset:0;clip-path:${clip}"><div class="a n" style="left:600px;top:${100 + dy}px;width:720px;text-align:center;${any(900, 100)};font-size:1180px;color:${cor};filter:url(#tinta)">5</div></div>`;
fr['04-5'] = base(`
  ${M.papel({ x: 930, y: -30, w: 1020, h: 1140, cor: C.off, seed: 33, lados: 'e', amp: 6, tom: 'claro' })}
  ${M.papel({ x: -30, y: -30, w: 1000, h: 1140, cor: C.preto, seed: 34, lados: 'd', amp: 16, vinco: true })}
  ${cinco(C.off, 'polygon(0 0, 962px 0, 955px 1080px, 0 1080px)')}${cinco(C.preto, 'polygon(962px 0, 1920px 0, 1920px 1080px, 955px 1080px)', 8)}
  ${svg([[150, 118, 27], [228, 122, 24], [304, 116, 28], [384, 121, 25], [462, 117, 26]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.amarelo}" filter="url(#gasto)"/>`).join('') +
    M.sublinhado({ x: 1340, y: 150, w: 400, seed: 3, cor: C.amarelo, sw: 16 }) + M.sublinhado({ x: 1340, y: 196, w: 400, seed: 7, cor: C.amarelo, sw: 16 }))}
  <div class="a n" style="left:1330px;top:270px;${any(800, 118)};font-size:80px;color:${C.preto};filter:url(#tinta)">empates</div>
`, C.preto);

// ===== SF05 — e 9 derrotas. (minimalismo) =====
fr['05-9'] = base(`
  <div class="a" style="inset:0;background:linear-gradient(90deg,transparent 33.2%,rgba(255,255,255,.05) 33.4%,rgba(0,0,0,.35) 33.6%,transparent 34.2%),linear-gradient(0deg,transparent 49.6%,rgba(255,255,255,.04) 49.8%,rgba(0,0,0,.3) 50%,transparent 50.6%)"></div>
  ${svg(M.ondasMao({ cx: 1380, cy: 560, r0: 440, passo: 58, n: 4, seed: 8, cor: '#3A3A40', sw: 3, amp: 7 }) +
    M.ondasMao({ cx: 1380, cy: 560, r0: 400, passo: 0, n: 1, seed: 19, cor: C.amarelo, sw: 3, amp: 9 }))}
  <div class="a n" style="left:1060px;top:150px;${any(850, 96)};font-size:960px;color:${C.off};filter:url(#gasto)">9</div>
  <div class="a" style="left:190px;top:380px;font-family:Marker;font-size:170px;line-height:1;color:${C.amarelo};transform:rotate(-6deg);filter:url(#marcador)">e</div>
  <div class="a n" style="left:180px;top:640px;font-family:Anton;font-size:250px;color:${C.off};filter:url(#tinta)">derrotas.</div>
`, C.preto);

// ===== SF06 — Treinos registrados: 47. (folha de contato) =====
const fotos = ['comemoracao', 'treino-2025-12-23', 'equipe-central-volei', 'levantamento', 'amistoso-2026-04-11', 'amistoso-grupo-grande', 'amistoso-2025-12-03', 'treino-2026-01-31', 'amistoso-2026-12-03', 'bandeira-gato-mvp'];
let tiras = '';
const linhas = [10, 10, 10, 10, 7];
let k = 0;
linhas.forEach((qtd, r) => {
  const y = 70 + r * 168; const w = qtd * 104 + 20;
  let quadros = '';
  for (let i = 0; i < qtd; i++, k++) {
    quadros += `<div class="a" style="left:${14 + i * 104}px;top:26px;width:96px;height:96px;background:url(${F(fotos[(k * 3) % fotos.length])}) center/cover;filter:url(#${k % 4 === 0 ? 'duo' : 'xerox'})"></div>
      <div class="a" style="left:${18 + i * 104}px;top:126px;font:600 12px Geist;color:${C.amarelo};opacity:.85">${k + 1}</div>`;
  }
  const furos = Array.from({ length: Math.floor(w / 26) }, (_, i) => `<div class="a" style="left:${8 + i * 26}px;top:6px;width:13px;height:11px;border-radius:2px;background:${C.papel}"></div><div class="a" style="left:${8 + i * 26}px;top:${146}px;width:13px;height:11px;border-radius:2px;background:${C.papel}"></div>`).join('');
  tiras += `<div class="a" style="left:46px;top:${y}px;width:${w}px;height:164px;background:${M.texturaPapel(60 + r)},${C.preto}">${furos}${quadros}</div>`;
});
fr['06-47'] = base(`
  ${M.papel({ x: 50, y: 40, w: 1180, h: 1010, cor: C.papel, rot: -1.8, seed: 51, lados: 'tb', amp: 10, tom: 'claro', vinco: true,
    conteudo: tiras + `<svg class="a" style="left:0;top:0" width="1180" height="1010">${M.circuloMao({ cx: 584, cy: 382, rx: 70, ry: 66, seed: 3, cor: C.amarelo, sw: 8 })}${M.circuloMao({ cx: 272, cy: 718, rx: 70, ry: 64, seed: 9, cor: C.amarelo, sw: 8 })}</svg>` })}
  ${M.papel({ x: 1170, y: 150, w: 720, h: 860, cor: C.amarelo, rot: 2.4, seed: 52, lados: 'tdbe', amp: 12, vinco: true,
    conteudo: `<div class="a n" style="left:56px;top:250px;font-family:Anton;font-size:500px;color:${C.preto};filter:url(#gasto)">47.</div>` })}
  ${M.papel({ x: 1150, y: 90, w: 690, h: 120, cor: C.off, rot: -3, seed: 53, lados: 'de', amp: 10,
    conteudo: `<div class="a n" style="left:30px;top:34px;${any(800, 90)};font-size:52px;color:${C.preto};filter:url(#tinta)">Treinos registrados:</div>` })}
`, C.preto);

for (const [k2, v] of Object.entries(fr)) fs.writeFileSync(path.join(OUT, k2 + '.html'), v);
console.log(Object.keys(fr).join(' '));

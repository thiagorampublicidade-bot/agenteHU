// Styleframes v4 — "ECHO: o impacto que reverbera". Estáticos, 1920×1080, para aprovação.
// Textos literais do roteiro (beats 14, 30, 34). Fotos = marcação provisória (amostras do Drive).
const fs = require('fs'), path = require('path');
const G = require('./sistema/grafismos.js'); const { C } = G;
const OUT = path.join(__dirname, 'frames-v4'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
const F = (n) => `../../materiais/fotos/${n}.jpg`;

const base = (body, bg) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face{font-family:Geist;src:url(../../materiais/fontes/Geist-Variable.woff2);font-weight:300 700}
*{box-sizing:border-box;margin:0}
body{width:1920px;height:1080px;overflow:hidden;position:relative;background:${bg};font-family:Geist;font-feature-settings:"tnum" 1}
.a{position:absolute}.t{font-weight:700;line-height:.74;letter-spacing:-.055em;white-space:nowrap}
.oco{color:transparent!important}
.prov{position:absolute;font:500 15px Geist;color:${C.off};background:${C.preto};padding:4px 9px;border-radius:4px;letter-spacing:.01em}
.sf{position:absolute;right:20px;bottom:12px;font:500 13px Geist;color:#8a8a90;background:rgba(10,10,11,.7);padding:3px 8px;border-radius:4px}
svg.a{overflow:visible}
</style></head><body>
<svg width="0" height="0" style="position:absolute"><filter id="duo" color-interpolation-filters="sRGB">
<feColorMatrix type="saturate" values="0"/><feComponentTransfer>
<feFuncR type="table" tableValues="0.039 1"/><feFuncG type="table" tableValues="0.039 0.835"/><feFuncB type="table" tableValues="0.043 0"/></feComponentTransfer></filter></svg>
${body}${G.grao()}</body></html>`;
const sf = (s) => `<div class="sf">${s}</div>`;
const prov = (x, y) => `<div class="prov" style="left:${x}px;top:${y}px">foto provisória</div>`;
const svg = (inner, style = 'left:0;top:0') => `<svg class="a" style="${style}" width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`;
const fr = {};

// SF01 — Editorial experimental — beat 14 (pergunta)
fr['01-pergunta'] = base(`
  ${svg(G.aneis({ cx: 1590, cy: 676, r0: 150, passo: 58, n: 16, cor: C.amarelo, sw: 3, fade: true }))}
  <div class="a t" style="left:1240px;top:-120px;font-size:1240px;color:${C.amarelo}">?</div>
  <div class="a" style="left:1488px;top:570px;width:206px;height:206px;background:url(${F('levantamento')}) center 30%/cover;outline:12px solid ${C.preto}"></div>
  ${prov(1500, 790)}
  <div class="a t" style="left:84px;top:96px;font-size:330px;color:${C.off}">Quantos</div>
  <div class="a t oco" style="left:96px;top:440px;font-size:250px;-webkit-text-stroke:4px ${C.amarelo}">treinos</div>
  <div class="a" style="left:96px;top:760px;font:400 104px/1 Geist;letter-spacing:-.03em;color:${C.preto};background:${C.amarelo};padding:14px 30px 26px 24px">a gente fez</div>
  ${svg(G.asterisco({ cx: 1000, cy: 830, s: 46, cor: C.off, sw: 14 }))}
  ${sf('SF01 · editorial experimental · beat 14 · o ponto do “?” vira foto e emite as ondas')}`, C.preto);

// SF02 — Tipografia monumental — beat 14 (72 treinos.)  [foto dentro do número]
const sf02 = (duo) => base(`
  ${svg(G.contagem({ x: 96, y: 54, w: 1728, h: 54, n: 72, cor: C.amarelo, gap: .5 }))}
  <div class="a" style="left:118px;top:120px;font:500 22px Geist;color:${C.cinza}">um traço por treino</div>
  <div class="a t oco" style="left:230px;top:176px;font-size:1000px;-webkit-text-stroke:3px ${C.amarelo};opacity:.3">72</div>
  <div class="a t oco" style="left:150px;top:176px;font-size:1000px;-webkit-text-stroke:3px ${C.amarelo};opacity:.6">72</div>
  <div class="a t" style="left:70px;top:176px;font-size:1000px;background:url(${F('comemoracao')}) 40% 40%/cover;-webkit-background-clip:text;background-clip:text;color:transparent;${duo ? 'filter:url(#duo);' : ''}">72</div>
  <div class="a t" style="left:1290px;top:830px;font-size:140px;color:${C.preto};background:${C.amarelo};padding:16px 24px 34px 20px">treinos.</div>
  ${prov(96, 990)}
  ${sf('SF02 · tipografia monumental · beat 14' + (duo ? ' · variação duotone' : ''))}`, C.preto);
fr['02-72'] = sf02(false); fr['02-72-duotone'] = sf02(true);

// SF03 — Maximalismo geométrico — beat 34 (10 vitórias,)
fr['03-10'] = base(`
  ${svg(G.raios({ cx: 1330, cy: 520, n: 48, r0: 640, r1: 1500, cor: C.preto, sw: 5 }) + G.estrela({ cx: 1330, cy: 520, R: 640, r: 500, n: 16, cor: C.off, rot: .1 }) + G.aneis({ cx: 1330, cy: 520, r0: 300, passo: 34, n: 3, cor: C.preto, sw: 6 }))}
  <div class="a" style="left:1060px;top:250px;width:540px;height:540px;border-radius:50%;background:url(${F('comemoracao')}) 70% 40%/cover;outline:14px solid ${C.preto}"></div>
  ${prov(1250, 800)}
  ${svg(G.asterisco({ cx: 1800, cy: 110, s: 70, cor: C.preto, sw: 20 }) + G.asterisco({ cx: 940, cy: 100, s: 34, cor: C.preto, sw: 12 }) + G.asterisco({ cx: 1770, cy: 980, s: 46, cor: C.preto, sw: 14, bracos: 8 }))}
  <div class="a t" style="left:20px;top:110px;font-size:1060px;color:${C.preto}">10</div>
  <div class="a t" style="left:96px;top:890px;font-size:150px;color:${C.preto};background:${C.amarelo};padding:0 20px 18px 0">vitórias,</div>
  ${sf('SF03 · maximalismo geométrico · beat 34 (1 de 3)')}`, C.amarelo);

// SF04 — Equilíbrio modular — beat 34 (5 empates)
const cinco = (cor, clip) => `<div class="a t" style="left:640px;top:70px;width:640px;text-align:center;font-size:1260px;color:${cor};clip-path:${clip}">5</div>`;
fr['04-5'] = base(`
  <div class="a" style="left:0;top:0;width:960px;height:1080px;background:${C.preto}"></div>
  <div class="a" style="left:960px;top:0;width:960px;height:1080px;background:${C.off}"></div>
  ${cinco(C.off, 'inset(0 50% 0 0)')}${cinco(C.preto, 'inset(0 0 0 50%)')}
  ${svg(Array.from({ length: 5 }, (_, i) => `<circle cx="${130 + i * 70}" cy="120" r="24" fill="${C.amarelo}"/>`).join('') + `<rect x="1340" y="140" width="408" height="16" fill="${C.amarelo}"/><rect x="1340" y="176" width="408" height="16" fill="${C.amarelo}"/>`)}
  <div class="a t" style="left:1340px;top:250px;font-size:120px;color:${C.preto}">empates</div>
  ${sf('SF04 · equilíbrio modular · beat 34 (2 de 3)')}`, C.preto);

// SF05 — Minimalismo contrastante — beat 34 (e 9 derrotas.)
fr['05-9'] = base(`
  ${svg(G.aneis({ cx: 1390, cy: 560, r0: 470, passo: 46, n: 3, cor: '#2C2C31', sw: 2 }))}
  <div class="a t" style="left:1110px;top:190px;font-size:960px;color:${C.off}">9</div>
  <div class="a" style="left:96px;top:300px;font:300 150px/1 Geist;color:${C.amarelo}">e</div>
  <div class="a" style="left:96px;top:830px;font:400 120px/1 Geist;letter-spacing:-.03em;color:${C.off}">derrotas.</div>
  ${sf('SF05 · minimalismo contrastante · beat 34 (3 de 3)')}`, C.preto);

// SF06 — Editorial modular — beat 30 (Treinos registrados: 47.)
const fotos = ['comemoracao', 'treino-2025-12-23', 'equipe-central-volei', 'levantamento', 'amistoso-2026-04-11', 'amistoso-grupo-grande', 'amistoso-2025-12-03', 'treino-2026-01-31', 'amistoso-2026-12-03', 'bandeira-gato-mvp'];
let cel = '';
for (let i = 0; i < 47; i++) {
  const c = i % 10, r = Math.floor(i / 10), x = 96 + c * 104, y = 150 + r * 154;
  const foto = i % 6 === 0;
  cel += `<div class="a" style="left:${x}px;top:${y}px;width:92px;height:136px;border-radius:6px;${foto ? `background:url(${F(fotos[(i / 6) % fotos.length])}) center/cover` : `border:3px solid ${C.amarelo}`}"></div>`;
  if (!foto) cel += `<svg class="a" style="left:${x + 32}px;top:${y + 52}px" width="32" height="32"><path d="M6 2 L28 16 L6 30Z" fill="${C.amarelo}"/></svg>`;
}
fr['06-47'] = base(`
  ${cel}
  ${prov(96, 940)}
  <div class="a" style="left:1150px;top:0;width:770px;height:1080px;background:${C.amarelo}"></div>
  <div class="a" style="left:1190px;top:1026px;transform:rotate(-90deg);transform-origin:0 0;font:500 64px/1 Geist;letter-spacing:-.02em;color:${C.preto};white-space:nowrap">Treinos registrados:</div>
  <div class="a t" style="left:1236px;top:220px;font-size:395px;color:${C.preto}">47.</div>
  ${svg(G.onda.linhas({ x0: 1270, x1: 1920, y: 820, amp: 26, per: 260, n: 4, gap: 30, sw: 10, cor: C.preto }), 'left:0;top:0')}
  ${sf('SF06 · editorial modular · beat 30 · 47 registros = 47 células')}`, C.preto);

for (const [k, v] of Object.entries(fr)) fs.writeFileSync(path.join(OUT, k + '.html'), v);
console.log(Object.keys(fr).join(' '));

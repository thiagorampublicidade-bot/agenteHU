// Motor de página v13 — monta uma tela animável (1920×1080) a partir de itens em ORDEM DE LEITURA.
// Cada página expõe window.quadro(t) e window.TOTAL. Usado pelos testes v13 e pelas 99 telas.
//   itens: blocos estruturais { x, y, st, cor, html, revela?: 'baixo'|'esquerda', durRevela?, junto? }
//          e sprays (retorno de spray()/sprayAjustado()).
//   fotos: polaroids { x, y, w, h, foto, pos, rot, seed, fita } — foto '?rótulo' vira cartão de mídia a definir.
// Linha do tempo: fundo → itens na ordem do texto → fotos (uma por vez, colocadas à mão) → leitura.
const M = require('./materia.js'); const { C } = M;
const { lettering } = require('./spray/lettering.js');
const { NIVEIS, duracao } = require('./spray/niveis.js');
const { ESCRITA } = require('./spray/motor.js');

const EST = (size, ls = '-.04em') => `font-family:Archivo;font-weight:900;font-stretch:125%;font-size:${size}px;letter-spacing:${ls};line-height:.78;white-space:nowrap`;
const APOIO = (size, wg = 600, ls = '.08em') => `font-family:Archivo;font-weight:${wg};font-stretch:72%;font-size:${size}px;letter-spacing:${ls};line-height:1;white-space:nowrap`;

// geometria da tinta (centro dos traços ± raio), em px de exibição, relativa ao canvas
function caixaTinta(L) {
  const R = L.caixa * NIVEIS[L.nivel].espessura / 2; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const t of L.tracos) for (const [x, y] of t) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  return { x0: x0 - R, y0: y0 - R, x1: x1 + R, y1: y1 + R, w: x1 - x0 + 2 * R, h: y1 - y0 + 2 * R };
}
// spray posicionado pela âncora (início da linha de base)
const spray = (texto, { x, y, caixa, nivel, cor, rot = 0, seed = 5, tracking }) => {
  const L = lettering(texto, { caixa, nivel, rot, seed, tracking });
  return { texto, dur: duracao(texto), left: Math.round(x - L.ancora[0]), top: Math.round(y - L.ancora[1]), tinta: caixaTinta(L),
    spec: { ...L, params: NIVEIS[nivel], cor, seed, escala: 2 } };
};
// spray dimensionado para caber numa largura e posicionável pela caixa de tinta (moverPara)
function sprayAjustado(texto, { caixa, maxW = 1e9, nivel, cor, rot = 0, seed = 5 }) {
  let L = lettering(texto, { caixa, nivel, rot, seed }), k = caixaTinta(L);
  if (k.w > maxW) { caixa = caixa * maxW / k.w; L = lettering(texto, { caixa, nivel, rot, seed }); k = caixaTinta(L); }
  const s = { texto, dur: duracao(texto), caixa, tinta: k, spec: { ...L, params: NIVEIS[nivel], cor, seed, escala: 2 }, left: 0, top: 0 };
  s.moverPara = (x, y) => { s.left = Math.round(x - k.x0); s.top = Math.round(y - k.y0); return s; };
  return s;
}

// cartão de mídia a definir (mesma moldura da polaroid; listras neutras; rótulo legível)
const cartao = ({ w, h, rot = 0, rotulo }) => `<div style="position:absolute;left:0;top:0;width:${w + 28}px;height:${h + 60}px;transform:rotate(${rot}deg);background:#F2EFE8">
  <div style="position:absolute;left:14px;top:14px;width:${w}px;height:${h}px;background:repeating-linear-gradient(45deg,#C9C6BE 0 2px,#D9D6CE 2px 18px);display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;font-family:Archivo;font-weight:600;font-stretch:72%;font-size:30px;letter-spacing:.06em;color:#4A4A50">${rotulo.toLocaleUpperCase('pt-BR')}</div></div>`;

function pagina({ tom, itens, fotos = [], extra = '', raiz = '../../../', durMin = 0, durAlvo = 0, leitura = 1.2, passoFotos = .34, fotosAntes = false, grao }) {
  const FT = (n) => `${raiz}materiais/fotos/${n}.jpg`;
  const durBloco = .32; const VOO = .62;
  const rnd = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const mkPols = (t0) => fotos.map((f, i) => { const W = f.w + 28, H = f.h + 60; const daDir = f.x + W / 2 > 960;
    return { ...f, W, H, t0: +(t0 + i * passoFotos).toFixed(3),
      dx: daDir ? Math.round(1920 - f.x + 40 + rnd(f.seed) * 80) : -Math.round(f.x + W + 40 + rnd(f.seed) * 80),
      dy: Math.round(-70 + rnd(f.seed + 1) * 130), r0: +((10 + rnd(f.seed + 2) * 6) * (i % 2 ? -1 : 1) * (daDir ? 1 : -1)).toFixed(2) }; });
  // linha do tempo. Com durAlvo (duração do storyboard), comprime em níveis até caber:
  // intervalos menores → spray mais rápido (no máximo até a velocidade original da v13) → leitura um pouco menor.
  // Telas que já cabem ficam no nível 0, idênticas.
  const NIVEIS_T = [{ vao: .2, passo: .38, fs: 1, ler: leitura }, { vao: .1, passo: .32, fs: 1, ler: Math.min(leitura, .9) },
    { vao: .08, passo: .3, fs: .85, ler: Math.min(leitura, .85) }, { vao: .06, passo: .28, fs: .7, ler: .8 }, { vao: .05, passo: .26, fs: .58, ler: .8 }];
  const montar = (N) => {
    let t = .25, pols = [];
    if (fotosAntes && fotos.length) { pols = mkPols(t); t = pols.at(-1).t0 + VOO + .15; }
    const ests = [], sps = [];
    itens.forEach((it) => {
      if (it.spec) { const d = it.dur * N.fs; sps.push({ ...it, t0: t, durT: d / ESCRITA }); t += d + N.vao; }
      else { const d = it.durRevela ?? durBloco; ests.push({ ...it, t0: it.junto ? ests.at(-1).t0 + .1 : t, d }); if (!it.junto) t += Math.min(it.passo ?? .38, N.passo); }
    });
    const fimTexto = Math.max(t, ...sps.map((s) => s.t0 + s.durT), ...ests.map((e) => e.t0 + e.d));
    if (!fotosAntes && fotos.length) pols = mkPols(fimTexto + .05);
    // a leitura do texto acontece enquanto as fotos pousam; depois da última foto, meio segundo para assentar
    const fim = Math.max(fimTexto + N.ler, pols.length ? pols.at(-1).t0 + VOO + .5 : 0);
    return { ests, sps, pols, fim };
  };
  let nivelT = 0, m = montar(NIVEIS_T[0]);
  if (durAlvo) while (m.fim > durAlvo + .01 && nivelT < NIVEIS_T.length - 1) m = montar(NIVEIS_T[++nivelT]);
  const { ests, sps, pols, fim } = m;
  const total = Math.max(durMin, durAlvo || 0, fim);

  const blocos = ests.map((e) => `<div class="est" data-t="${e.t0.toFixed(2)}" data-d="${e.d}" data-r="${e.revela || 'baixo'}" style="position:absolute;left:${e.x}px;top:${e.y}px;${e.st || ''};color:${e.cor || 'inherit'}">${e.html}</div>`).join('');
  const telas = sps.map((s, i) => `<canvas id="sp${i}" style="position:absolute;left:${s.left}px;top:${s.top}px;width:${s.spec.largura}px;height:${s.spec.altura}px"></canvas>`).join('');
  const fotosHtml = pols.map((f, i) => `<div class="pol" id="pol${i}" style="position:absolute;left:${f.x}px;top:${f.y}px;width:${f.W}px;height:${f.H}px;visibility:hidden">`
    + (f.foto.startsWith('?') ? cartao({ w: f.w, h: f.h, rot: f.rot, rotulo: f.foto.slice(1) })
      : M.polaroid({ ...f, x: 0, y: 0, foto: FT(f.foto) }).replace('filter:drop-shadow(0 2px 3px rgba(0,0,0,.28))', '')) + '</div>').join('');
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url(${raiz}materiais/fontes/Archivo-Variable.woff2);font-weight:100 900;font-stretch:62% 125%}
*{box-sizing:border-box;margin:0}body{width:1920px;height:1080px;overflow:hidden;position:relative;background:${M.fundoConfra(tom, 3)}}
.est{will-change:clip-path,transform}.pol{will-change:transform,filter;transform-origin:50% 50%}svg{overflow:visible}
</style></head><body>${M.filtros}
${blocos}
<div id="fotos" style="position:absolute;inset:0">${fotosHtml}</div>
${telas}
${extra}
${M.graoLeve(grao ?? (tom === 'preto' ? .6 : .5))}
<script src="${raiz}design/sistema/spray/motor.js"></script>
<script>
const SPS = ${JSON.stringify(sps.map((s) => ({ spec: s.spec, t0: +s.t0.toFixed(3), dur: +s.durT.toFixed(3) })))};
const POLS = ${JSON.stringify(pols.map((f) => ({ t0: f.t0, dx: f.dx, dy: f.dy, r0: f.r0 })))};
const T = { total: ${total.toFixed(3)}, voo: ${VOO} };
const ease = (x) => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
const ultimo = SPS.map(() => -1);
const estado = (s, u) => { const e = 1 - Math.pow(1 - Math.min(Math.max(u, 0), 1), 3.2);
  const ap = u >= 1 ? (u - 1) * T.voo : 0; const acom = u >= 1 ? -s.r0 * .07 * Math.exp(-ap * 9) * Math.sin(ap * 24) : 0;
  let h = Math.min(1, Math.max(0, (1 - u) / .38)); h = h * h * (3 - 2 * h);
  return { x: s.dx * (1 - e), y: s.dy * (1 - e), r: s.r0 * (1 - e) + acom, h }; };
window.quadro = (t) => {
  // estrutura: máscara precisa (sobe da base, ou abre da esquerda), sem elástico
  document.querySelectorAll('.est').forEach((el) => { const e = ease((t - +el.dataset.t) / +el.dataset.d);
    if (el.dataset.r === 'esquerda') { el.style.clipPath = 'inset(-20% ' + ((1 - e) * 100).toFixed(2) + '% -20% -2%)'; return; }
    el.style.clipPath = 'inset(' + ((1 - e) * 145 - 45).toFixed(2) + '% -20% -20% -20%)'; el.style.transform = 'translateY(' + ((1 - e) * 26).toFixed(1) + 'px)'; });
  // spray: escrita na ordem dos traços; overspray junto; escorridos por último
  SPS.forEach((s, i) => { const p = Math.max(0, Math.min(1, (t - s.t0) / s.dur)); if (p !== ultimo[i]) { SPRAY.pintar(document.getElementById('sp' + i), s.spec, p); ultimo[i] = p; } });
  // fotos: colocadas à mão sobre a mesa — chegam erguidas, desaceleram, pousam; sombra encosta; fita colada depois
  POLS.forEach((s, i) => { const el = document.getElementById('pol' + i); const u = (t - s.t0) / T.voo;
    if (u <= 0) { el.style.visibility = 'hidden'; return; } el.style.visibility = 'visible';
    const a = estado(s, u), b = estado(s, u - (1 / 30) / T.voo); const v = Math.hypot(a.x - b.x, a.y - b.y);
    const borrao = Math.min(2.2, v * .045);
    el.style.transform = 'translate(' + a.x.toFixed(1) + 'px,' + a.y.toFixed(1) + 'px) rotate(' + a.r.toFixed(2) + 'deg) scale(' + (1 + .065 * a.h).toFixed(4) + ')';
    el.style.filter = 'drop-shadow(' + (4 + 10 * a.h).toFixed(1) + 'px ' + (2 + 26 * a.h).toFixed(1) + 'px ' + (3 + 28 * a.h).toFixed(1) + 'px rgba(0,0,0,' + (.28 - .1 * a.h).toFixed(3) + '))' + (borrao > .15 ? ' blur(' + borrao.toFixed(2) + 'px)' : '');
    el.querySelectorAll('.fita-pol').forEach((f) => { const k = Math.max(0, Math.min(1, (t - s.t0 - T.voo - .1) / .14));
      f.style.opacity = k; f.style.scale = (1.22 - .22 * (1 - Math.pow(1 - k, 2))).toFixed(3); });
  });
};
window.TOTAL = T.total; quadro(99);
</script></body></html>`;
  return { html, total, sprays: sps, nivelT };
}

module.exports = { pagina, spray, sprayAjustado, caixaTinta, EST, APOIO, C, M };

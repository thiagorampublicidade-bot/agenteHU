// Lettering em spray — texto → traços (trajetórias da lata), em px, eixo y para baixo.
// Esqueleto: fontes de traço único (materiais/fontes/esqueletos, OFL). A ordem e o sentido dos traços
// do esqueleto são a ordem e o sentido da escrita na animação.
// Personalização: inclinação, variações por letra (rotação, escala, linha de base), suavização e leve tremor do gesto.
const fs = require('fs'), path = require('path');
const { NIVEIS } = require('./niveis.js');
const DIR = path.join(__dirname, '..', '..', '..', 'materiais', 'fontes', 'esqueletos');
const CAIXA_UN = 670; // altura de caixa-alta do esqueleto (unidades da fonte)

const cache = {};
function fonte(nome) {
  if (cache[nome]) return cache[nome];
  const s = fs.readFileSync(path.join(DIR, nome + '.svg'), 'utf8'); const G = {};
  for (const m of s.matchAll(/<glyph\s([^>]*?)\/>/g)) {
    const a = m[1]; const u = (a.match(/unicode="([^"]*)"/) || [])[1]; if (u === undefined) continue;
    const ch = u.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&apos;/g, "'");
    const d = (a.match(/\sd="([^"]*)"/) || [])[1] || '';
    const tracos = d.split(/(?=M)/).map((seg) => (seg.match(/-?[\d.]+/g) || []).map(Number)).filter((n) => n.length >= 4)
      .map((n) => { const p = []; for (let i = 0; i < n.length; i += 2) p.push([n[i], n[i + 1]]); return p; });
    G[ch] = { tracos, adv: +(a.match(/horiz-adv-x="([^"]*)"/) || [])[1] || 500 };
  }
  return (cache[nome] = G);
}

// acentos e cedilha desenhados como traços extras (unidades da fonte, relativos ao centro da letra)
const ACENTOS = {
  agudo: (c) => [[[c - 40, 745], [c + 75, 870]]],
  circ: (c) => [[[c - 95, 735], [c, 840], [c + 95, 735]]],
  til: (c) => [[[c - 115, 760], [c - 60, 815], [c, 785], [c + 60, 752], [c + 115, 805]]],
  cedilha: (c) => [[[c + 10, 30], [c - 10, -55], [c + 60, -80], [c + 55, -140], [c - 45, -165]]],
};
// glifos redesenhados para leitura no lettering (o "1" do esqueleto é um traço só e se confunde com "I")
const PROPRIOS = { '1': { tracos: [[[70, 540], [175, 668], [160, 18]]], adv: 300 } };
const COMPOSTAS = { 'Á': ['A', 'agudo'], 'É': ['E', 'agudo'], 'Í': ['I', 'agudo'], 'Ó': ['O', 'agudo'], 'Ú': ['U', 'agudo'], 'Â': ['A', 'circ'], 'Ê': ['E', 'circ'], 'Ô': ['O', 'circ'], 'Ã': ['A', 'til'], 'Õ': ['O', 'til'], 'Ç': ['C', 'cedilha'] };

const rng = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// Catmull-Rom: suaviza o traço do esqueleto (que é poligonal) sem perder a passagem pelos pontos
function suavizar(p, passo) {
  if (p.length < 3) { // segmento simples: só reamostra
    const out = []; const [a, b] = [p[0], p[p.length - 1]]; const n = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / passo));
    for (let i = 0; i <= n; i++) out.push([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); return out;
  }
  const out = [], P = [p[0], ...p, p[p.length - 1]];
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    const n = Math.max(1, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / passo));
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((j) => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); }
  }
  out.push(p[p.length - 1]); return out;
}

/**
 * texto → { tracos: [[[x,y],...],...], largura, altura, caixa, nivel }
 * opcoes: caixa (px, altura das maiúsculas), nivel ('clean'|'expressive'|'hero'), seed, rot (graus, palavra inteira),
 *         esqueleto (sobrepõe o do nível), tracking (1 = natural), inclinacao (sobrepõe o nível)
 */
// perfis horizontais de uma letra (faixas de 60 unidades de altura): x mínimo e máximo da tinta em cada faixa
function perfis(ts) {
  const esq = {}, dir = {};
  for (const t of ts) for (let i = 0; i < t.length; i++) {
    const a = t[i], b = t[i + 1] || a, n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 20));
    for (let j = 0; j <= n; j++) { const px = a[0] + (b[0] - a[0]) * j / n, py = a[1] + (b[1] - a[1]) * j / n, f = Math.floor(py / 60);
      esq[f] = Math.min(esq[f] ?? 1e9, px); dir[f] = Math.max(dir[f] ?? -1e9, px); }
  }
  return { esq, dir };
}

function lettering(texto, o = {}) {
  const N = NIVEIS[o.nivel || 'clean'];
  const G = fonte(o.esqueleto || N.esqueleto);
  const k = (o.caixa || 120) / CAIXA_UN, g = rng(o.seed || 7), ges = N.gesto;
  const incl = Math.tan(((o.inclinacao ?? N.inclinacao) * Math.PI) / 180);
  const tracking = o.tracking ?? 1;
  const tracos = [], semGota = []; let x = 0, dirAnt = null;
  // espaçamento por colisão: hastes vizinhas (ex.: I + N) não podem encostar com o traço grosso do spray.
  // Só abre espaço onde os perfis se tocariam; o resto do espaçamento do esqueleto é mantido.
  const vaoMin = N.espessura * CAIXA_UN * 1.15 / (tracking || 1);
  for (const ch of texto.toLocaleUpperCase('pt-BR')) {
    const comp = COMPOSTAS[ch]; const base = PROPRIOS[ch] || G[comp ? comp[0] : ch] || G[ch];
    if (!base || ch === ' ') { x += (G[' ']?.adv || 300) * .8; dirAnt = null; continue; }
    let ts = base.tracos.map((t) => t.map((p) => [...p]));
    if (comp) ts = ts.concat(ACENTOS[comp[1]](base.adv / 2));
    const { esq, dir } = perfis(ts);
    if (dirAnt) for (const b in esq) if (dirAnt[b] !== undefined) x = Math.max(x, dirAnt[b] - esq[b] + vaoMin);
    dirAnt = {}; for (const b in dir) dirAnt[b] = dir[b] + x;
    // variações de desenho por letra
    const rot = (g() - .5) * 6 * ges * Math.PI / 180, esc = 1 + (g() - .5) * .1 * ges, dy = (g() - .5) * 40 * ges, cx = base.adv / 2, cy = CAIXA_UN / 2;
    const nBase = base.tracos.length;
    for (const [ti, t] of ts.entries()) {
      // gota sob C/G lê como cedilha, sob O vira Q; S e U também mudam de leitura. Acentos e cedilha não escorrem
      if ('CÇGOQSU'.includes(ch) || ti >= nBase) semGota.push(tracos.length);
      const pts = t.map(([px, py]) => { const ux = (px - cx) * esc, uy = (py - cy) * esc;
        return [cx + ux * Math.cos(rot) - uy * Math.sin(rot) + x, cy + ux * Math.sin(rot) + uy * Math.cos(rot) + dy]; });
      tracos.push(pts);
    }
    x += base.adv * tracking;
  }
  // para px (y para baixo), inclinação, rotação da palavra, suavização e tremor do gesto
  const rw = ((o.rot || 0) * Math.PI) / 180;
  let saida = tracos.map((t) => t.map(([ux, uy]) => { const X = ux * k + uy * k * incl, Y = (CAIXA_UN - uy) * k;
    return [X * Math.cos(rw) - Y * Math.sin(rw), X * Math.sin(rw) + Y * Math.cos(rw)]; }));
  const passo = (o.caixa || 120) * .02;
  saida = saida.map((t, i) => { const s = suavizar(t, passo); const fase = g() * 6.28, amp = (o.caixa || 120) * .006 * ges;
    return s.map(([px, py], j) => [px + Math.sin(j * .09 + fase) * amp, py + Math.cos(j * .07 + fase) * amp]); });
  // normaliza para começar em (0,0) com folga para overspray/escorridos
  const xs = saida.flat().map((p) => p[0]), ys = saida.flat().map((p) => p[1]);
  const R = (o.caixa || 120) * N.espessura / 2, folga = R * (2.2 + N.dispersao * 2);
  const x0 = Math.min(...xs) - folga, y0 = Math.min(...ys) - folga;
  saida = saida.map((t) => t.map(([px, py]) => [+(px - x0).toFixed(2), +(py - y0).toFixed(2)]));
  // âncora: início da linha de base da primeira letra, nas coordenadas do asset (para posicionar na composição)
  const cx0 = -(o.caixa || 120) * Math.sin(rw), cy0 = (o.caixa || 120) * Math.cos(rw);
  return { ancora: [+(cx0 - x0).toFixed(1), +(cy0 - y0).toFixed(1)], tracos: saida, largura: Math.ceil(Math.max(...xs) - x0 + folga), altura: Math.ceil(Math.max(...ys) - y0 + folga + R * 6), caixa: o.caixa || 120, nivel: o.nivel || 'clean', origem: [x0, y0], semGota };
}

module.exports = { lettering, fonte };

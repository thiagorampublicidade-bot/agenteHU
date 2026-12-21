// Testes v13 — grafite em spray realista (protocolo da direção de arte, item 18).
// Gera, para cada teste, uma página animável: quadro(t) posiciona tudo no instante t (s).
// Saída: previews/v13/ (fora do git: contém fotos). Renderização: design/render-testes-v13.js
const fs = require('fs'), path = require('path');
const M = require('./sistema/materia.js'); const { C } = M;
const { lettering } = require('./sistema/spray/lettering.js');
const { NIVEIS, CORES, duracao } = require('./sistema/spray/niveis.js');
const { ESCRITA } = require('./sistema/spray/motor.js');
const RAIZ = path.join(__dirname, '..'), OUT = path.join(RAIZ, 'previews', 'v13'), HT = path.join(OUT, 'html');
fs.mkdirSync(HT, { recursive: true });
const R = '../../../', FT = (n) => `${R}materiais/fotos/${n}.jpg`;

// tipografia estrutural e complementar (mesma família; o contraste com o spray vem do comportamento, não de efeitos)
const EST = (size, ls = '-.04em') => `font-family:Archivo;font-weight:900;font-stretch:125%;font-size:${size}px;letter-spacing:${ls};line-height:.78;white-space:nowrap`;
const APOIO = (size, wg = 600, ls = '.08em') => `font-family:Archivo;font-weight:${wg};font-stretch:72%;font-size:${size}px;letter-spacing:${ls};line-height:1;white-space:nowrap`;

// spray: texto → spec do motor + posição (âncora = início da linha de base)
const spray = (texto, { x, y, caixa, nivel, cor, rot = 0, seed = 5, tracking }) => {
  const L = lettering(texto, { caixa, nivel, rot, seed, tracking });
  return { texto, dur: duracao(texto), left: Math.round(x - L.ancora[0]), top: Math.round(y - L.ancora[1]),
    spec: { ...L, params: NIVEIS[nivel], cor, seed, escala: 2 } };
};

function pagina({ nome, tom, itens, fotos = '', extra = '' }) {
  // linha do tempo em ORDEM DE LEITURA: cada item (bloco estrutural ou spray) entra na sequência do texto
  const durBloco = .32; let t = .25; const ests = [], sps = [];
  itens.forEach((it) => {
    if (it.spec) { const dur = it.dur / ESCRITA; sps.push({ ...it, t0: t, durT: dur }); t += it.dur + .2; }
    else { ests.push({ ...it, t0: t }); t += .38; }
  });
  const fimSpray = Math.max(0, ...sps.map((s) => s.t0 + s.durT));
  const tFotos = Math.max(t, fimSpray) + .05, total = tFotos + .5 + 1.2;
  const blocos = ests.map((e) => `<div class="est" data-t="${e.t0.toFixed(2)}" style="position:absolute;left:${e.x}px;top:${e.y}px;${e.st};color:${e.cor}">${e.html}</div>`).join('');
  const telas = sps.map((s, i) => `<canvas class="sp" id="sp${i}" style="position:absolute;left:${s.left}px;top:${s.top}px;width:${s.spec.largura}px;height:${s.spec.altura}px"></canvas>`).join('');
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url(${R}materiais/fontes/Archivo-Variable.woff2);font-weight:100 900;font-stretch:62% 125%}
*{box-sizing:border-box;margin:0}body{width:1920px;height:1080px;overflow:hidden;position:relative;background:${M.fundoConfra(tom, 3)}}
.est{will-change:clip-path,transform}.foto{position:absolute;inset:0}
</style></head><body>${M.filtros}
${blocos}
<div id="fotos" class="foto">${fotos}</div>
${telas}
${extra}
${M.graoLeve(tom === 'preto' ? .6 : .5)}
<script src="${R}design/sistema/spray/motor.js"></script>
<script>
const SPS = ${JSON.stringify(sps.map((s) => ({ spec: s.spec, t0: +s.t0.toFixed(3), dur: +s.durT.toFixed(3) })))};
const T = { tFotos: ${tFotos.toFixed(3)}, total: ${total.toFixed(3)}, durBloco: ${durBloco} };
const ease = (x) => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
const ultimo = SPS.map(() => -1);
window.quadro = (t) => {
  // estrutura: máscara que sobe, movimento curto e preciso
  document.querySelectorAll('.est').forEach((el) => { const e = ease((t - +el.dataset.t) / T.durBloco);
    el.style.clipPath = 'inset(' + ((1 - e) * 100).toFixed(2) + '% -20% -20% -20%)'; el.style.transform = 'translateY(' + ((1 - e) * 26).toFixed(1) + 'px)'; });
  // spray: a escrita acontece na ordem dos traços; overspray junto, escorridos por último
  SPS.forEach((s, i) => { const p = Math.max(0, Math.min(1, (t - s.t0) / s.dur)); if (p !== ultimo[i]) { SPRAY.pintar(document.getElementById('sp' + i), s.spec, p); ultimo[i] = p; } });
  // fotos: deslizam e assentam
  const f = ease((t - T.tFotos) / .45); const fo = document.getElementById('fotos');
  fo.style.transform = 'translate(' + ((1 - f) * 90).toFixed(1) + 'px,' + ((1 - f) * 18).toFixed(1) + 'px)'; fo.style.opacity = Math.min(1, (t - T.tFotos) / .12);
};
window.TOTAL = T.total; quadro(99);
</script></body></html>`;
  fs.writeFileSync(path.join(HT, nome + '.html'), html);
  return { nome, total, recorte: sps[0] };
}

const testes = [];

// TESTE 01 — amarelo · estrutural preta · grafite branco acompanhando a base do 10 (quase todo sobre o preto)
testes.push(pagina({
  nome: 'teste-01-amarelo', tom: 'amarelo',
  itens: [{ x: 96, y: 120, st: EST(820, '-.075em'), cor: C.preto, html: '10' },
  spray('VITÓRIAS,', { x: 186, y: 698, caixa: 150, nivel: 'expressive', cor: CORES.branco, rot: -2, seed: 31 })],
  fotos: M.polaroid({ x: 1330, y: 150, w: 470, h: 314, foto: FT('comemoracao'), pos: '55% 42%', rot: -4, seed: 31, fita: { x: 190, w: 120, rot: 3 } })
    + M.polaroid({ x: 1400, y: 590, w: 380, h: 254, foto: FT('equipe-central-volei'), pos: '50% 35%', rot: 5, seed: 32 }),
}));

// TESTE 02 — preto · ordem de leitura: QUANTOS (spray) → TREINOS → A GENTE FEZ? ("?" no fim da frase)
testes.push(pagina({
  nome: 'teste-02-preto', tom: 'preto',
  itens: [
    spray('QUANTOS', { x: 236, y: 478, caixa: 176, nivel: 'expressive', cor: CORES.amarelo, rot: -6, seed: 12 }),
    { x: 236, y: 520, st: EST(214), cor: C.off, html: 'TREINOS' },
    { x: 990, y: 700, st: APOIO(84) + ';display:flex;align-items:baseline', cor: C.off,
      html: `A GENTE FEZ<span style="${EST(150, 0)};color:${C.amarelo};margin-left:16px">?</span>` },
  ],
}));

// TESTE 03 — off-white · estrutural preta inteira e legível · grafite preto (hero) protagonista sobre o papel
testes.push(pagina({
  nome: 'teste-03-offwhite', tom: 'papel',
  itens: [
    { x: 154, y: 236, st: APOIO(58), cor: C.preto, html: 'UM ANO DE ECHO VÔLEI,' },
    { x: 146, y: 330, st: EST(156), cor: C.preto, html: 'QUE COMEÇOU' },
    spray('NO DIA 1.', { x: 420, y: 850, caixa: 220, nivel: 'hero', cor: CORES.preto, rot: -6, seed: 23 }),
  ],
}));

fs.writeFileSync(path.join(OUT, 'testes.json'), JSON.stringify(testes.map((t) => ({ nome: t.nome, total: t.total,
  recorte: { x: t.recorte.left, y: t.recorte.top, w: t.recorte.spec.largura, h: t.recorte.spec.altura } }))));
console.log(testes.map((t) => `${t.nome} ${t.total.toFixed(2)}s`).join('\n'));

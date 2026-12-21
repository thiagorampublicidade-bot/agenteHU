// Testes v13 — grafite em spray realista (protocolo da direção de arte, item 18).
// Usa o motor de página compartilhado (sistema/cena.js). Saída: previews/v13/ (fora do git: contém fotos).
// Renderização: design/render-testes-v13.js
const fs = require('fs'), path = require('path');
const { pagina, spray, EST, APOIO, C } = require('./sistema/cena.js');
const { CORES } = require('./sistema/spray/niveis.js');
const OUT = path.join(__dirname, '..', 'previews', 'v13'), HT = path.join(OUT, 'html');
fs.mkdirSync(HT, { recursive: true });

const testes = [];
const teste = (nome, o) => { const p = pagina(o); fs.writeFileSync(path.join(HT, nome + '.html'), p.html); testes.push({ nome, total: p.total, recorte: p.sprays[0] }); };

// TESTE 01 — amarelo · estrutural preta · grafite branco acompanhando a base do 10 (quase todo sobre o preto)
teste('teste-01-amarelo', { tom: 'amarelo',
  itens: [{ x: 96, y: 120, st: EST(820, '-.075em'), cor: C.preto, html: '10' },
    spray('VITÓRIAS,', { x: 186, y: 698, caixa: 139, nivel: 'expressive', cor: CORES.branco, rot: -2, seed: 31 })],
  fotos: [
    { x: 1330, y: 150, w: 470, h: 314, foto: 'comemoracao', pos: '55% 42%', rot: -4, seed: 31, fita: { x: 190, w: 120, rot: 3 } },
    { x: 1400, y: 590, w: 380, h: 254, foto: 'equipe-central-volei', pos: '50% 35%', rot: 5, seed: 32 },
  ] });

// TESTE 02 — preto · ordem de leitura: QUANTOS (spray) → TREINOS → A GENTE FEZ? ("?" no fim da frase)
teste('teste-02-preto', { tom: 'preto', itens: [
  spray('QUANTOS', { x: 236, y: 478, caixa: 171, nivel: 'expressive', cor: CORES.amarelo, rot: -6, seed: 12 }),
  { x: 236, y: 520, st: EST(214), cor: C.off, html: 'TREINOS' },
  { x: 990, y: 700, st: APOIO(84) + ';display:flex;align-items:baseline', cor: C.off,
    html: `A GENTE FEZ<span style="${EST(150, 0)};color:${C.amarelo};margin-left:16px">?</span>` },
] });

// TESTE 03 — off-white · estrutural preta inteira e legível · grafite preto (hero) protagonista sobre o papel
teste('teste-03-offwhite', { tom: 'papel', itens: [
  { x: 154, y: 236, st: APOIO(58), cor: C.preto, html: 'UM ANO DE ECHO VÔLEI,' },
  { x: 146, y: 330, st: EST(156), cor: C.preto, html: 'QUE COMEÇOU' },
  spray('NO DIA 1.', { x: 420, y: 850, caixa: 211, nivel: 'hero', cor: CORES.preto, rot: -6, seed: 23 }),
] });

fs.writeFileSync(path.join(OUT, 'testes.json'), JSON.stringify(testes.map((t) => ({ nome: t.nome, total: t.total,
  recorte: { x: t.recorte.left, y: t.recorte.top, w: t.recorte.spec.largura, h: t.recorte.spec.altura } }))));
console.log(testes.map((t) => `${t.nome} ${t.total.toFixed(2)}s`).join('\n'));

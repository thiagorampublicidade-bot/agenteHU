// Aplica o sistema v13 às telas do storyboard: tipografia estrutural + lettering em spray (Clean / Expressive / Hero),
// contraste sem sombra, modelos de layout A–F, ordem de leitura e fotos colocadas à mão.
// Saída: previews/v13/cenas/ (fora do git: contém fotos) + docs/cenas-v13.md. Render: design/render-cenas-v13.js
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const { pagina, spray, sprayAjustado, EST, APOIO, C, M } = require('./sistema/cena.js');
const { CORES } = require('./sistema/spray/niveis.js');
const SB = require('./storyboard.js');
const RAIZ = path.join(__dirname, '..'), OUT = path.join(RAIZ, 'previews', 'v13', 'cenas'), HT = path.join(OUT, 'html');
fs.rmSync(HT, { recursive: true, force: true }); fs.mkdirSync(HT, { recursive: true });

// ---------- 1. fidelidade ao roteiro (o texto em tela vem só do storyboard, que é conferido aqui) ----------
const roteiro = {};
for (const l of fs.readFileSync(path.join(RAIZ, 'docs', 'roteiro-cliente.md'), 'utf8').split('\n')) { const m = l.match(/^(\d+)\. (.+)$/); if (m) roteiro[+m[1]] = m[2]; }
const norm = (s) => s.replace(/\|/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const porBloco = {}; for (const sc of SB) if (sc.b) (porBloco[sc.b] ||= []).push(sc.p.map((x) => x.slice(2)).join(' '));
for (let b = 1; b <= 60; b++) if (norm((porBloco[b] || []).join(' ')) !== norm(roteiro[b] || '')) { console.error('TEXTO DIVERGENTE no bloco', b); process.exit(1); }
console.log('textos: 60/60 blocos idênticos ao roteiro');

const up = (s) => s.toLocaleUpperCase('pt-BR');
// duração de leitura do storyboard aprovado (mesma fórmula de build-storyboard.js); a cena só cresce se a animação pedir
const palavras = (sc) => sc.p.map((x) => x.slice(2)).join(' ').replace(/\|/g, ' ').split(/\s+/).filter(Boolean).length;
SB.forEach((sc, i) => { sc.id = 'C' + String(i + 1).padStart(2, '0'); sc.idx = i;
  const w = palavras(sc), temNum = sc.p.some((x) => x.startsWith('n:'));
  sc.dur = sc.s ?? (sc.ref ? 3.5 : Math.min(5, Math.max(w <= 3 ? 1.8 : 2.4, 1.3 + w * .3) + (temNum ? .6 : 0))); });

// ---------- 2. níveis de grafite (Clean ~50% · Expressive ~35% · Hero ~15%) ----------
const HERO = new Set(['FAMÍLIA.', 'SEM PARAR.', 'E O RESULTADO?', 'MAS FOI O PRIMEIRO.', 'O DE CAMPEÃO VEM.', 'COMPETIÇÃO.', 'ECHO SOCIAL.', 'NO DIA 1.', 'COMEÇA AGORA.', 'ECHO.']);
const EXPRESSIVE = new Set([
  // palavras prioritárias da direção de arte
  'DE DATAS.', 'É NOSSO.', 'CONTINUAR CRESCENDO.', 'TORNEIO.', 'SEMPRE.', 'PARA VOCÊS.', 'DE INCLUSÃO.', 'É IMPORTANTE.', 'DO TIME.', 'COM O TIME.', 'VIROU MEMÓRIA.', 'VIROU HISTÓRIA.', 'VIROU LIÇÃO.',
  // perguntas
  'QUANTOS', 'QUANTO TEMPO', 'QUEM', 'QUANTOS AMISTOSOS', 'E O QUE', 'E A EVOLUÇÃO?',
  // impacto
  'VITÓRIAS,', 'TREINOS.', 'HORAS.', 'SEU.', 'A GENTE TE QUER AQUI!', 'NÓS, MULHERES.']);
const nivelDe = (g) => HERO.has(g) ? 'hero' : EXPRESSIVE.has(g) ? 'expressive' : 'clean';
const CAIXA = { clean: 112, expressive: 150, hero: 190 };

// cores sem sombra: preto → estrutura off-white, número amarelo, spray amarelo (branco quando há número amarelo);
// amarelo → tudo preto (spray preto); papel → tudo preto (spray preto)
const paleta = (tom, temNum) => tom === 'preto' ? { e: C.off, n: C.amarelo, a: C.off, g: temNum ? CORES.branco : CORES.amarelo }
  : { e: C.preto, n: C.preto, a: C.preto, g: CORES.preto };

// ---------- 3. medição real da tipografia (Archivo no navegador) ----------
async function medir(textos) {
  const b = await chromium.launch(); const p = await b.newPage();
  const arq = path.join(HT, '_medir.html');
  fs.writeFileSync(arq, `<!doctype html><style>@font-face{font-family:Archivo;src:url(../../../../materiais/fontes/Archivo-Variable.woff2);font-weight:100 900;font-stretch:62% 125%}</style><body></body>`);
  await p.goto('file://' + arq);
  const r = await p.evaluate(async ({ textos, est, apoio }) => {
    await document.fonts.load('900 100px Archivo'); await document.fonts.ready; const o = {};
    for (const [k, t] of textos) { const s = document.createElement('span'); s.style.cssText = (k === 'a' ? apoio : est) + ';position:absolute'; s.textContent = t; document.body.appendChild(s); o[k + '|' + t] = s.getBoundingClientRect().width; s.remove(); }
    return o;
  }, { textos, est: EST(100), apoio: APOIO(100) });
  await b.close(); fs.rmSync(arq); return r;
}

// ---------- 4. composição ----------
const FOTOS1 = [{ x: 1300, y: 290, w: 460, h: 320, rot: 3 }];
const FOTOS2 = [{ x: 1170, y: 120, w: 500, h: 330, rot: 4 }, { x: 1330, y: 560, w: 380, h: 300, rot: -5 }];
const posFotos = (n, lado) => { const P = n === 1 ? FOTOS1 : n === 2 ? FOTOS2 : []; return lado === 'e' ? P.map((p) => ({ ...p, x: 1920 - p.x - p.w - 28, rot: -p.rot })) : P; };
const MOSAICO = { fotos: ['amistoso-grupo-grande', 'amistoso-2025-12-03', 'equipe-central-volei', 'levantamento', 'treino-2026-01-31', 'amistoso-2026-12-03'],
  pos: [[1080, 70, 300, 200, -5], [1430, 110, 260, 330, 4], [1120, 360, 330, 220, 3], [1500, 520, 250, 300, -4], [1090, 660, 340, 220, -2], [1460, 840, 300, 150, 5]] };

// largura estimada de uma linha nova (soma das palavras medidas + espaços)
const larguraPalavras = (l, med) => l.split(' ').reduce((a, w) => a + med['e|' + w], 0) + med.espaco * (l.split(' ').length - 1);
// melhor partição em n linhas (até 4) para maximizar o corpo, respeitando a ordem das palavras
function requebrar(linhas0, med, W, capDe) {
  // divide só dentro das linhas originais (as quebras do storyboard são mantidas), no máximo 3 linhas no total
  const divisoes = (l) => { const ws = l.split(' '); const r = [[l]]; for (let i = 1; i < ws.length; i++) { r.push([ws.slice(0, i).join(' '), ws.slice(i).join(' ')]);
    for (let j = i + 1; j < ws.length; j++) r.push([ws.slice(0, i).join(' '), ws.slice(i, j).join(' '), ws.slice(j).join(' ')]); } return r; };
  let combos = [[]]; for (const l of linhas0) combos = combos.flatMap((c) => divisoes(l).map((d) => [...c, ...d]));
  combos = combos.filter((c) => c.length > linhas0.length && c.length <= 3);
  const porN = {};
  for (const ls of combos) { const sz = Math.min(capDe(ls.length), (W * .98) / (Math.max(...ls.map((l) => larguraPalavras(l, med))) / 100)); if (!porN[ls.length] || sz > porN[ls.length][1]) porN[ls.length] = [ls, sz]; }
  const op = Object.values(porN); if (!op.length) return null;
  // menos linhas vence quando o corpo fica a até 8% do maior possível (evita frase picotada)
  const topo = Math.max(...op.map((x) => x[1])); return op.sort((x, y) => x[0].length - y[0].length).find((x) => x[1] >= topo * .92)[0];
}

function compor(sc, med) {
  const tom = sc.f, temNum = sc.p.some((x) => x[0] === 'n'); const cor = paleta(tom, temNum);
  const seed = sc.idx * 13 + 7;
  const fotos = (sc.fotos || []).slice(); const temFoto = fotos.length || sc.mosaico;
  const ladoFoto = sc.al === 'd' ? 'e' : 'd';
  const W = sc.mosaico || fotos.length > 1 ? 940 : fotos.length === 1 ? 1080 : 1620; const x0 = temFoto && ladoFoto === 'e' ? 1920 - 150 - W : 150;
  const al = sc.al || 'e';
  const xAl = (w) => al === 'c' ? x0 + (W - w) / 2 : al === 'd' ? x0 + W - w : x0;
  const tipos = sc.p.map((x) => x[0]).join('');
  const soGrafite = tipos === 'g';
  const gIdx = tipos.indexOf('g');
  // modelo: E (só grafite) · F (com fotos) · C (número + grafite lado a lado) · B (grafite tocando a estrutura) · D (diagonal) · A (só estrutura)
  let modelo = soGrafite ? 'E' : temFoto ? 'F' : gIdx < 0 ? 'A' : temNum ? 'C' : (gIdx === tipos.length - 1 && al !== 'c' && sc.idx % 2) ? 'D' : 'B';

  // peças com geometria
  const pecas = sc.p.map((x, i) => {
    const k = x[0], s = up(x.slice(2));
    if (k === 'e') { let linhas = s.split('|');
      const capDe = (n) => sc.nomes ? 112 : n > 2 ? 150 : 196;
      const szDe = (ls) => Math.floor(Math.min(capDe(ls.length), (W * .98) / (Math.max(...ls.map((l) => med['e|' + l] ?? larguraPalavras(l, med))) / 100)));
      // quebra de linha automática (só quebra, o texto não muda) quando a linha longa deixa a estrutura pequena
      if (!sc.nomes && szDe(linhas) < 120) { const melhor = requebrar(linhas, med, W, capDe); if (melhor && szDe(melhor) > szDe(linhas) * 1.12) linhas = melhor; }
      const sz = szDe(linhas); const w100 = Math.max(...linhas.map((l) => med['e|' + l] ?? larguraPalavras(l, med)));
      return { k, linhas, sz, ws: linhas.map((l) => (med['e|' + l] ?? larguraPalavras(l, med)) * sz / 100), lh: sz * .78, gapL: sz * .16, h: linhas.length * sz * .78 + (linhas.length - 1) * sz * .16 }; }
    if (k === 'n') { const w100 = med['e|' + s]; const sz = Math.floor(Math.min(temFoto ? 440 : 560, (W * .98) / (w100 / 100))); return { k, s, sz, w: w100 * sz / 100, h: sz * .78 }; }
    if (k === 'a') { const w100 = med['a|' + s]; const sz = Math.floor(Math.min(62, (W * .98) / (w100 / 100))); return { k, s, sz, w: w100 * sz / 100, h: sz }; }
    const nivel = nivelDe(s); const rotBase = { clean: -3, expressive: -5, hero: -6.5 }[nivel] - (seed % 3) * .6;
    const rot = modelo === 'D' ? rotBase - 3 : modelo === 'E' ? -6 : rotBase;
    const caixa = CAIXA[nivel] * (modelo === 'E' ? 1.35 : 1);
    const sp = sprayAjustado(s, { caixa, maxW: modelo === 'D' ? W * .8 : W, nivel, cor: cor.g, rot, seed: seed + i });
    return { k, s, nivel, sp, w: sp.tinta.w, h: sp.tinta.h };
  });

  const itens = [];
  const bloco = (x, y, st, c, html) => itens.push({ x: Math.round(x), y: Math.round(y), st, cor: c, html });
  const gap = 30;
  // modelo C: número e grafite lado a lado, se couber
  const iN = pecas.findIndex((p) => p.k === 'n'), iG = pecas.findIndex((p) => p.k === 'g');
  const lado = modelo === 'C' && iN >= 0 && iG === iN + 1 && pecas[iN].w + 40 + pecas[iG].w <= W;
  if (modelo === 'C' && !lado) modelo = 'B';
  // altura total da pilha
  const alturas = pecas.map((p, i) => (lado && i === iG) ? 0 : (lado && i === iN) ? Math.max(p.h, pecas[iG].h * .7 + p.h * .3) : p.h);
  const gaps = pecas.map((p, i) => i === 0 || (lado && i === iG) ? 0 : (p.k === 'g' || pecas[i - 1].k === 'g') ? 14 : gap);
  const H = alturas.reduce((a, b) => a + b, 0) + gaps.reduce((a, b) => a + b, 0);
  let y = (1080 - H) / 2 - 8;
  pecas.forEach((p, i) => {
    y += gaps[i];
    if (p.k === 'e') p.linhas.forEach((l, j) => { bloco(xAl(p.ws[j]), y + j * (p.lh + p.gapL), EST(p.sz, '-.04em'), cor.e, l); });
    else if (p.k === 'a') bloco(xAl(p.w), y, APOIO(p.sz), cor.a, p.s);
    else if (p.k === 'n') {
      const rowW = lado ? p.w + 40 + pecas[iG].w : p.w; const xr = xAl(rowW);
      bloco(xr, y, EST(p.sz, '-.04em'), cor.n, p.s);
      if (lado) { const g = pecas[iG]; g.sp.moverPara(xr + p.w + 40, y + p.h - g.h * .92); }
    } else if (!(lado && i === iG)) {
      let x = xAl(p.w);
      if (modelo === 'D') x = al === 'd' ? x0 + W - p.w - W * .16 : x0 + W * .16;
      if (modelo === 'E') x = x0 + (W - p.w) / 2;
      p.sp.moverPara(x, y);
    }
    if (p.k === 'g') itens.push(p.sp);
    y += alturas[i];
  });

  // fotos
  let fts = [], passoFotos = .34, fotosAntes = false;
  if (sc.mosaico) { fts = MOSAICO.pos.map(([x, yy, w, h, r], i) => ({ x, y: yy, w, h, rot: r, foto: MOSAICO.fotos[i], seed: 90 + i, pos: '50% 40%' })); passoFotos = .14; }
  else fts = posFotos(fotos.length, ladoFoto).map((p, i) => ({ ...p, foto: fotos[i], seed: seed + 50 + i, pos: '50% 40%', fita: i === 0 ? { x: p.w / 2 - 50, w: 110, rot: -3 } : null }));
  return { tom, itens, fotos: fts, passoFotos, fotosAntes, modelo, niveis: pecas.filter((p) => p.k === 'g').map((p) => p.nivel) };
}

// ---------- 5. telas especiais (styleframes aprovados, testes aprovados, flipbook, escudo) ----------
const especiais = {
  '01-pergunta': () => ({ tom: 'preto', modelo: 'B', niveis: ['expressive'], itens: [
    spray('QUANTOS', { x: 236, y: 478, caixa: 171, nivel: 'expressive', cor: CORES.amarelo, rot: -6, seed: 12 }),
    { x: 236, y: 520, st: EST(214), cor: C.off, html: 'TREINOS' },
    { x: 990, y: 700, st: APOIO(84) + ';display:flex;align-items:baseline', cor: C.off, html: `A GENTE FEZ<span style="${EST(150, 0)};color:${C.amarelo};margin-left:16px">?</span>` }] }),
  '02-72': () => { const t72 = M.tally({ x: 4, y: 8, h: 26, n: 72, gap: 9, grupoGap: 20, seed: 12, cor: C.cinza, sw: 3.5 });
    return { tom: 'preto', modelo: 'B', niveis: ['expressive'], itens: [
      { x: 128, y: 150, st: EST(600), cor: C.amarelo, html: '72' },
      sprayAjustado('TREINOS.', { caixa: 160, nivel: 'expressive', cor: CORES.branco, rot: -5, seed: 72 }).moverPara(150, 642),
      { x: 140, y: 946, st: `width:${Math.ceil(t72.largura) + 10}px;height:44px;opacity:.55`, html: `<svg width="${Math.ceil(t72.largura) + 10}" height="44">${t72.svg}</svg>`, revela: 'esquerda', durRevela: 1.0 }],
      fotos: [{ x: 1240, y: 150, w: 520, h: 334, foto: 'treino-2026-01-31', pos: '50% 45%', rot: 4, seed: 21, fita: { x: 210, w: 130, rot: -4 } },
        { x: 1400, y: 560, w: 260, h: 326, foto: 'treino-2025-12-23', pos: '50% 40%', rot: -5, seed: 22 }] }; },
  '03-10': () => ({ tom: 'amarelo', modelo: 'A', niveis: ['expressive'], itens: [
    { x: 96, y: 120, st: EST(820, '-.075em'), cor: C.preto, html: '10' },
    spray('VITÓRIAS,', { x: 186, y: 698, caixa: 139, nivel: 'expressive', cor: CORES.branco, rot: -2, seed: 31 })],
    fotos: [{ x: 1330, y: 150, w: 470, h: 314, foto: 'comemoracao', pos: '55% 42%', rot: -4, seed: 31, fita: { x: 190, w: 120, rot: 3 } },
      { x: 1400, y: 590, w: 380, h: 254, foto: 'equipe-central-volei', pos: '50% 35%', rot: 5, seed: 32 }] }),
  '04-5': () => { const cinco = (c, clip) => `<div style="position:absolute;inset:0;clip-path:${clip}"><div style="position:absolute;left:435px;top:226px;width:700px;text-align:center;${EST(680, 0)};color:${c}">5</div></div>`;
    return { tom: 'papel', modelo: 'B', niveis: ['clean'], itens: [
      { x: 0, y: 0, st: 'width:1920px;height:1080px', html: `<div style="position:absolute;left:785px;top:170px;width:620px;height:740px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.2))">${M.papel({ x: 0, y: 0, w: 620, h: 740, cor: C.preto, seed: 42, lados: 'te', amp: 6 })}</div>`
        + cinco(C.preto, 'polygon(0 0, 785px 0, 785px 1080px, 0 1080px)') + cinco(C.off, 'polygon(785px 0, 1920px 0, 1920px 1080px, 785px 1080px)') },
      sprayAjustado('EMPATES', { caixa: 110, maxW: 520, nivel: 'clean', cor: CORES.amarelo, rot: -5, seed: 45 }).moverPara(840, 770)] }; },
  '05-9': () => ({ tom: 'preto', modelo: 'C', niveis: ['clean'], itens: [
    sprayAjustado('E', { caixa: 210, nivel: 'clean', cor: CORES.amarelo, rot: -6, seed: 9 }).moverPara(430, 470),
    { x: 680, y: 250, st: EST(600, 0), cor: C.off, html: '9' },
    { x: 1106, y: 666, st: APOIO(78, 500, '.1em'), cor: C.off, html: 'DERROTAS.' }] }),
  '06-47': () => ({ tom: 'preto', modelo: 'D', niveis: ['clean'], passoFotos: .14, itens: [
    sprayAjustado('TREINOS', { caixa: 128, maxW: 560, nivel: 'clean', cor: CORES.branco, rot: -6, seed: 47 }).moverPara(1262, 236),
    { x: 1276, y: 410, st: APOIO(62), cor: C.off, html: 'REGISTRADOS:' },
    { x: 1262, y: 510, st: EST(300), cor: C.amarelo, html: '47.' }],
    fotos: [['amistoso-grupo-grande', 120, 110, 400, 266, -5], ['amistoso-2025-12-03', 540, 78, 230, 300, 4], ['equipe-central-volei', 790, 190, 380, 253, -3], ['levantamento', 140, 470, 240, 320, 3],
      ['treino-2026-01-31', 430, 440, 400, 225, -2], ['amistoso-2026-12-03', 880, 520, 230, 330, 5], ['treino-2025-12-23', 450, 740, 360, 220, 2.5]]
      .map(([foto, x, y, w, h, rot], i) => ({ foto, x, y, w, h, rot, seed: 61 + i, pos: '50% 40%', fita: i === 1 || i === 5 ? { x: 60, w: 110, rot: 5 } : null })) }),
};
// testes aprovados aplicados às telas correspondentes
const T03 = () => ({ tom: 'papel', modelo: 'E', niveis: ['hero'], itens: [
  { x: 154, y: 236, st: APOIO(58), cor: C.preto, html: 'UM ANO DE ECHO VÔLEI,' },
  { x: 146, y: 330, st: EST(156), cor: C.preto, html: 'QUE COMEÇOU' },
  spray('NO DIA 1.', { x: 420, y: 850, caixa: 211, nivel: 'hero', cor: CORES.preto, rot: -6, seed: 23 })] });
const FLIP = () => ({ tom: 'preto', modelo: 'F', niveis: [], itens: [], fotosAntes: true, passoFotos: .55,
  fotos: ['treino-2025-12-23', 'amistoso-2025-12-03', 'treino-2026-01-31', 'amistoso-2026-04-11', 'equipe-central-volei', 'amistoso-grupo-grande']
    .map((foto, i) => ({ foto, x: 530 + i * 14, y: 230 + i * 10, w: 760, h: 506, rot: [-6, 4, -3, 5, -2, 1.5][i], seed: 70 + i, pos: '50% 40%' })) });
const ESCUDO = () => ({ tom: 'preto', modelo: 'A', niveis: [], itens: [{ x: 818, y: 398, st: 'width:284px;height:284px', html: `<img src="../../../../materiais/marca/escudo-echo-2025.png" width="284" height="284" style="display:block">`, durRevela: .6 }] });

// ---------- 6. geração ----------
(async () => {
  const textos = new Set();
  for (const sc of SB) for (const x of sc.p) { const k = x[0], s = up(x.slice(2)); if (k === 'e') { s.split('|').forEach((l) => textos.add('e\u0000' + l)); s.replace(/\|/g, ' ').split(' ').forEach((w) => textos.add('e\u0000' + w)); } if (k === 'n') textos.add('e\u0000' + s); if (k === 'a') textos.add('a\u0000' + s); }
  textos.add('e\u0000H H'); textos.add('e\u0000H');
  const med = await medir([...textos].map((t) => t.split('\u0000')));
  med.espaco = med['e|H H'] - 2 * med['e|H'];
  const compr = {}; const lista = [], cont = { clean: 0, expressive: 0, hero: 0 }, modelos = {};
  let ini = 0;
  for (const sc of SB) {
    const c = sc.ref ? especiais[sc.ref]() : sc.b === 58 ? T03() : sc.flipbook ? FLIP() : sc.escudo ? ESCUDO() : compor(sc, med);
    const p = pagina({ raiz: '../../../../', durAlvo: sc.dur, leitura: 1, ...c }); compr[p.nivelT] = (compr[p.nivelT] || 0) + 1;
    fs.writeFileSync(path.join(HT, sc.id + '.html'), p.html);
    c.niveis.forEach((n) => cont[n]++); modelos[c.modelo] = (modelos[c.modelo] || 0) + 1;
    lista.push({ id: sc.id, b: sc.b, ato: sc.ato, tom: c.tom, modelo: c.modelo, niveis: c.niveis, durStoryboard: sc.dur, total: +p.total.toFixed(2), ini: +ini.toFixed(2), m: sc.m, t: sc.t, musica: sc.musica, ref: sc.ref });
    ini += p.total;
  }
  fs.writeFileSync(path.join(OUT, 'lista.json'), JSON.stringify(lista));
  const nG = cont.clean + cont.expressive + cont.hero, pct = (n) => Math.round(n / nG * 100) + '%';
  console.log(`${lista.length} telas · ${Math.floor(ini / 60)}:${String(Math.round(ini % 60)).padStart(2, '0')}`);
  console.log(`níveis: clean ${cont.clean} (${pct(cont.clean)}) · expressive ${cont.expressive} (${pct(cont.expressive)}) · hero ${cont.hero} (${pct(cont.hero)})`);
  console.log('modelos:', JSON.stringify(modelos)); console.log('compressão de tempo (nível: telas):', JSON.stringify(compr));
  const acima = lista.filter((c) => c.total > c.durStoryboard + .05); console.log('telas acima do storyboard:', acima.map((c) => `${c.id} +${(c.total - c.durStoryboard).toFixed(1)}s`).join(' ') || 'nenhuma');
})();

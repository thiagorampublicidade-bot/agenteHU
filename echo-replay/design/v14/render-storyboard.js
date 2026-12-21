// V14 — renderiza o storyboard: quadros-chave (1920×1080), pranchas por ato, folha de contato,
// mapa de fotos (prancha + docs/v14/guia-fotos.md + .csv) e docs/v14/storyboard.md.
// Uso: node design/v14/render-storyboard.js   (SEM_PNG=1 só gera docs e checagens)
const fs = require('fs');
const path = require('path');
const { CENAS, AM, PR, OFF, CZ, GR, EST, GE, ROT } = require('./storyboard.js');
const ROTEIRO = require('./roteiro.js');
const { FOTOS, arquivo } = require('./fotos.js');
const { sprayAjustado } = require('../sistema/cena.js');

const RAIZ = path.resolve(__dirname, '../..');
const OUT = path.join(RAIZ, 'previews/v14/storyboard');
const URL = (p) => 'file://' + path.join(RAIZ, p);
fs.mkdirSync(path.join(OUT, 'html'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'quadros'), { recursive: true });
fs.mkdirSync(path.join(RAIZ, 'docs/v14'), { recursive: true });

// ── tempo
let t = 0; for (const c of CENAS) { c.ini = t; t += c.dur; c.fim = t; }
const TOTAL = t;
const tc = (s) => { const m = Math.floor(s / 60), r = s - m * 60; return `${String(m).padStart(2, '0')}:${r.toFixed(1).padStart(4, '0')}`; };
const ATOS = { 1: 'Se você pudesse voltar', 2: 'Onde tudo começou', 3: 'Escolhemos estar aqui', 4: 'Novos rostos, novas histórias', 5: 'O que não cabe em números',
  6: 'Nem sempre foi fácil', 7: 'O primeiro de muitos', 8: 'A próxima temporada', 9: 'Obrigado por fazer parte disso' };
const ALVO = { 1: 15, 2: 20, 3: 25, 4: 35, 5: 35, 6: 35, 7: 20, 8: 30, 9: 20 };

// ── checagem de texto: cada linha do roteiro aparece exatamente uma vez, no ato certo
const erros = [];
for (const [ato, linhas] of Object.entries(ROTEIRO)) for (const l of linhas) {
  const n = CENAS.filter((c) => String(c.ato) === ato && c.textos.includes(l)).length; if (n !== 1) erros.push(`Ato ${ato}: "${l}" aparece ${n}×`); }
for (const c of CENAS) for (const l of c.textos) if (!ROTEIRO[c.ato].includes(l)) erros.push(`${c.id}: texto fora do roteiro "${l}"`);
// texto visível de cada quadro (sem tags) precisa conter as linhas, ignorando caixa e quebras
const plano = (h) => h.replace(/<br>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().toLocaleUpperCase('pt-BR');
const visivel = (c) => c.quadros.flatMap((q) => q.els.map((e) => e.t ? plano(e.t) : e.s ? plano(e.s) : e.janela === 'texto' ? plano(e.txt) : '')).join(' | ');
const NOMES = CENAS.flatMap((c) => c.textos).filter((l) => /^[A-ZÀ-Ú][a-zà-ú]+( [A-ZÀ-Ú][a-zà-ú]+)?$/.test(l));
const avisos = [];
for (const c of CENAS) { const v = visivel(c); for (const l of c.textos) { const L = plano(l); if (!v.replace(/ \| /g, ' ').includes(L) && !v.split(' | ').some((p) => p === L))
  avisos.push(`${c.id}: “${l}” não aparece por inteiro nos quadros-chave (entra na animação)`); } }
// tempo de leitura: 0,38 s por bloco + 0,24 s por palavra (tela de TV, leitura coletiva)
for (const c of CENAS) { const w = c.textos.reduce((a, l) => a + l.split(/\s+/).length, 0);
  c.leitura = +(c.textos.length * .38 + w * .24).toFixed(1); c.folga = +(c.dur - c.leitura).toFixed(1); }
const apertadas = CENAS.filter((c) => c.textos.length && c.folga < .5);

// ── proporções
const RAZOES = [['16:9', 16 / 9], ['3:2', 1.5], ['4:3', 4 / 3], ['5:4', 1.25], ['1:1', 1], ['4:5', .8], ['3:4', .75], ['2:3', 2 / 3], ['9:16', 9 / 16]];
const razao = (w, h) => { const r = w / h; const a = RAZOES.find(([, v]) => Math.abs(v - r) / v < .025); return a ? a[0] : `${(r >= 1 ? r : 1 / r).toFixed(2).replace('.', ',')}:1${r < 1 ? ' vertical' : ''}`; };
const tipoEnq = (e) => e.janela === 'texto' ? 'Janela tipográfica (foto vista através dos algarismos)' : e.janela === 'faixa' ? 'Fragmento em faixa (parte central da foto)'
  : e.janela === 'detalhe' ? `Detalhe ampliado (${e.rotulo.toLowerCase()})` : e.recorte ? 'Recorte de silhueta' : e.tela ? 'Captura de tela dentro de aparelho'
  : e.moldura === 'polaroid' ? 'Foto impressa (papel + fita)' : e.mini ? 'Mosaico (miniatura)' : e.w >= 1900 && e.h >= 1060 ? `Tela cheia${e.zoom ? ` com movimento de câmera (até ${Math.round(e.zoom * 100)}%)` : ''}`
  : e.h >= 790 && e.w > 800 ? 'Tela dividida' : e.h > e.w ? 'Retrato vertical' : 'Composição horizontal';

// ── placeholder neutro: posição, tamanho, máscara e rotação definitivas; identificação centralizada
function placeholder(e) {
  const F = FOTOS[e.f]; const m = Math.min(e.w, e.h); const k = Math.max(14, Math.min(110, m * .16));
  const prop = e.janela === 'texto' ? '16:9' : e.janela === 'faixa' ? `JANELA ${razao(e.w, e.h)} · ORIGINAL ${e.orig}` : e.janela === 'detalhe' ? `DETALHE · ${e.rotulo}` : e.orig ? `ORIGINAL ${e.orig} · JANELA ${razao(e.w, e.h)}` : `PROPORÇÃO ${razao(e.w, e.h)}`;
  const mini = e.mini || m < 260;
  const silh = e.recorte ? `<svg viewBox="0 0 100 125" preserveAspectRatio="xMidYMax meet" style="position:absolute;left:10%;bottom:0;width:80%;height:88%"><path d="${e.f === '36'
    ? 'M30 20 h40 v8 c0 22 -10 32 -16 34 v14 h10 v8 h-28 v-8 h10 v-14 c-6 -2 -16 -12 -16 -34z M22 112 h56 v13 h-56z'
    : 'M50 8 c11 0 18 9 18 21 c0 13 -8 23 -18 23 c-10 0 -18 -10 -18 -23 c0 -12 7 -21 18 -21z M16 125 c0 -38 12 -60 34 -60 c22 0 34 22 34 60z'}" fill="none" stroke="#6B6B72" stroke-width="1.2" stroke-dasharray="3 3"/></svg>` : '';
  return `<div style="position:absolute;inset:0;background:#2C2C31;outline:2px solid #55555C;outline-offset:-2px;overflow:hidden">
    <svg width="100%" height="100%" style="position:absolute;inset:0" preserveAspectRatio="none" viewBox="0 0 100 100"><path d="M0 0L100 100M100 0L0 100" stroke="#3A3A40" stroke-width=".4" vector-effect="non-scaling-stroke"/></svg>${silh}
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:6%;gap:${k * .18}px;color:#D8D8DC">
      <div style="font-family:Geist;font-weight:800;font-size:${k}px;letter-spacing:.02em;line-height:1">FOTO ${e.f}</div>
      ${mini ? '' : `<div style="font-family:Geist;font-weight:600;font-size:${k * .3}px;letter-spacing:.08em;line-height:1.15">${F.nome.toLocaleUpperCase('pt-BR')}</div>
      <div style="font-family:Geist;font-weight:500;font-size:${k * .24}px;letter-spacing:.1em;color:#9A9AA2">${prop}</div>`}
    </div></div>`;
}
const ESCUDO = URL('materiais/marca/escudo-echo-2025.png');
function foto(e) {
  const arq = arquivo(e.f);
  const cont = arq ? `<img src="file://${arq}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">` : placeholder(e);
  if (e.janela === 'texto') {
    // foto vista através dos algarismos: o placeholder vira textura dentro do texto
    const fundo = arq ? `url(file://${arq}) center/cover` : 'repeating-linear-gradient(45deg,#3A3A40 0 6px,#2C2C31 6px 22px)';
    return `<div style="position:absolute;left:${e.tx}px;top:${e.ty}px;${e.st};background:${fundo};-webkit-background-clip:text;background-clip:text;color:transparent">${e.txt}</div>
      <div style="position:absolute;left:${e.tx + 8}px;top:${e.ty - 54}px;font-family:Geist;font-weight:700;font-size:26px;letter-spacing:.1em;color:#9A9AA2">FOTO ${e.f} · ${FOTOS[e.f].nome.toLocaleUpperCase('pt-BR')} · DENTRO DOS ALGARISMOS · PROPORÇÃO 16:9</div>`;
  }
  const pol = e.moldura === 'polaroid';
  const box = `<div style="position:absolute;left:${pol ? 18 : 0}px;top:${pol ? 18 : 0}px;width:${e.w}px;height:${e.h}px;overflow:hidden">${cont}</div>`;
  if (pol) return `<div style="position:absolute;left:${e.x - 18}px;top:${e.y - 18}px;width:${e.w + 36}px;height:${e.h + 78}px;background:#F7F5EF;transform:rotate(${e.rot || 0}deg);box-shadow:0 10px 26px rgba(0,0,0,.28)">${box}
    <div style="position:absolute;left:50%;top:-16px;width:150px;height:40px;margin-left:-75px;background:rgba(232,224,196,.82);transform:rotate(${(e.rot || 0) > 0 ? -3 : 3}deg)"></div></div>`;
  return `<div style="position:absolute;left:${e.x}px;top:${e.y}px;width:${e.w}px;height:${e.h}px;transform:rotate(${e.rot || 0}deg);overflow:hidden">${cont}</div>`;
}

function quadroHTML(q) {
  const sprays = []; let corpo = '';
  for (const e of q.els) {
    if (e.f) corpo += foto(e);
    else if (e.t !== undefined) corpo += `<div style="position:absolute;left:${e.x}px;top:${e.y}px;${e.st};color:${e.cor}">${e.t}</div>`;
    else if (e.raw) corpo += e.raw.replace('src="ESCUDO"', `src="${ESCUDO}"`);
    else if (e.s) { const s = sprayAjustado(e.s, { caixa: e.caixa, maxW: e.maxW, nivel: e.nivel, cor: e.cor, rot: e.rot, seed: e.seed }).moverPara(e.x, e.y);
      corpo += `<canvas id="sp${sprays.length}" style="position:absolute;left:${s.left}px;top:${s.top}px;width:${s.spec.largura}px;height:${s.spec.altura}px"></canvas>`; sprays.push(s.spec); }
  }
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url(${URL('materiais/fontes/Archivo-Variable.woff2')});font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Geist;src:url(${URL('materiais/fontes/Geist-Variable.woff2')});font-weight:100 900}
*{box-sizing:border-box;margin:0}body{width:1920px;height:1080px;overflow:hidden;position:relative;background:${q.fundo}}</style></head><body>
${corpo}
<svg style="position:absolute;inset:0;pointer-events:none;opacity:.5" width="1920" height="1080"><filter id="gl"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="2"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .22 -.1"/></filter><rect width="1920" height="1080" filter="url(#gl)"/></svg>
<script src="${URL('design/sistema/spray/motor.js')}"></script>
<script>const SP=${JSON.stringify(sprays)};SP.forEach((s,i)=>SPRAY.pintar(document.getElementById('sp'+i),s,1));document.title='ok'</script></body></html>`;
}

// ── fotos: usos
const usos = {};
for (const c of CENAS) c.quadros.forEach((q, qi) => q.els.filter((e) => e.f).forEach((e) => {
  (usos[e.f] ||= []).push({ cena: c, q: q.rotulo || 'A', qi, e }); }));
const faltando = Object.keys(FOTOS).filter((id) => !usos[id]);

// ── documentos
const linhaFoto = (id, u) => { const e = u.e, F = FOTOS[id];
  return { id, foto: F.nome, cena: `${u.cena.id}${u.cena.quadros.length > 1 ? '·' + u.q : ''}`, entrada: tc(u.cena.ini), saida: tc(u.cena.fim),
    proporcao: e.janela === 'faixa' ? `janela ${razao(e.w, e.h)} sobre original ${e.orig}` : e.janela === 'texto' ? '16:9 (tela cheia, vista pelos algarismos)' : e.janela === 'detalhe' ? `detalhe de ${F.orig}` : razao(e.w, e.h),
    dimensoes: e.janela === 'texto' ? '1920 × 1080' : `${e.w} × ${e.h}`, x: e.janela === 'texto' ? 0 : e.x, y: e.janela === 'texto' ? 0 : e.y, rot: e.rot || 0,
    enquadramento: tipoEnq(e), rostos: e.nota ? `${F.rostos} (${e.nota})` : F.rostos, recorte: e.recorte ? 'sim' : 'não',
    reuso: [...new Set(usos[id].map((v) => v.cena.id))].join(', '), arquivo: F.orig, resolucao: F.res }; };
const LINHAS = Object.keys(FOTOS).flatMap((id) => (usos[id] || []).map((u) => linhaFoto(id, u)));
const csv = ['id;foto;cena;entrada;saida;proporcao_do_espaco;dimensoes_px;x;y;rotacao;enquadramento;rostos;recorte_de_fundo;cenas_com_a_mesma_foto;arquivo_pedido;resolucao_recomendada',
  ...LINHAS.map((l) => [l.id, l.foto, l.cena, l.entrada, l.saida, l.proporcao, l.dimensoes, l.x, l.y, l.rot, l.enquadramento, l.rostos, l.recorte, l.reuso, l.arquivo, l.resolucao].map((v) => String(v).replace(/;/g, ',')).join(';'))].join('\n');
fs.writeFileSync(path.join(RAIZ, 'docs/v14/guia-fotos.csv'), '\uFEFF' + csv);

let md = `# V14 — Guia de envio das fotografias\n\nGerado de \`design/v14/storyboard.js\`. Posições em px no quadro 1920 × 1080 (origem no canto superior esquerdo). Timecodes do storyboard; serão reconferidos no animatic.\n\n`;
md += `## Como enviar\n\n1. Renomeie cada arquivo só com o número: \`01.jpg\`, \`02.png\`, \`17.webp\`… (jpg, jpeg, png ou webp).\n2. Coloque em \`materiais/fotos/v14/\` (pasta fora do git: o repositório é público).\n3. Uma foto usada em várias cenas é enviada **uma vez só**.\n4. Arquivo ausente = placeholder numerado no mesmo lugar. Nenhuma foto é usada no lugar de outra.\n5. Envie o arquivo original (sem filtro, sem compressão do WhatsApp se possível).\n\n`;
md += `## Resumo por foto\n\n| ID | Foto | Arquivo pedido | Resolução mínima | Cenas | Recorte |\n|---|---|---|---|---|---|\n`;
for (const [id, F] of Object.entries(FOTOS)) md += `| ${id} | ${F.nome} | ${F.orig} | ${F.res} | ${usos[id] ? [...new Set(usos[id].map((u) => u.cena.id))].join(', ') : '—'} | ${F.recorte ? 'sim' : 'não'} |\n`;
md += `\n## Aplicações (uma linha por uso)\n\n| ID | Cena | Entrada | Saída | Espaço | px | X | Y | Rot. | Enquadramento | Rostos / posicionamento |\n|---|---|---|---|---|---|---|---|---|---|---|\n`;
for (const l of LINHAS) md += `| ${l.id} | ${l.cena} | ${l.entrada} | ${l.saida} | ${l.proporcao} | ${l.dimensoes} | ${l.x} | ${l.y} | ${l.rot}° | ${l.enquadramento} | ${l.rostos} |\n`;
md += `\nPlanilha com as mesmas colunas: \`docs/v14/guia-fotos.csv\` (separador ponto e vírgula).\n`;
fs.writeFileSync(path.join(RAIZ, 'docs/v14/guia-fotos.md'), md);

let sb = `# V14 — Storyboard\n\nDuração total: **${tc(TOTAL)}** (${TOTAL.toFixed(1)} s) · ${CENAS.length} cenas · gerado de \`design/v14/storyboard.js\`.\n\n`;
const porTipo = {}; for (const c of CENAS) porTipo[c.tipo] = (porTipo[c.tipo] || 0) + c.dur;
sb += `Distribuição: fotografia ${(porTipo.foto / TOTAL * 100).toFixed(0)}% · motion/números/tipografia ${(porTipo.motion / TOTAL * 100).toFixed(0)}% · respiro/ligação ${(porTipo.respiro / TOTAL * 100).toFixed(0)}%.\n\n`;
sb += `| Ato | Título | Alvo | Planejado |\n|---|---|---|---|\n`;
for (const a of Object.keys(ATOS)) { const d = CENAS.filter((c) => c.ato == a).reduce((s, c) => s + c.dur, 0); sb += `| ${a} | ${ATOS[a]} | ${ALVO[a]} s | ${d} s |\n`; }
for (const a of Object.keys(ATOS)) {
  sb += `\n## Ato ${a} — ${ATOS[a]}\n`;
  for (const c of CENAS.filter((x) => x.ato == a)) {
    const fts = [...new Set(c.quadros.flatMap((q) => q.els.filter((e) => e.f).map((e) => e.f)))];
    sb += `\n### ${c.id} · ${tc(c.ini)}–${tc(c.fim)} · ${c.dur} s\n\n- **Texto:** ${c.textos.length ? c.textos.map((l) => `“${l}”`).join(' / ') : '(sem texto)'}\n- **Composição:** ${c.comp}\n- **Placeholders:** ${fts.length ? fts.map((f) => `FOTO ${f}`).join(', ') : '—'}\n- **Animação:** ${c.anim}\n- **Transição:** ${c.trans}\n- **Intenção:** ${c.emocao}\n- **Música:** ${c.musica}\n`;
  }
}
fs.writeFileSync(path.join(RAIZ, 'docs/v14/storyboard.md'), sb);

console.log(`Total ${tc(TOTAL)} (${TOTAL}s) · ${CENAS.length} cenas`);
for (const a of Object.keys(ATOS)) console.log(`  Ato ${a}: ${CENAS.filter((c) => c.ato == a).reduce((s, c) => s + c.dur, 0)}s (alvo ${ALVO[a]})`);
console.log('Distribuição', Object.fromEntries(Object.entries(porTipo).map(([k, v]) => [k, (v / TOTAL * 100).toFixed(0) + '%'])));
console.log(erros.length ? 'ERROS DE TEXTO:\n' + erros.join('\n') : 'Texto: todas as linhas do roteiro aparecem exatamente uma vez.');
if (avisos.length) console.log('Avisos:\n' + avisos.join('\n'));
console.log('Leitura apertada (folga < 0,5 s):', apertadas.map((c) => `${c.id} ${c.dur}s/leitura ${c.leitura}s`).join(' · ') || 'nenhuma');
console.log('Fotos sem uso:', faltando.join(', ') || 'nenhuma');
fs.writeFileSync(path.join(OUT, 'dados.json'), JSON.stringify({ TOTAL, cenas: CENAS.map((c) => ({ id: c.id, ato: c.ato, ini: c.ini, fim: c.fim, dur: c.dur, tipo: c.tipo, leitura: c.leitura })) }, null, 1));
if (process.env.SEM_PNG) process.exit(0);

// ── PNGs
(async () => {
  const { chromium } = require('playwright');
  const nav = await chromium.launch(); const pg = await nav.newPage({ viewport: { width: 1920, height: 1080 } });
  const quadros = [];
  for (const c of CENAS) for (const [qi, q] of c.quadros.entries()) {
    const nomeQ = `${c.id}${c.quadros.length > 1 ? (q.rotulo || 'A') : ''}`; const h = path.join(OUT, 'html', nomeQ + '.html');
    fs.writeFileSync(h, quadroHTML(q)); await pg.goto('file://' + h); await pg.waitForFunction(() => document.title === 'ok'); await pg.evaluate(() => document.fonts.ready);
    const png = path.join(OUT, 'quadros', nomeQ + '.png'); await pg.screenshot({ path: png }); quadros.push({ c, q, qi, png, nomeQ });
  }
  const img = (p) => 'file://' + p;
  const cssBase = `@font-face{font-family:Archivo;src:url(${URL('materiais/fontes/Archivo-Variable.woff2')});font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Geist;src:url(${URL('materiais/fontes/Geist-Variable.woff2')});font-weight:100 900}*{box-sizing:border-box;margin:0}
body{background:#121214;color:${OFF};font-family:Geist;width:2400px;padding:60px}h1{font-family:Archivo;font-weight:900;font-stretch:125%;font-size:64px;letter-spacing:-.03em;color:${AM}}
.sub{font-size:24px;color:${CZ};margin:10px 0 40px}.card{display:flex;gap:28px;padding:26px 0;border-top:1px solid #2E2E33}.th{display:flex;flex-direction:column;gap:10px}
.th img{width:640px;height:360px;display:block}.th span{font-size:16px;color:${CZ};letter-spacing:.1em}.tx{flex:1;font-size:19px;line-height:1.38}
.tx b{color:${AM};font-weight:600}.id{font-family:Archivo;font-weight:900;font-stretch:110%;font-size:34px;color:${OFF}}.id i{font-style:normal;font-family:Geist;font-weight:500;font-size:22px;color:${CZ};margin-left:14px}
.txt{font-size:22px;color:${OFF};margin:6px 0 10px;font-weight:600}`;
  const pranchas = [];
  for (const a of Object.keys(ATOS)) {
    const cs = CENAS.filter((c) => c.ato == a); const d = cs.reduce((s, c) => s + c.dur, 0);
    let h = `<!doctype html><html><head><meta charset="utf-8"><style>${cssBase}</style></head><body><h1>ATO ${a} — ${ATOS[a].toLocaleUpperCase('pt-BR')}</h1>
      <div class="sub">${tc(cs[0].ini)}–${tc(cs.at(-1).fim)} · ${d} s (alvo ${ALVO[a]} s) · ECHO REPLAY 2026 · V14 · storyboard para aprovação · placeholders numerados</div>`;
    for (const c of cs) { const qs = quadros.filter((x) => x.c === c); const fts = [...new Set(c.quadros.flatMap((q) => q.els.filter((e) => e.f).map((e) => e.f)))];
      h += `<div class="card"><div class="th">${qs.map((x) => `<img src="${img(x.png)}"><span>${x.nomeQ}${qs.length > 1 ? '' : ''}</span>`).join('')}</div><div class="tx">
        <div class="id">${c.id}<i>${tc(c.ini)}–${tc(c.fim)} · ${c.dur} s · ${c.tipo}</i></div>
        <div class="txt">${c.textos.length ? c.textos.map((l) => `“${l}”`).join(' / ') : '(sem texto — respiro)'}</div>
        <div><b>Composição</b> ${c.comp}</div><div><b>Fotos</b> ${fts.length ? fts.map((f) => `${f} ${FOTOS[f].nome}`).join(' · ') : '—'}</div>
        <div><b>Animação</b> ${c.anim}</div><div><b>Transição</b> ${c.trans}</div><div><b>Intenção</b> ${c.emocao} <b>Música</b> ${c.musica}</div></div></div>`; }
    h += '</body></html>'; const f = path.join(OUT, `prancha-ato-${a}.html`); fs.writeFileSync(f, h); pranchas.push(f);
  }
  // folha de contato: todas as cenas, para avaliar variedade
  let fc = `<!doctype html><html><head><meta charset="utf-8"><style>${cssBase} .g{display:grid;grid-template-columns:repeat(6,1fr);gap:18px 14px}.g div{font-size:15px;color:${CZ}}.g img{width:100%;display:block;margin-bottom:6px}.g b{color:${OFF}}</style></head><body>
    <h1>V14 — FOLHA DE CONTATO</h1><div class="sub">${CENAS.length} cenas · ${quadros.length} quadros-chave · ${tc(TOTAL)} · em ordem de exibição</div><div class="g">`;
  for (const x of quadros) fc += `<div><img src="${img(x.png)}"><b>${x.nomeQ}</b> · A${x.c.ato} · ${tc(x.c.ini)} · ${x.c.dur}s</div>`;
  fc += '</div></body></html>'; fs.writeFileSync(path.join(OUT, 'folha-de-contato.html'), fc); pranchas.push(path.join(OUT, 'folha-de-contato.html'));
  // mapa de fotos: cada ID com a miniatura da cena e o espaço destacado
  const grupos = [Object.keys(FOTOS).slice(0, 20), Object.keys(FOTOS).slice(20)];
  grupos.forEach((ids, gi) => {
    let m = `<!doctype html><html><head><meta charset="utf-8"><style>${cssBase} .g{display:grid;grid-template-columns:repeat(4,1fr);gap:26px}.c{background:#1B1B1F;padding:16px}
      .t{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden}.t img{width:100%;height:100%;display:block}.hl{position:absolute;border:4px solid ${AM};box-shadow:0 0 0 2000px rgba(0,0,0,.45)}
      .n{font-family:Archivo;font-weight:900;font-stretch:110%;font-size:30px;margin:12px 0 4px}.n i{font-style:normal;color:${AM}}.d{font-size:16px;color:${CZ};line-height:1.35}.d b{color:${OFF};font-weight:600}</style></head><body>
      <h1>V14 — MAPA DAS FOTOGRAFIAS ${gi + 1}/2</h1><div class="sub">Destaque amarelo = espaço da foto na primeira aparição · demais usos listados · arquivo: materiais/fotos/v14/NN.jpg|png|webp</div><div class="g">`;
    for (const id of ids) { const F = FOTOS[id]; const u = usos[id]?.[0]; const x = u && quadros.find((k) => k.c === u.cena && k.qi === u.qi); const e = u?.e;
      const box = !e ? '' : e.janela === 'texto' ? 'left:0;top:0;width:100%;height:100%' : `left:${(e.x / 19.2).toFixed(2)}%;top:${(e.y / 10.8).toFixed(2)}%;width:${(e.w / 19.2).toFixed(2)}%;height:${(e.h / 10.8).toFixed(2)}%;transform:rotate(${e.rot || 0}deg)`;
      const lista = (usos[id] || []).map((v) => `${v.cena.id}${v.cena.quadros.length > 1 ? '·' + v.q : ''} (${tc(v.cena.ini)})`).join(', ');
      m += `<div class="c"><div class="t">${x ? `<img src="${img(x.png)}"><div class="hl" style="${box}"></div>` : ''}</div>
        <div class="n"><i>${id}</i> ${F.nome.toLocaleUpperCase('pt-BR')}</div><div class="d"><b>Arquivo:</b> ${F.orig} · ${F.res}<br><b>Cenas:</b> ${lista || '—'}<br><b>Enquadramento:</b> ${e ? tipoEnq(e) : '—'}${F.recorte ? ' · <b>recorte de fundo</b>' : ''}<br>${F.rostos}</div></div>`; }
    m += '</div></body></html>'; const f = path.join(OUT, `mapa-fotos-${gi + 1}.html`); fs.writeFileSync(f, m); pranchas.push(f);
  });
  const pb = await nav.newPage({ viewport: { width: 2400, height: 1000 } });
  for (const f of pranchas) { await pb.goto('file://' + f); await pb.evaluate(() => document.fonts.ready); await pb.waitForTimeout(150);
    await pb.screenshot({ path: f.replace('.html', '.png'), fullPage: true }); }
  await nav.close(); console.log('PNGs:', quadros.length, 'quadros,', pranchas.length, 'pranchas em', OUT);
})();

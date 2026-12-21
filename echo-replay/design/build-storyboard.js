// Gera o storyboard: confere os textos com o roteiro, renderiza uma miniatura por tela (sistema v11),
// monta as pranchas por ato e escreve docs/storyboard.md. Miniaturas e pranchas vão para previews/ (fora do git).
const fs = require('fs'), path = require('path');
const M = require('./sistema/materia.js'); const { C } = M;
const SB = require('./storyboard.js');
const RAIZ = path.join(__dirname, '..');
const OUT = path.join(RAIZ, 'previews', 'storyboard'); const HT = path.join(OUT, 'html');
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(HT, { recursive: true });

// ---------- 1. fidelidade ao roteiro ----------
const roteiro = {};
for (const l of fs.readFileSync(path.join(RAIZ, 'docs', 'roteiro-cliente.md'), 'utf8').split('\n')) { const m = l.match(/^(\d+)\. (.+)$/); if (m) roteiro[+m[1]] = m[2]; }
const norm = (s) => s.replace(/\|/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const porBloco = {};
for (const sc of SB) if (sc.b) (porBloco[sc.b] ||= []).push(sc.p.map((x) => x.slice(2)).join(' '));
const erros = [];
for (let b = 1; b <= 60; b++) { const got = norm((porBloco[b] || []).join(' ')); if (got !== norm(roteiro[b] || '')) erros.push(`bloco ${b}:\n  roteiro: ${roteiro[b]}\n  tela:    ${got}`); }
if (erros.length) { console.error('TEXTO DIVERGENTE\n' + erros.join('\n')); process.exit(1); }
console.log('textos: 60/60 blocos idênticos ao roteiro');

// ---------- 2. tempos ----------
const palavras = (sc) => sc.p.map((x) => x.slice(2)).join(' ').replace(/\|/g, ' ').split(/\s+/).filter(Boolean).length;
let t = 0;
SB.forEach((sc, i) => {
  sc.id = 'C' + String(i + 1).padStart(2, '0');
  const w = palavras(sc), temNum = sc.p.some((x) => x.startsWith('n:'));
  sc.dur = sc.s ?? (sc.ref ? 3.5 : Math.min(5, Math.max(w <= 3 ? 1.8 : 2.4, 1.3 + w * .3) + (temNum ? .6 : 0)));
  sc.ini = t; t += sc.dur;
});
const TOTAL = t;
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// ---------- 3. miniaturas ----------
const FN = '../../../materiais/fontes/', FT = (n) => `../../../materiais/fotos/${n}.jpg`;
const up = (s) => s.toLocaleUpperCase('pt-BR');
const CORES = { preto: { e: C.off, n: C.amarelo, a: C.off, g: C.amarelo }, amarelo: { e: C.preto, n: C.preto, a: C.preto, g: C.off }, papel: { e: C.preto, n: C.preto, a: C.preto, g: C.amarelo } };
const doc = (body, tom) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url(${FN}Archivo-Variable.woff2);font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Marker;src:url(${FN}PermanentMarker-Regular.woff2)}
*{box-sizing:border-box;margin:0}body{width:1920px;height:1080px;overflow:hidden;position:relative;background:${M.fundoConfra(tom, 3)}}
.a{position:absolute}</style></head><body>${M.filtros}${body}${M.graoLeve(tom === 'preto' ? .6 : .5)}</body></html>`;
const marcador = ({ x, y, w, h, rot, rotulo, seed }) => `<div class="a" style="left:${x}px;top:${y}px;width:${w + 28}px;height:${h + 60}px;transform:rotate(${rot}deg);filter:drop-shadow(0 2px 3px rgba(0,0,0,.28));background:#F2EFE8">
  <div class="a" style="left:14px;top:14px;width:${w}px;height:${h}px;background:repeating-linear-gradient(45deg,#C9C6BE 0 2px,#D9D6CE 2px 18px);display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;font-family:Archivo;font-weight:600;font-stretch:72%;font-size:30px;letter-spacing:.06em;color:#4A4A50">${up(rotulo)}</div></div>`;
const foto = (o) => o.foto.startsWith('?') ? marcador({ ...o, rotulo: o.foto.slice(1) }) : M.polaroid({ ...o, foto: FT(o.foto) });
const posFotos = (n, lado) => {
  if (!n) return [];
  const P = n === 1 ? [{ x: 1180, y: 250, w: 560, h: 380, rot: 3 }] : [{ x: 1180, y: 130, w: 500, h: 330, rot: 4 }, { x: 1330, y: 560, w: 380, h: 300, rot: -5 }];
  return lado === 'e' ? P.map((p) => ({ ...p, x: 1920 - p.x - p.w - 28, rot: -p.rot })) : P;
};

function tela(sc) {
  const tom = sc.f, cor = CORES[tom];
  let body = '';
  // fotos
  const fotos = sc.fotos || [];
  const ladoFoto = sc.al === 'd' ? 'e' : 'd';
  posFotos(fotos.length, ladoFoto).forEach((p, i) => { body += foto({ ...p, foto: fotos[i], seed: sc.b * 7 + i, fita: i === 0 ? { x: p.w / 2 - 50, w: 110, rot: -3 } : null }); });
  if (sc.mosaico) {
    const am = ['amistoso-grupo-grande', 'amistoso-2025-12-03', 'equipe-central-volei', 'levantamento', 'treino-2026-01-31', 'amistoso-2026-12-03'];
    [[1080, 70, 300, 200, -5], [1430, 110, 260, 330, 4], [1120, 360, 330, 220, 3], [1500, 520, 250, 300, -4], [1090, 660, 340, 220, -2], [1460, 840, 300, 150, 5]]
      .forEach(([x, y, w, h, r], i) => { body += M.polaroid({ x, y, w, h, foto: FT(am[i]), rot: r, seed: 90 + i, pos: '50% 40%' }); });
  }
  if (sc.flipbook) {
    const am = ['treino-2025-12-23', 'amistoso-2025-12-03', 'treino-2026-01-31', 'amistoso-2026-04-11', 'equipe-central-volei', 'amistoso-grupo-grande'];
    am.forEach((f, i) => { body += M.polaroid({ x: 530 + i * 14, y: 230 + i * 10, w: 760, h: 506, foto: FT(f), rot: [-6, 4, -3, 5, -2, 1.5][i], seed: 70 + i, pos: '50% 40%' }); });
    body += `<div class="a" style="left:96px;top:980px;font-family:Archivo;font-weight:600;font-stretch:72%;font-size:30px;letter-spacing:.08em;color:${C.cinza}">PROPOSTA · SEM TEXTO · UMA FOTO DE GRUPO POR BATIDA</div>`;
  }
  if (sc.escudo) body += `<img class="a" src="../../../materiais/marca/escudo-echo-2025.png" style="left:818px;top:398px;width:284px;height:284px">`;

  // texto (pilha em ordem de leitura)
  const temFoto = fotos.length || sc.mosaico;
  const W = temFoto ? 900 : 1560;
  const x0 = temFoto && ladoFoto === 'e' ? 1920 - 150 - W : 150;
  const al = sc.al || 'e';
  const itens = sc.p.map((x) => {
    const k = x[0], s = up(x.slice(2)), linhas = s.split('|'), maior = Math.max(...linhas.map((l) => l.length));
    if (k === 'e') { const sz = Math.min(sc.nomes ? 130 : 210, W / (maior * .9)); return { k, s, linhas, sz, h: sz * .84 * linhas.length + (linhas.length - 1) * sz * .06 }; }
    if (k === 'n') { const sz = Math.min(temFoto ? 520 : 600, W / (s.length * .84)); return { k, s, sz, h: sz * .76 }; }
    if (k === 'g') { const sz = Math.min(176, W / (s.length * .64)); const larg = s.length * sz * .62; const rot = -Math.max(2, Math.min(6, Math.atan(50 / larg) * 180 / Math.PI)); const rise = larg * Math.tan(-rot * Math.PI / 180); return { k, s, sz, larg, rot, rise, h: sz * .72 + rise }; }
    const sz = Math.min(66, W / (s.length * .52)); return { k, s, sz, h: sz * 1.05 };
  });
  const gap = 26, total = itens.reduce((a, i) => a + i.h, 0) + gap * Math.max(0, itens.length - 1);
  let y = (1080 - total) / 2;
  const xAl = (larg) => al === 'c' ? x0 + (W - larg) / 2 : al === 'd' ? x0 + W - larg : x0;
  itens.forEach((it, i) => {
    if (it.k === 'g') {
      const larg = it.larg;
      body += M.grafite({ x: Math.round(xAl(larg)), y: Math.round(y + it.rise - it.sz * .22), texto: it.s, cor: cor.g, size: Math.round(it.sz), rot: it.rot, skew: -8, contorno: C.preto, gotas: [[Math.round(it.sz * .3), 30, 5]] });
    } else {
      const est = it.k === 'n' ? `font-family:Archivo;font-weight:900;font-stretch:125%;letter-spacing:-.04em;line-height:.76;color:${cor.n}`
        : it.k === 'e' ? `font-family:Archivo;font-weight:900;font-stretch:125%;letter-spacing:-.035em;line-height:.9;color:${cor.e}`
          : `font-family:Archivo;font-weight:600;font-stretch:72%;letter-spacing:.07em;line-height:1;color:${cor.a}`;
      const conteudo = it.linhas ? it.linhas.join('<br>') : it.s;
      body += `<div class="a" style="left:${x0}px;top:${Math.round(y)}px;width:${W}px;text-align:${al === 'e' ? 'left' : al === 'd' ? 'right' : 'center'};font-size:${Math.round(it.sz)}px;white-space:nowrap;${est}">${conteudo}</div>`;
    }
    y += it.h + gap;
  });
  return doc(body, tom);
}

const telas = SB.filter((sc) => !sc.ref);
for (const sc of SB) {
  if (sc.ref) fs.copyFileSync(path.join(RAIZ, 'previews', 'v11', sc.ref + '.png'), path.join(OUT, sc.id + '.png'));
  else fs.writeFileSync(path.join(HT, sc.id + '.html'), tela(sc));
}

// ---------- 4. pranchas por ato ----------
const atos = []; for (const sc of SB) { if (sc.ato) atos.push({ nome: sc.ato, telas: [] }); atos.at(-1).telas.push(sc); }
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const prancha = (ato, parte, lista) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url(../../materiais/fontes/Archivo-Variable.woff2);font-weight:100 900;font-stretch:62% 125%}
*{box-sizing:border-box;margin:0}body{width:1920px;background:#141416;color:#F4F4F2;font-family:Archivo;padding:40px 48px 30px}
h1{font-weight:900;font-stretch:125%;font-size:46px;letter-spacing:-.02em}h1 span{color:#FFD500}
.sub{font-stretch:72%;font-weight:500;font-size:22px;letter-spacing:.06em;color:#AEAEB3;margin:6px 0 24px}
.g{display:grid;grid-template-columns:repeat(3,592px);gap:28px 24px}.c img{width:592px;height:333px;display:block;border:1px solid #2a2a2e}
.l1{margin-top:10px;font-weight:700;font-size:21px}.l1 b{color:#FFD500}.l2,.l3{font-stretch:80%;font-size:18px;line-height:1.3;color:#C9C9CE;margin-top:4px}.l3{color:#8E8E95}
</style></head><body><h1><span>ATO ${esc(ato.nome)}</span>${parte}</h1>
<div class="sub">ECHO REPLAY 2026 · STORYBOARD PARA DISCUSSÃO · ${mmss(ato.telas[0].ini)}–${mmss(ato.telas.at(-1).ini + ato.telas.at(-1).dur)} · FOTOS: AMOSTRAS DE MARCAÇÃO</div>
<div class="g">${lista.map((sc) => `<div class="c"><img src="${sc.id}.png"><div class="l1"><b>${sc.id}</b> · ${sc.b ? 'bloco ' + sc.b : 'sem texto'} · ${mmss(sc.ini)} · ${sc.dur.toFixed(1).replace('.', ',')} s${sc.ref ? ' · styleframe aprovado' : ''}</div>
<div class="l2">${esc(sc.m)}</div><div class="l3">→ ${esc(sc.t)}${sc.musica ? ' · ♪ ' + esc(sc.musica) : ''}</div></div>`).join('')}</div></body></html>`;
const pranchas = [];
atos.forEach((ato, ai) => { for (let i = 0; i < ato.telas.length; i += 12) {
  const n = Math.ceil(ato.telas.length / 12), parte = n > 1 ? ` <span style="color:#AEAEB3">(${i / 12 + 1}/${n})</span>` : '';
  const nome = `prancha-${String(ai + 1).padStart(2, '0')}${n > 1 ? String.fromCharCode(97 + i / 12) : ''}`;
  fs.writeFileSync(path.join(OUT, nome + '.html'), prancha(ato, parte, ato.telas.slice(i, i + 12))); pranchas.push(nome);
} });

// ---------- 5. documento ----------
const md = [`# Storyboard — "Echo em 2026 → 2027"`, '',
  `Para discussão. Nada foi animado. ${SB.length} telas · duração estimada **${mmss(TOTAL)}** (sem narração; tempo de leitura ≈ 1,3 s + 0,3 s por palavra, entre 1,8 s e 5 s).`,
  'Texto em tela: fragmentos literais do roteiro do cliente (60 de 60 blocos conferidos automaticamente), só com quebras de linha e caixa alta.',
  'Miniaturas: rascunho de composição gerado automaticamente; as telas finais serão refinadas uma a uma no Remotion. Sistema visual: styleframes v11 aprovados (Archivo estrutural + grafite em spray + apoio condensado). Fotos: amostras de marcação; "?" = mídia a definir.', '',
  '## Regras de movimento (todas as telas)',
  '- Duas etapas: a estrutura sólida entra primeiro (corte seco ou máscara curta, no tempo da música); depois o grafite é revelado por máscara que segue a direção do traço, e os escorridos descem por último. Sem fade de texto.',
  '- Uma intervenção de grafite por tela. Telas sem grafite existem de propósito para dar ritmo.',
  '- Polaroides entram deslizando com leve rotação e "assentam" com a fita. Fotos nunca recebem filtro.',
  '- Números: entrada em escala curta e firme; o 72 acende os 72 tracinhos em sequência; o 47 sustenta o mosaico progressivo de registros.',
  '- Transições: corte no tempo dentro do ato; troca de ato com uma pincelada de spray que cruza a tela e revela o próximo fundo.',
  '- Alternância de fundos preto / amarelo / papel para nunca repetir a mesma tela duas vezes seguidas.', '',
  '## Curva musical (sem trilha definida)',
  'Precisamos de uma faixa licenciada, 100–115 BPM, com intro rarefeita, drops claros e final com acorde sustentado. As marcas ♪ abaixo dizem onde a edição sincroniza com a dinâmica; os cortes se ajustam ao BPM real quando a faixa chegar.', ''];
for (const ato of atos) {
  md.push(`## Ato ${ato.nome} · ${mmss(ato.telas[0].ini)}–${mmss(ato.telas.at(-1).ini + ato.telas.at(-1).dur)}`, '', '| Tela | Bloco | Início | Dur. | Texto em tela | Fundo | Grafite | Imagem | Movimento | Transição |', '|---|---|---|---|---|---|---|---|---|---|');
  for (const sc of ato.telas) {
    const texto = sc.nomes ? `nomes do bloco ${sc.b}` : sc.p.map((x) => x.slice(2).replace(/\|/g, ' ')).join(' ') || '—';
    const g = sc.p.find((x) => x.startsWith('g:')); const img = sc.escudo ? 'escudo oficial' : sc.flipbook ? 'fotos de grupo do ano' : sc.mosaico ? 'miniaturas do Echo TV' : (sc.fotos || []).map((f) => f.startsWith('?') ? f.slice(1) + ' (a definir)' : 'amostra').join(', ') || (sc.ref ? 'conforme styleframe' : '—');
    md.push(`| ${sc.id} | ${sc.b || '—'} | ${mmss(sc.ini)} | ${sc.dur.toFixed(1).replace('.', ',')} s | ${texto} | ${sc.ref ? 'styleframe ' + sc.ref : sc.f} | ${g ? up(g.slice(2)) : '—'} | ${img} | ${sc.m}${sc.musica ? ' ♪ ' + sc.musica : ''} | ${sc.t} |`);
  }
  md.push('');
}
md.push('## Pendências que afetam o storyboard', '',
  '- **Trilha:** faixa licenciada e BPM definem os tempos finais.',
  '- **Mídia a definir:** fotos de Gabi e Carol, bolas, rede, print do site, seletiva, Eduarda, jogo de torneio, Dia das Mães, aniversariantes, troféu, uniforme 2027, miniaturas do Echo TV e as fotos de grupo do flipbook (todas marcadas "?" nas pranchas).',
  '- **Dados em aberto (roteiro):** origem do 72; 144 h é estimativa; "mais presentes" cobre ago–dez; Dia da Mulher em 2026; formato dos empates; "maior fotógrafo esportivo da região"; autorização de nomes e imagens (blocos 23 e 25).',
  '- **Flipbook (' + SB.find((s) => s.flipbook).id + '):** é proposta sem texto, entre os blocos 57 e 58. Se não for aprovada, sai e o vídeo encurta 5 s.',
  '- **Duração:** o roteiro inteiro em tela dá ' + mmss(TOTAL) + '. Se a festa pedir algo mais curto, o caminho é o cliente indicar blocos a cortar (não resumimos texto).', '');
fs.writeFileSync(path.join(RAIZ, 'docs', 'storyboard.md'), md.join('\n'));
fs.writeFileSync(path.join(OUT, 'lista.json'), JSON.stringify({ telas: telas.map((s) => s.id), pranchas }));
console.log(`${SB.length} telas · ${mmss(TOTAL)} · ${pranchas.length} pranchas`);

// Style frames estáticos v2 (1920×1080) — só para aprovação de design. Não é o vídeo.
// Direção v2 (pedido do cliente): sem mascote; fotos coloridas em quadros que preenchem a tela,
// fileiras/colunas alternadas que se movem em sentidos opostos; tipografia irregular com variação de tamanho.
// Textos copiados literalmente de docs/roteiro-cliente.md (beat indicado em cada frame).
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, 'frames');
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const F = '../../materiais/fotos/';
const BRAND = '../brand/';
const FOTOS = ['comemoracao', 'treino-2025-12-23', 'equipe-central-volei', 'levantamento', 'amistoso-2026-04-11',
  'amistoso-grupo-grande', 'amistoso-2025-12-03', 'bandeira-gato-mvp', 'treino-2026-01-31', 'amistoso-2026-12-03'];
const foto = (i) => `${F}${FOTOS[((i % FOTOS.length) + FOTOS.length) % FOTOS.length]}.jpg`;

// ---------- mosaico de fotos ----------
// fileiras horizontais; as pares andam para a direita, as ímpares para a esquerda (setas só na anotação)
const mosaico = ({ rows = 4, w = 460, h = 300, gap = 22, angle = -8, start = 0, shift = 0.5, top = -260, left = -520, width = 3000 }) => {
  let html = '';
  for (let r = 0; r < rows; r++) {
    const off = (r % 2 ? -shift : 0) * (w + gap);
    let cards = '';
    for (let c = 0; c < Math.ceil(width / (w + gap)) + 1; c++)
      cards += `<div class="q" style="width:${w}px;height:${h}px;background-image:url(${foto(start + r * 3 + c)})"></div>`;
    html += `<div style="display:flex;gap:${gap}px;margin-bottom:${gap}px;transform:translateX(${off}px)">${cards}</div>`;
  }
  return `<div class="abs" style="left:${left}px;top:${top}px;width:${width}px;transform:rotate(${angle}deg);transform-origin:center">${html}</div>`;
};
// colunas verticais; alternam sentido para cima/baixo
const colunas = ({ cols = 2, w = 300, h = 400, gap = 20, x = 1300, start = 0, angle = 0 }) => {
  let html = '';
  for (let c = 0; c < cols; c++) {
    let cards = '';
    for (let r = 0; r < 5; r++)
      cards += `<div class="q" style="width:${w}px;height:${h}px;background-image:url(${foto(start + c * 4 + r)})"></div>`;
    html += `<div style="display:flex;flex-direction:column;gap:${gap}px;transform:translateY(${c % 2 ? -h * 0.55 : -h * 0.1}px)">${cards}</div>`;
  }
  return `<div class="abs" style="left:${x}px;top:-120px;display:flex;gap:${gap}px;transform:rotate(${angle}deg)">${html}</div>`;
};

// ---------- tipografia irregular ----------
// cada palavra/trecho com tamanho, peso, cor e deslocamento próprios
const w = (txt, size, o = {}) => `<span style="display:inline-block;font-size:${size}px;font-weight:${o.wt || 700};
  color:${o.c || 'inherit'};letter-spacing:${o.ls ?? (size > 200 ? '-.065em' : '-.045em')};line-height:${o.lh || .86};
  margin-left:${o.dx || 0}px;transform:translateY(${o.dy || 0}px);margin-right:${o.mr ?? .18 * size}px">${txt}</span>`;
const linha = (...ws) => `<div style="display:flex;align-items:baseline;flex-wrap:nowrap">${ws.join('')}</div>`;

const base = (body, bg = '#0A0A0B') => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face{font-family:Geist;src:url(../../materiais/fontes/Geist-Variable.woff2);font-weight:300 700}
:root{--amarelo:#FFD500;--preto:#0A0A0B;--grafite:#1A1A1E;--off:#F4F4F2;--cinza:#AEAEB3}
*{box-sizing:border-box;margin:0}
body{width:1920px;height:1080px;overflow:hidden;position:relative;background:${bg};font-family:Geist;color:var(--off);font-feature-settings:"tnum" 1}
.abs{position:absolute}
.safe{position:absolute;inset:54px 96px}
.q{flex:none;border-radius:22px;background-size:cover;background-position:center 35%}
.sf{position:absolute;right:24px;bottom:14px;font-size:14px;color:rgba(150,150,150,.75);font-weight:500;letter-spacing:.03em;
  background:rgba(10,10,11,.6);padding:4px 10px;border-radius:6px}
</style></head><body>${body}</body></html>`;
const tag = (s) => `<div class="sf">${s}</div>`;
const frames = {};

// SF01 — beat 4 — abertura: mosaico cheio + data monumental
frames['sf01-abertura'] = base(`
  ${mosaico({ rows: 4, start: 0 })}
  <div class="abs" style="inset:0;background:linear-gradient(100deg,rgba(10,10,11,.92) 0%,rgba(10,10,11,.75) 45%,rgba(10,10,11,.15) 80%)"></div>
  <div class="safe">
    <img src="${BRAND}monograma.svg" style="height:64px">
    <div class="abs" style="left:-8px;top:150px">
      ${linha(w('Tudo começou', 112), w('num dia', 56, { wt: 400, dy: -46 }))}
      ${linha(w('de ensaio,', 82, { wt: 400, dx: 140 }), w('em', 56, { wt: 300, dy: 10 }))}
      ${linha(w('29', 440, { c: 'var(--amarelo)', dx: -10 }), w('de<br>novembro', 120, { c: 'var(--amarelo)', lh: .9, dy: -40 }))}
      ${linha(w('de 2025.', 92, { c: 'var(--amarelo)', wt: 400, dx: 380, dy: -20 }))}
    </div>
  </div>${tag('SF01 · beat 4 · fileiras alternadas correm em sentidos opostos · fotos: amostras do Drive')}`);

// SF02 — beat 14 — pergunta + número: amarelo + colunas de fotos subindo/descendo
frames['sf02-numero'] = base(`
  ${colunas({ cols: 2, x: 1300, w: 300, h: 420, start: 2, angle: 6 })}
  <div class="safe" style="color:var(--preto)">
    ${linha(w('Quantos', 120), w('treinos', 64, { wt: 400, dy: -50 }))}
    ${linha(w('a gente fez?', 72, { wt: 400, dx: 110 }))}
    <div class="abs" style="left:-30px;top:250px">${linha(w('72', 720, { mr: 10 }), w('treinos.', 110, { dy: -60 }))}</div>
    <div class="abs" style="left:0;bottom:0">${linha(w('Um ano inteiro', 44, { wt: 400 }), w('de quadra.', 96, { dy: 8 }))}</div>
  </div>${tag('SF02 · beat 14 · colunas sobem e descem em sentidos opostos')}`, 'var(--amarelo)');

// SF03 — beat 23 — nomes da seletiva com escalas irregulares, faixas de foto em cima e embaixo
frames['sf03-nomes'] = base(`
  ${mosaico({ rows: 1, w: 300, h: 190, gap: 16, angle: -3, top: -60, left: -300, width: 2600, start: 4 })}
  ${mosaico({ rows: 1, w: 300, h: 190, gap: 16, angle: -3, top: 930, left: -460, width: 2600, start: 7, shift: 0.5 })}
  <div class="abs" style="left:96px;top:200px;width:1760px">
    ${linha(w('Jessica,', 170, { c: 'var(--amarelo)' }), w('Brabo,', 96, { dy: -60 }), w('Jasminy,', 210, { c: 'var(--off)' }))}
    ${linha(w('Gleice,', 110, { dx: 90, c: 'var(--cinza)' }), w('Juliana,', 190, { dx: 20, c: 'var(--amarelo)' }), w('Ana Alice,', 90, { dy: -70, dx: 40 }))}
    ${linha(w('Karen', 150, { c: 'var(--off)' }), w('e', 70, { wt: 300, c: 'var(--cinza)' }), w('Laura.', 230, { c: 'var(--amarelo)' }))}
  </div>
  <div class="abs" style="right:96px;top:820px;font-size:40px;font-weight:400;background:var(--preto);padding:6px 14px;border-radius:8px">Muitas delas estão com a gente até hoje.</div>
  ${tag('SF03 · beat 23 · faixas de cima e de baixo em sentidos opostos')}`);

// SF04 — beat 34 — placar com escalas irregulares sobre mosaico
frames['sf04-placar'] = base(`
  ${mosaico({ rows: 4, start: 3, angle: 8 })}
  <div class="abs" style="inset:0;background:rgba(10,10,11,.74)"></div>
  <div class="safe">
    ${linha(w('E o', 60, { wt: 400 }), w('resultado?', 110))}
    <div class="abs" style="left:-10px;top:190px">
      ${linha(w('10', 560, { c: 'var(--amarelo)', mr: 20 }))}
      ${linha(w('vitórias,', 120, { c: 'var(--amarelo)', dx: 40, dy: -10 }))}
    </div>
    <div class="abs" style="left:1120px;top:170px">${linha(w('5', 300, { mr: 26 }), w('empates e', 64, { wt: 400, dy: -30 }))}</div>
    <div class="abs" style="left:1040px;top:560px">${linha(w('9', 400, { c: 'var(--cinza)', mr: 26 }), w('derrotas.', 90, { c: 'var(--cinza)', dy: -40 }))}</div>
  </div>${tag('SF04 · beat 34 · "10 vitórias, 5 empates e 9 derrotas."')}`, 'var(--grafite)');

// SF05 — beats 29–32 — Echo TV: mosaico como parede de vídeos + 47 monumental
const play = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 64 64" style="vertical-align:middle"><rect width="64" height="64" rx="16" fill="#FFD500"/><path d="M25 19 L47 32 L25 45Z" fill="#0A0A0B"/></svg>`;
frames['sf05-echotv'] = base(`
  ${mosaico({ rows: 5, w: 380, h: 214, gap: 18, angle: 0, top: -40, left: -120, width: 2300, start: 1 })}
  <div class="abs" style="left:0;top:0;width:1200px;height:1080px;background:linear-gradient(90deg,rgba(10,10,11,.95) 55%,rgba(10,10,11,0))"></div>
  <div class="safe">
    ${linha(play(56), w('E no canal,', 64, { wt: 400, dx: 20 }), w('a gente registrou', 46, { wt: 300, dy: -24 }))}
    ${linha(w('tudo.', 130, { dx: 240 }))}
    <div class="abs" style="left:-14px;top:300px">${linha(w('47', 520, { c: 'var(--amarelo)', mr: 30 }))}</div>
    <div class="abs" style="left:0;top:780px">${linha(w('Treinos', 96), w('registrados', 56, { wt: 400, dy: -36 }))}</div>
  </div>${tag('SF05 · beat 30 (14 e 2 seguem o mesmo molde, uma tela cada) · fileiras em sentidos opostos')}`);

// SF06 — beats 59–60 — final: mosaico colorido + bloco amarelo
frames['sf06-final'] = base(`
  ${mosaico({ rows: 4, start: 5, angle: -8 })}
  <div class="abs" style="left:96px;top:120px;width:1180px;height:840px;background:var(--amarelo);border-radius:36px;color:var(--preto);padding:60px 70px">
    ${linha(w('2027', 400, { mr: 0 }))}
    ${linha(w('começa', 80, { wt: 400, dy: -10 }), w('agora.', 150, { dy: 0 }))}
    <div style="margin-top:70px">${linha(w('Vaga aberta.', 54, { wt: 400 }), w('Até 2027,', 54, { wt: 400 }), w('Echo.', 110, { dy: 6 }))}</div>
  </div>
  <img class="abs" src="${BRAND}escudo.svg" style="right:96px;bottom:54px;height:190px;background:#0A0A0B;border-radius:50%;padding:10px">
  ${tag('SF06 · beats 59–60 · fotos: amostras do Drive')}`);

for (const [k, v] of Object.entries(frames)) fs.writeFileSync(path.join(OUT, k + '.html'), v);
console.log(Object.keys(frames).join('\n'));

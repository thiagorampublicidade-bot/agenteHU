// Style frames estáticos (1920×1080) — só para aprovação de design. Não é o vídeo.
// Textos copiados literalmente de docs/roteiro-cliente.md (número do beat em cada frame).
// Uso: node build-frames.js  → gera design/frames/*.html
const fs = require('fs');
const path = require('path');
const { poses } = require('./mascote/poses.js');

const OUT = path.join(__dirname, 'frames');
fs.mkdirSync(OUT, { recursive: true });
const FOTOS = '../../materiais/fotos/';
const BRAND = '../brand/';

// ---------- elementos gráficos ----------
// listras onduladas (do uniforme): n linhas senoidais paralelas
const ondas = ({ w, h, n = 7, gap = 34, amp = 26, period = 420, sw = 14, color = '#0A0A0B', y0 = 40 }) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const y = y0 + i * gap;
    let p = `M-20,${y}`;
    for (let x = -20; x <= w + period; x += period / 2) {
      const dir = (Math.round((x + 20) / (period / 2)) % 2) ? -1 : 1;
      p += ` Q${x + period / 4},${y + amp * dir} ${x + period / 2},${y}`;
    }
    d += `<path d="${p}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${d}</svg>`;
};

const base = (body, { bg = '#0A0A0B', extraCss = '' } = {}) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face{font-family:Geist;src:url(../../materiais/fontes/Geist-Variable.woff2);font-weight:300 700}
:root{--amarelo:#FFD500;--amarelo-fundo:#E6C000;--preto:#0A0A0B;--grafite:#1A1A1E;--off:#F4F4F2;--cinza:#AEAEB3}
*{box-sizing:border-box;margin:0}
body{width:1920px;height:1080px;overflow:hidden;position:relative;background:${bg};font-family:Geist;color:var(--off);
  font-feature-settings:"tnum" 1}
.abs{position:absolute}
.safe{position:absolute;inset:54px 96px}
.num{font-weight:700;letter-spacing:-.06em;line-height:.8}
.sf{position:absolute;right:24px;bottom:16px;font-size:14px;color:rgba(128,128,128,.55);font-weight:500;letter-spacing:.04em}
${extraCss}</style></head><body>${body}</body></html>`;

const tag = (s) => `<div class="sf">${s}</div>`;
const pose = (k, cls = '') => `<div class="${cls}">${poses[k]}</div>`;

const frames = {};

// SF01 — beat 4 — abertura com foto
frames['sf01-abertura'] = base(`
  <div class="abs" style="right:0;top:0;width:980px;height:1080px;overflow:hidden">
    <img src="${FOTOS}equipe-central-volei.jpg" style="height:1080px;margin-left:-380px;filter:grayscale(1) contrast(1.08) brightness(.9)">
    <div class="abs" style="inset:0;background:linear-gradient(90deg,#0A0A0B 0%,rgba(10,10,11,0) 30%)"></div>
  </div>
  <div class="abs" style="left:-40px;bottom:-120px;opacity:1">${ondas({ w: 1000, h: 300, n: 5, gap: 40, amp: 30, period: 520, sw: 16, color: 'var(--amarelo)', y0: 60 })}</div>
  <div class="safe">
    <img src="${BRAND}monograma.svg" style="height:70px">
    <div class="abs" style="top:170px;left:0;width:860px">
      <div style="font-size:72px;font-weight:600;line-height:1.05;letter-spacing:-.02em">Tudo começou num dia de ensaio, em</div>
      <div class="num" style="font-size:190px;color:var(--amarelo);margin-top:34px">29 de<br>novembro</div>
      <div style="font-size:72px;font-weight:600;color:var(--amarelo);margin-top:22px;letter-spacing:-.02em">de 2025.</div>
    </div>
  </div>${tag('SF01 · beat 4 · foto: amostra do Drive')}`);

// SF02 — beat 14 — pergunta + número monumental (variações de amarelo usam ?y=)
const sf02 = (am) => base(`
  <div class="abs" style="inset:0;background:
    repeating-linear-gradient(45deg,transparent 0 58px,rgba(10,10,11,.07) 58px 61px),
    repeating-linear-gradient(-45deg,transparent 0 58px,rgba(10,10,11,.07) 58px 61px)"></div>
  <div class="safe" style="color:var(--preto)">
    <div style="font-size:60px;font-weight:600;letter-spacing:-.02em">Quantos treinos a gente fez?</div>
    <div class="abs" style="left:-22px;top:150px;display:flex;align-items:flex-end;gap:26px">
      <div class="num" style="font-size:640px">72</div>
      <div style="font-size:120px;font-weight:700;letter-spacing:-.04em;padding-bottom:24px">treinos.</div>
    </div>
    <div class="abs" style="left:0;bottom:0;font-size:56px;font-weight:500;letter-spacing:-.01em">Um ano inteiro de quadra.</div>
  </div>
  ${pose('surpreso', 'abs" style="right:40px;bottom:-30px;width:640px;height:640px')}
  ${tag('SF02 · beat 14' + (am ? ' · ' + am : ''))}`,
  { bg: am || 'var(--amarelo)', extraCss: am ? `:root{--amarelo:${am}}` : '' });
frames['sf02-numero'] = sf02();

// SF03 — beat 23 — cascata de nomes da seletiva
const nomes = ['Jessica', 'Brabo', 'Jasminy', 'Gleice', 'Juliana', 'Ana Alice', 'Karen', 'Laura'];
frames['sf03-nomes'] = base(`
  <div class="safe">
    <div style="display:flex;flex-wrap:wrap;gap:0 40px;align-items:baseline;width:1728px;margin-top:40px">
      ${nomes.map((n, i) => {
        const last = i === nomes.length - 1, pen = i === nomes.length - 2;
        const cor = i % 3 === 0 ? 'var(--amarelo)' : i % 3 === 1 ? 'var(--off)' : 'var(--cinza)';
        const sep = last ? '.' : pen ? '' : ',';
        return `<span style="font-size:196px;font-weight:700;letter-spacing:-.045em;line-height:1.05;color:${cor}">${n}<span style="color:#4a4a50">${sep}</span></span>${pen ? '<span style="font-size:90px;font-weight:300;color:var(--cinza)">e</span>' : ''}`;
      }).join('')}
    </div>
    <div class="abs" style="left:0;bottom:0;font-size:52px;font-weight:500;color:var(--off)">Muitas delas estão com a gente até hoje.</div>
  </div>
  ${pose('espiando', 'abs" style="right:60px;bottom:-20px;width:420px;height:420px')}
  ${tag('SF03 · beat 23')}`);

// SF04 — beat 34 — placar 10 · 5 · 9 sobre linhas de quadra
const card = (n, label, bg, fg, h, extra = '') => `
  <div style="position:relative;width:520px;height:${h}px;background:${bg};border-radius:28px;color:${fg};padding:40px 44px;display:flex;flex-direction:column;justify-content:flex-end">
    ${extra}
    <div class="num" style="font-size:300px">${n}</div>
    <div style="font-size:54px;font-weight:600;margin-top:22px;letter-spacing:-.02em">${label}</div>
  </div>`;
frames['sf04-placar'] = base(`
  <svg class="abs" style="inset:0" width="1920" height="1080">
    <g fill="none" stroke="rgba(244,244,242,.10)" stroke-width="6">
      <rect x="160" y="130" width="1600" height="900"/><line x1="960" y1="130" x2="960" y2="1030"/>
      <line x1="693" y1="130" x2="693" y2="1030"/><line x1="1227" y1="130" x2="1227" y2="1030"/>
    </g></svg>
  <div class="safe">
    <div style="font-size:64px;font-weight:600;letter-spacing:-.02em">E o resultado?</div>
    <div class="abs" style="left:0;right:0;bottom:0;display:flex;gap:44px;align-items:flex-end;justify-content:center">
      ${card('10', 'vitórias,', 'var(--amarelo)', 'var(--preto)', 800,
        `<div style="position:absolute;right:-30px;top:-10px;width:380px;height:380px">${poses['saltando-ataque']}</div>`)}
      ${card('5', 'empates e', 'var(--off)', 'var(--preto)', 560)}
      ${card('9', 'derrotas.', '#2A2A30', 'var(--off)', 640)}
    </div>
  </div>${tag('SF04 · beat 34 · texto do beat: "10 vitórias, 5 empates e 9 derrotas."')}`, { bg: 'var(--grafite)' });

// SF05 — beats 30–32 — Echo TV, barras proporcionais
const barra = (n, label, max, cor) => `
  <div style="display:flex;align-items:center;gap:40px;height:210px">
    <div class="num" style="width:300px;text-align:right;font-size:220px;color:${cor}">${n}</div>
    <div style="flex:1">
      <div style="font-size:46px;font-weight:600;margin-bottom:18px;letter-spacing:-.01em">${label}</div>
      <div style="height:44px;border-radius:22px;background:#222227;overflow:hidden">
        <div style="height:100%;width:${Math.max(3, (n / max) * 100)}%;background:${cor};border-radius:22px"></div></div>
    </div>
  </div>`;
frames['sf05-echotv'] = base(`
  <div class="safe">
    <div style="display:flex;align-items:center;gap:26px">
      <svg width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="var(--amarelo)"/><path d="M25 19 L47 32 L25 45Z" fill="#0A0A0B"/></svg>
      <div style="font-size:58px;font-weight:600;letter-spacing:-.02em">E no canal, a gente registrou tudo.</div>
    </div>
    <div class="abs" style="left:0;right:40px;top:230px">
      ${barra(47, 'Treinos registrados', 47, 'var(--amarelo)')}
      ${barra(14, 'Amistosos registrados', 47, 'var(--off)')}
      ${barra(2, 'Jogos de torneio registrados', 47, 'var(--cinza)')}
    </div>
  </div>${tag('SF05 · beats 29–32 (no vídeo, uma barra por tela)')}`);

// SF06 — beats 59–60 — encerramento
frames['sf06-final'] = base(`
  <div class="abs" style="left:0;top:0;width:820px;height:1080px;overflow:hidden">
    <img src="${FOTOS}comemoracao.jpg" style="height:1080px;margin-left:-700px;filter:grayscale(1) contrast(1.05)">
    <div class="abs" style="inset:0;background:linear-gradient(270deg,#0A0A0B 0%,rgba(10,10,11,0) 35%)"></div>
  </div>
  <div class="abs" style="left:0;top:-70px;width:820px">${ondas({ w: 820, h: 260, n: 5, gap: 38, amp: 26, period: 460, sw: 14, color: 'var(--amarelo)', y0: 60 })}</div>
  <div class="safe">
    <div class="abs" style="left:820px;top:120px;width:960px">
      <div class="num" style="font-size:300px;color:var(--amarelo)">2027</div>
      <div style="font-size:120px;font-weight:700;letter-spacing:-.04em;line-height:1;margin-top:20px">começa agora.</div>
      <div style="font-size:52px;font-weight:500;color:var(--cinza);margin-top:120px;line-height:1.25">Vaga aberta.<br><span style="color:var(--off)">Até 2027, Echo.</span></div>
    </div>
    <img class="abs" src="${BRAND}escudo.svg" style="right:0;bottom:0;height:200px">
  </div>
  <div class="abs" style="left:820px;bottom:0;width:240px;height:240px;background:var(--amarelo);border-radius:120px 120px 0 0;overflow:hidden">
    <div style="width:240px;height:240px;margin-top:10px">${poses.acenando}</div></div>
  ${tag('SF06 · beats 59–60 · foto: amostra do Drive')}`);

for (const [k, v] of Object.entries(frames)) fs.writeFileSync(path.join(OUT, k + '.html'), v);
for (const am of ['#FFB600', '#FFD500', '#FBC23B'])
  fs.writeFileSync(path.join(OUT, `sf02-amarelo-${am.slice(1)}.html`), sf02(am));
console.log(fs.readdirSync(OUT).join('\n'));

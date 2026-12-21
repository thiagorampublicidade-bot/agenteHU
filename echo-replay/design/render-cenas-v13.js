// Renderiza as telas v13: quadro final de cada tela (PNG 1920×1080), pranchas por ato e, com VIDEO=1,
// a animação de cada tela (30 fps) e o animatic completo (concatenação, sem trilha, cortes secos).
// Uso: node design/render-cenas-v13.js [C01,C02,...]   ·   VIDEO=1 node design/render-cenas-v13.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process');
const OUT = path.join(__dirname, '..', 'previews', 'v13', 'cenas'), HT = path.join(OUT, 'html'), VD = path.join(OUT, 'video');
const lista = JSON.parse(fs.readFileSync(path.join(OUT, 'lista.json')));
const so = process.argv[2] ? process.argv[2].split(',') : null;
const VIDEO = !!process.env.VIDEO, PAR = 4;

async function quadroFinal(b, c) {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.join(HT, c.id + '.html')); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => quadro(99)); await p.waitForTimeout(120);
  await p.screenshot({ path: path.join(OUT, c.id + '.png') }); await p.close();
}
async function animacao(b, c) {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.join(HT, c.id + '.html')); await p.evaluate(() => document.fonts.ready);
  const n = Math.round(c.total * 30);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '17', '-preset', 'medium', '-r', '30', path.join(VD, c.id + '.mp4')]);
  const fim = new Promise((ok, erro) => ff.on('close', (k) => k ? erro(new Error('ffmpeg ' + k)) : ok()));
  for (let i = 0; i < n; i++) {
    await p.evaluate((s) => quadro(s), i / 30);
    const png = await p.screenshot({ type: 'png' });
    if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await fim; await p.close();
}
async function emParalelo(itens, fn) { let i = 0; await Promise.all(Array.from({ length: PAR }, async () => { while (i < itens.length) { const c = itens[i++]; await fn(c); } })); }

function pranchas() {
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const atos = []; for (const c of lista) { if (c.ato) atos.push({ nome: c.ato, telas: [] }); atos.at(-1).telas.push(c); }
  const nomes = [];
  atos.forEach((ato, ai) => { for (let i = 0; i < ato.telas.length; i += 12) {
    const n = Math.ceil(ato.telas.length / 12), parte = n > 1 ? ` <span style="color:#AEAEB3">(${i / 12 + 1}/${n})</span>` : '';
    const nome = `prancha-${String(ai + 1).padStart(2, '0')}${n > 1 ? String.fromCharCode(97 + i / 12) : ''}`; const tel = ato.telas.slice(i, i + 12);
    fs.writeFileSync(path.join(OUT, nome + '.html'), `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url(../../../materiais/fontes/Archivo-Variable.woff2);font-weight:100 900;font-stretch:62% 125%}
*{box-sizing:border-box;margin:0}body{width:1920px;background:#141416;color:#F4F4F2;font-family:Archivo;padding:40px 48px 30px}
h1{font-weight:900;font-stretch:125%;font-size:46px;letter-spacing:-.02em}h1 span{color:#FFD500}
.sub{font-stretch:72%;font-weight:500;font-size:22px;letter-spacing:.06em;color:#AEAEB3;margin:6px 0 24px}
.g{display:grid;grid-template-columns:repeat(3,592px);gap:28px 24px}.c img{width:592px;height:333px;display:block;border:1px solid #2a2a2e}
.l1{margin-top:10px;font-weight:700;font-size:21px}.l1 b{color:#FFD500}.l2,.l3{font-stretch:80%;font-size:18px;line-height:1.3;color:#C9C9CE;margin-top:4px}.l3{color:#8E8E95}
</style></head><body><h1><span>ATO ${esc(ato.nome)}</span>${parte}</h1>
<div class="sub">ECHO REPLAY 2026 · TELAS V13 (SPRAY) · ${mmss(ato.telas[0].ini)}–${mmss(ato.telas.at(-1).ini + ato.telas.at(-1).total)} · FOTOS: AMOSTRAS DE MARCAÇÃO</div>
<div class="g">${tel.map((c) => `<div class="c"><img src="${c.id}.png"><div class="l1"><b>${c.id}</b> · ${c.b ? 'bloco ' + c.b : 'sem texto'} · ${mmss(c.ini)} · ${c.total.toFixed(1).replace('.', ',')} s · layout ${c.modelo}${c.niveis.length ? ' · ' + c.niveis.join(', ') : ''}</div>
<div class="l2">${esc(c.m)}</div><div class="l3">→ ${esc(c.t)}${c.musica ? ' · ♪ ' + esc(c.musica) : ''}</div></div>`).join('')}</div></body></html>`);
    nomes.push(nome);
  } });
  return nomes;
}

(async () => {
  const b = await chromium.launch();
  const alvo = lista.filter((c) => !so || so.includes(c.id));
  await emParalelo(alvo, (c) => quadroFinal(b, c));
  console.log(alvo.length, 'quadros finais');
  if (!so) { for (const nome of pranchas()) { const p = await b.newPage({ viewport: { width: 1920, height: 1000 } }); await p.goto('file://' + path.join(OUT, nome + '.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200); await p.screenshot({ path: path.join(OUT, nome + '.png'), fullPage: true }); await p.close(); } console.log('pranchas ok'); }
  if (VIDEO) {
    fs.mkdirSync(VD, { recursive: true }); let feitos = 0;
    await emParalelo(alvo, async (c) => { await animacao(b, c); if (++feitos % 10 === 0) console.log(feitos, 'animações'); });
    if (!so) {
      fs.writeFileSync(path.join(VD, 'concat.txt'), lista.map((c) => `file '${c.id}.mp4'`).join('\n'));
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(VD, 'concat.txt'), '-c', 'copy', path.join(OUT, 'animatic-v13.mp4')]);
      console.log('animatic ok');
    }
  }
  await b.close();
})();

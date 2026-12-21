// Renderiza os testes v13: quadro final (1920×1080), recorte do grafite a 100%, detalhe a 200%
// (o asset é pintado a 2×) e a animação da formação dos traços (MP4, 30 fps, resolução final).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const OUT = path.join(__dirname, '..', 'previews', 'v13');
const testes = JSON.parse(fs.readFileSync(path.join(OUT, 'testes.json')));
const so = process.argv[2]; // opcional: renderizar só um teste
(async () => {
  const b = await chromium.launch();
  for (const t of testes) {
    if (so && !t.nome.includes(so)) continue;
    const url = 'file://' + path.join(OUT, 'html', t.nome + '.html');
    const r = t.recorte, pad = 40;
    const clip = { x: Math.max(0, r.x - pad), y: Math.max(0, r.y - pad) }; clip.width = Math.min(1920 - clip.x, r.w + pad * 2); clip.height = Math.min(1080 - clip.y, r.h + pad * 2);
    for (const [dsf, suf] of [[1, ''], [2, '-detalhe-200']]) {
      const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: dsf });
      await p.goto(url); await p.evaluate(() => document.fonts.ready); await p.evaluate(() => quadro(99)); await p.waitForTimeout(150);
      if (dsf === 1) { await p.screenshot({ path: path.join(OUT, t.nome + '.png') }); await p.screenshot({ path: path.join(OUT, t.nome + '-recorte-100.png'), clip }); }
      else await p.screenshot({ path: path.join(OUT, t.nome + suf + '.png'), clip: { x: clip.x + clip.width * .05, y: clip.y, width: Math.min(900, clip.width * .55), height: clip.height } });
      await p.close();
    }
    if (process.env.SEM_VIDEO) continue;
    const dir = path.join(OUT, 'quadros-' + t.nome); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
    await p.goto(url); await p.evaluate(() => document.fonts.ready);
    const n = Math.ceil(t.total * 30);
    for (let i = 0; i < n; i++) { await p.evaluate((s) => quadro(s), i / 30); await p.screenshot({ path: path.join(dir, String(i).padStart(4, '0') + '.png') }); }
    await p.close();
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '30', '-i', path.join(dir, '%04d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-preset', 'slow', path.join(OUT, t.nome + '-animacao.mp4')]);
    fs.rmSync(dir, { recursive: true, force: true });
    console.log(t.nome, n, 'quadros');
  }
  await b.close();
})();

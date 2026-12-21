// Revisão: renderiza quadros em instantes escolhidos (segundos do filme) e monta folhas de contato.
// node scripts/quadros.mjs saida/ 1.2 3.4 ...   (ou CENAS=S01,S02 para 3 quadros por cena)
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import fs from 'fs'; import path from 'path';
const BIN = process.env.REMOTION_BROWSER || '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const [out, ...ts] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const cenas = JSON.parse(fs.readFileSync('src/dados/cenas.json', 'utf8')); let a = 0; const ini = {}; for (const c of cenas) { ini[c.id] = [a, c.dur]; a += c.dur; }
let tempos = ts.map(Number);
if (process.env.CENAS) for (const id of process.env.CENAS.split(',')) { const [s, d] = ini[id]; for (const f of (process.env.FRACS || '.25,.6,.95').split(',').map(Number)) tempos.push(+(s + d * f).toFixed(2)); }
const serve = await bundle({ entryPoint: path.resolve('src/index.ts') });
const comp = await selectComposition({ serveUrl: serve, id: 'EchoReplay', browserExecutable: BIN, chromiumOptions: { gl: 'swangle' } });
for (const t of tempos) { const f = Math.min(comp.durationInFrames - 1, Math.round(t * 30));
  await renderStill({ serveUrl: serve, composition: comp, frame: f, output: path.join(out, String(f).padStart(5, '0') + '.jpg'), imageFormat: 'jpeg', jpegQuality: 85, browserExecutable: BIN, chromiumOptions: { gl: 'swangle' }, scale: .5 }); }
console.log('ok', tempos.length);

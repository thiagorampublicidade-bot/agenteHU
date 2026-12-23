// Preparação antes de abrir o Studio ou renderizar:
// 1. Fotos: procura materiais/fotos/v14/NN.(jpg|jpeg|png|webp) e copia para public/fotos/ (fora do git).
//    Se existir NN-recorte.png (fundo removido), ele é usado nos espaços marcados como recorte.
// 2. Grafite: pré-calcula os traços do lettering (motor v13) para cada palavra de sprays-def.json.
// 3. Copia o motor de spray v13 (fonte única em design/sistema/spray/motor.js).
const fs = require('fs'); const path = require('path');
const R = path.resolve(__dirname, '..'); const ECHO = path.resolve(R, '..');
const { FOTOS, arquivo } = require(path.join(ECHO, 'design/v14/fotos.js'));
const { sprayAjustado } = require(path.join(ECHO, 'design/sistema/cena.js'));
fs.mkdirSync(path.join(R, 'public/fotos'), { recursive: true }); fs.mkdirSync(path.join(R, 'src/gerado'), { recursive: true });
for (const f of fs.readdirSync(path.join(R, 'public/fotos'))) fs.unlinkSync(path.join(R, 'public/fotos', f));
const fotos = {}; let n = 0;
for (const [id, F] of Object.entries(FOTOS)) {
  const a = arquivo(id); let rec = null;
  for (const e of ['png', 'webp']) { const p = path.join(ECHO, `materiais/fotos/v14/${id}-recorte.${e}`); if (fs.existsSync(p)) rec = p; }
  if (a) { const nome = `${id}${path.extname(a).toLowerCase()}`; fs.copyFileSync(a, path.join(R, 'public/fotos', nome)); n++; }
  if (rec) fs.copyFileSync(rec, path.join(R, 'public/fotos', path.basename(rec)));
  fotos[id] = { nome: F.nome, orig: F.orig, arquivo: a ? `fotos/${id}${path.extname(a).toLowerCase()}` : null, recorte: rec ? `fotos/${path.basename(rec)}` : null };
}
fs.writeFileSync(path.join(R, 'src/gerado/fotos.json'), JSON.stringify(fotos, null, 1));
const defs = JSON.parse(fs.readFileSync(path.join(R, 'src/dados/sprays-def.json'), 'utf8')); const sp = {};
for (const [k, d] of Object.entries(defs)) {
  const s = sprayAjustado(d.texto, d);
  if (d.params) { // V14.3: ajuste fino por grafite (ex.: traço mais encorpado), com a caixa de tinta acompanhando
    const r0 = s.caixa * s.spec.params.espessura / 2; s.spec.params = { ...s.spec.params, ...d.params }; const dr = s.caixa * s.spec.params.espessura / 2 - r0;
    s.tinta = { x0: s.tinta.x0 - dr, y0: s.tinta.y0 - dr, w: s.tinta.w + 2 * dr, h: s.tinta.h + 2 * dr }; }
  sp[k] = { spec: s.spec, tinta: { x0: s.tinta.x0, y0: s.tinta.y0, w: s.tinta.w, h: s.tinta.h }, largura: s.spec.largura, altura: s.spec.altura };
}
fs.writeFileSync(path.join(R, 'src/gerado/sprays.json'), JSON.stringify(sp));
fs.copyFileSync(path.join(ECHO, 'design/sistema/spray/motor.js'), path.join(R, 'src/gerado/motor.js'));
fs.writeFileSync(path.join(R, 'src/gerado/audio.json'), JSON.stringify({ trilha: fs.existsSync(path.join(R, 'public/audio/trilha-provisoria.wav')), grito: fs.existsSync(path.join(R, 'public/audio/grito.wav')), gritoVideo: fs.existsSync(path.join(R, 'public/videos/grito.mp4')), v15: fs.existsSync(path.join(R, 'public/audio/v15/echo-replay-v15-master-redes.wav')) }));  // V15: mix final (trilha + efeitos + grito) substitui a trilha provisória
console.log(`prep: ${n}/${Object.keys(FOTOS).length} fotos encontradas · ${Object.keys(sp).length} grafites`);

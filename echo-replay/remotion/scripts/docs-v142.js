// Gera docs/v14.2: storyboard (cenas com timecode e textos) e mapa de fotos numerado (status + onde aparece).
const fs = require('fs'), path = require('path'); const R = path.resolve(__dirname, '..'); const D = path.join(R, '../docs/v14.2');
const C = require(path.join(R, 'src/dados/cenas.json')); const F = require(path.join(R, 'src/gerado/fotos.json'));
const tc = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;
const ATO = { 1: 'Se você pudesse voltar', 2: 'Onde tudo começou', 3: 'Escolhemos estar aqui', 4: 'Novos rostos, novas histórias', 5: 'O que não aparece no placar', 6: 'Dentro de quadra', 7: 'O primeiro troféu · patrocinadores', 8: '2027', 9: 'Para todas nós' };
const USO = { S01: '40', S03: '36 25 35 24 44 29', S04: '01', S05: '41 42 43 01', S06: '02', S07: '03', S12: '04 05', S13: '04 05 03', S15: '06–13', S16: '06–13', S17: '14–21', S18: '06–21',
  S18M: '45', S19: '23', S20: '24 25 26 27', S23: '31 32 28 44 29', S28: '33', S30: '33 34', S31: '35', S33: '36', S34: '36', S35: '36', S36: '37', S36P: '46 47 48', S39: '38', S42: '01 06–21 33 03 37 35 34', S43: '01 39' };
let t = 0, sb = `# ECHO REPLAY 2026 — V14.2 · storyboard\n\n1920 × 1080 · 30 fps · ${C.length} cenas · duração ${tc(C.reduce((a, c) => a + c.dur, 0))}\n\n| Cena | Ato | Entra | Dur. | Fotos | Textos na tela |\n|---|---|---|---|---|---|\n`;
for (const c of C) { sb += `| ${c.id} | ${c.ato} · ${ATO[c.ato]} | ${tc(t)} | ${c.dur}s | ${USO[c.id] || '—'} | ${c.textos.join(' / ') || '(sem texto)'} |\n`; t += c.dur; }
fs.writeFileSync(path.join(D, 'storyboard.md'), sb);
const usa = (id) => Object.entries(USO).filter(([, v]) => v.split(' ').some((x) => { if (x === id) return true; const m = x.match(/^(\d+)–(\d+)$/); return m && +id >= +m[1] && +id <= +m[2]; })).map(([k]) => k).join(', ');
let mp = `# V14.2 · mapa de fotos (numeração da V14 preservada)\n\n| Nº | Foto | Status | Cenas |\n|---|---|---|---|\n`; let csv = 'num,foto,status,cenas\n';
for (const id of [...Object.keys(F), '22'].sort()) { const f = F[id]; const st = id === '22' ? 'DESATIVADA (removida do vídeo)' : f.arquivo ? 'arquivo real' : 'PENDENTE (placeholder)';
  const nome = id === '22' ? '—' : f.nome; mp += `| ${id} | ${nome} | ${st} | ${id === '22' ? '—' : usa(id) || '—'} |\n`; csv += `${id},"${nome}",${st},"${id === '22' ? '' : usa(id)}"\n`; }
fs.writeFileSync(path.join(D, 'mapa-fotos.md'), mp); fs.writeFileSync(path.join(D, 'mapa-fotos.csv'), csv);
console.log('docs ok');

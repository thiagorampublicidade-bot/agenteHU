// Gera docs/v14.3: storyboard (cenas com timecode e textos) e mapa de fotos numerado (status + onde aparece).
const fs = require('fs'), path = require('path'); const R = path.resolve(__dirname, '..'); const D = path.join(R, '../docs/v14.3');
const C = require(path.join(R, 'src/dados/cenas.json')); const F = require(path.join(R, 'src/gerado/fotos.json'));
const tc = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;
const ATO = { 1: 'Se você pudesse voltar', 2: 'Onde tudo começou', 3: 'Escolhemos estar aqui', 4: 'Novos rostos, novas histórias', 5: 'O que não aparece no placar', 6: 'Dentro de quadra', 7: 'O primeiro troféu · patrocinadores', 8: '2027', 9: 'Para todas nós' };
const USO = { S01: '40', S03: '49–61 70–80', S05: '82–85 63–69 42 43 01', S06: '02', S07: '03', S12: '04 05', S13: '04 05 03', S15: '06–13', S26: '86 88', S16: '06–13', S17: '14–21', S18: '06–21',
  S18M: '45', S19: '23', S20: '24 25 26 27', S23: '31 V02 (vídeo) 28 44 29', S28: '87 14 89', S30: '33 81', S31: 'V01 (vídeo)', S33: '37', S34: '37', S35: '37', S36: '37', S36P: 'marcas oficiais', S39: '38', S42: '01 06–21 33 32 34 35 28', S43: '01 39' };
let t = 0, sb = `# ECHO REPLAY 2026 — V14.3 · storyboard\n\n1920 × 1080 · 30 fps · ${C.length} cenas · duração ${tc(C.reduce((a, c) => a + c.dur, 0))}\n\n| Cena | Ato | Entra | Dur. | Fotos | Textos na tela |\n|---|---|---|---|---|---|\n`;
for (const c of C) { sb += `| ${c.id} | ${c.ato} · ${ATO[c.ato]} | ${tc(t)} | ${c.dur}s | ${USO[c.id] || '—'} | ${c.textos.join(' / ') || '(sem texto)'} |\n`; t += c.dur; }
fs.writeFileSync(path.join(D, 'storyboard.md'), sb);
const usa = (id) => Object.entries(USO).filter(([, v]) => v.split(' ').some((x) => { if (x === id) return true; const m = x.match(/^(\d+)–(\d+)$/); return m && +id >= +m[1] && +id <= +m[2]; })).map(([k]) => k).join(', ');
let mp = `# V14.3 · mapa de fotos (numeração da V14 preservada; 49–69 novas na V14.3; 70–89 novas na V14.3b)\n\n| Nº | Foto | Status | Cenas |\n|---|---|---|---|\n`; let csv = 'num,foto,status,cenas\n';
for (const id of [...Object.keys(F), '22'].filter((id) => !['30', '36', '41', '46', '47', '48'].includes(id)).sort()) { const f = F[id]; const st = id === '22' ? 'DESATIVADA (removida do vídeo)' : f.arquivo ? 'arquivo real' : 'PENDENTE (placeholder)';
  const nome = id === '22' ? '—' : f.nome; mp += `| ${id} | ${nome} | ${st} | ${id === '22' ? '—' : usa(id) || '—'} |\n`; csv += `${id},"${nome}",${st},"${id === '22' ? '' : usa(id)}"\n`; }
fs.writeFileSync(path.join(D, 'mapa-fotos.md'), mp); fs.writeFileSync(path.join(D, 'mapa-fotos.csv'), csv);
console.log('docs ok');

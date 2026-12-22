// Mapa de fotos V14.1 (01–39, em ordem numérica) com timecodes do animatic e posição de cada espaço.
const fs = require('fs'), path = require('path'); const R = path.resolve(__dirname, '..');
const CENAS = require(path.join(R, 'src/dados/cenas.json')); const FOTOS = require(path.join(R, 'src/gerado/fotos.json'));
const INI = {}; let a = 0; for (const c of CENAS) { INI[c.id] = a; a += c.dur; }
const tc = (s) => { const f = Math.round(s * 30); return `${Math.floor(f / 1800)}:${String(Math.floor(f / 30) % 60).padStart(2, '0')}.${String(f % 30).padStart(2, '0')}`; };
// [id, cena, entra, sai, x, y, w, h, uso]
const U = [
 ['01','S04',.45,4.5,0,0,1920,1080,'vista dentro dos algarismos da data (máscara de texto) e depois em tela cheia'],['01','S05',0,6,0,0,1920,1080,'tela cheia, aproximação lenta (1,12→1,03)'],
 ['01','S42',0,2.3,0,0,1920,1080,'tela cheia escurecida 15% — "Para quem estava lá no primeiro dia."'],['01','S43',0,3.2,0,0,1920,1080,'base da transição 01 → 39 (linha amarela varre)'],
 ['02','S06',.15,5,90,170,1020,680,'foto impressa que pousa na mesa, rotação −2,5°'],
 ['03','S07',0,5,0,0,1920,1080,'tela cheia; linhas da quadra só na metade inferior'],['03','S13',0,3.5,760,380,480,270,'foto impressa no mural'],['03','S42',7,9.5,80,90,860,484,'colagem de coletivas (fundadoras)'],
 ['04','S12',0,5.5,210,330,600,750,'RECORTE sem fundo; sobe com mola'],['04','S13',0,3.5,300,360,422,238,'miniatura da composição Gabi × Carol'],
 ['05','S12',0,5.5,1130,330,600,750,'RECORTE sem fundo; sobe com mola'],['05','S13',0,3.5,300,360,422,238,'miniatura da composição Gabi × Carol'],
];
const SA = ['06','07','08','09'], SB = ['10','11','12','13']; const YA = [120,60,150,90], YB = [90,150,60,120];
SA.forEach((id, i) => U.push([id,'S15',.1 + i * .18,4.4,110 + i * 440,YA[i],390,520,'seletiva, grupo 1 (persiana + faixa com nome)']));
SB.forEach((id, i) => U.push([id,'S15',3.9 + i * .16,8,110 + i * 440,YB[i],390,520,'seletiva, grupo 2']));
[...SA, ...SB].forEach((id, i) => U.push([id,'S16',0,3,120 + i * 214,80,180,240,'faixa das 8 da seletiva']));
['14','15','16','17','18','19','20','21','22'].forEach((id, i) => { const tr = Math.floor(i / 3), j = i % 3; const e = [.55, 3.6, 6.6][tr]; U.push([id,'S17',e - .5,[3.4,6.4,9][tr],160 + j * 560,150,480,600,`chegadas, trio ${tr + 1} — mesmo tamanho para todas`]); });
for (let i = 0; i < 17; i++) { const id = String(6 + i).padStart(2, '0'), c = i % 5, l = Math.floor(i / 5); U.push([id,'S18',0,5.5,960 + c * 182 + (l % 2) * 36,70 + l * 245,168,210,'mosaico das 17']); U.push([id,'S42',2.3,4.7,'trilho',200,230,290,'trilho de retratos em movimento']); }
U.push(['23','S19',0,8,0,0,1120,1080,'metade esquerda (foto vertical do Drive), travelling lateral lento; texto à direita sobre degradê']);
U.push(['24','S20',0,3,760,250,400,500,'painel no mural (bolas novas)'],['25','S20',.8,4,1300,300,760,428,'painel no mural (rede)'],['26','S20',2,5.5,2230,280,720,405,'tela de laptop (site) — mural de 3840 px'],['27','S20',3,6,3060,280,720,405,'tela de monitor (assistente) — sem dados pessoais']);
U.push(['28','S23',5,9.2,0,0,1920,1080,'tela cheia — "As amizades que começaram aqui."']);
U.push(['29','S01',0,3.7,'faixa',150,1180,230,'fragmento em faixa (memória recuperada)'],['29','S01',1.5,2.3,0,0,1920,1080,'tela cheia breve'],['29','S03',3.5,4.3,0,0,1920,1080,'lampejo da rebobinagem'],['29','S23',8.2,12,0,0,1920,1080,'tela cheia — frase longa']);
U.push(['30','S01',0,3.7,'faixa',430,1160,220,'fragmento em faixa'],['30','S03',2.9,3.5,0,0,1920,1080,'lampejo da rebobinagem'],['30','S24',0,4.5,1090,218,480,600,'foto no álbum (página direita), sem texto']);
U.push(['31','S23',.1,5.4,170,150,520,650,'foto impressa — "As risadas."'],['31','S24',0,4.5,290,208,300,375,'álbum (página esquerda)']);
U.push(['32','S23',2.7,5.4,880,250,840,560,'foto impressa — "As resenhas."'],['32','S24',0,4.5,550,598,360,240,'álbum (página esquerda)']);
U.push(['33','S01',.4,5.2,0,0,1920,1080,'faixa e depois tela cheia'],['33','S03',2.3,2.9,0,0,1920,1080,'lampejo da rebobinagem'],['33','S28',0,5,0,0,1920,1080,'três enquadramentos com corte seco (1,06 / 1,38 / 1,70)'],['33','S30',0,5,0,0,958,700,'metade esquerda — início do ano'],['33','S42',4.7,7,0,0,1920,1080,'tela cheia — "Para quem dividiu a quadra..."']);
U.push(['34','S30',.2,5,962,0,958,700,'metade direita — fim do ano'],['34','S42',7,9.5,1020,480,760,428,'colagem de coletivas']);
U.push(['35','S02',0,4,0,0,1920,1080,'tela cheia: zoom rápido e congelamento'],['35','S03',0,2.3,0,0,1920,1080,'tela cheia que escurece e inicia a rebobinagem'],['35','S31',0,4.5,0,0,1920,1080,'aceleração → congelamento, círculo vira ondas'],['35','S42',7,9.5,140,500,760,428,'colagem de coletivas']);
U.push(['36','S33',0,4.5,0,0,1920,1080,'macro (×2,5–2,7) do topo com luz rasante'],['36','S34',0,5.5,0,0,1920,1080,'macro (×2,2–2,35) da base'],['36','S35',.9,6,730,70,460,720,'RECORTE inteiro, revelado pela luz']);
U.push(['37','S36',0,5.5,0,0,1920,1080,'revelado por círculo a partir do troféu; 2 s de contemplação'],['37','S42',7,9.5,980,70,860,484,'colagem de coletivas']);
U.push(['38','S39',2.2,7,'3 janelas',0,640,1080,'três janelas diagonais, cada uma com seu recorte (×2,4 / ×3,2 / ×2,8)']);
U.push(['39','S43',1,7.5,0,0,1920,1080,'revelada pela linha amarela sobre a 01; mesma câmera']);
U.sort((x, y) => x[0].localeCompare(y[0]) || (INI[x[1]] + x[2]) - (INI[y[1]] + y[2]));
let md = `# Mapa de fotos — V14.1 (animatic)\n\nGerado por \`remotion/scripts/mapa.js\` a partir dos tempos de \`src/dados/cenas.json\`. Timecodes em m:ss.qq (30 qps). Posições em px no quadro 1920 × 1080 (x, y = canto superior esquerdo do espaço).\n\nPara substituir: salve \`NN.jpg\` (ou png/webp) em \`echo-replay/materiais/fotos/v14/\`; recortes sem fundo como \`NN-recorte.png\`. Rode \`npm run render\` (ou \`npm run prep\` + Studio). Ajustes finos por foto em \`remotion/src/dados/ajustes.json\`: \`{"23": {"escala": 1.1, "dx": -3, "dy": 2, "foco": [40, 30], "escurecer": .1}}\` (dx/dy em % do espaço; foco em % da imagem).\n\n| Foto | Descrição | Original | Cena | Entra | Sai | X | Y | L × A | Uso |\n|---|---|---|---|---|---|---|---|---|---|\n`;
let csv = 'foto,descricao,original,cena,entra,sai,x,y,largura,altura,uso\n';
for (const [id, c, e, s, x, y, w, h, u] of U) { const F = FOTOS[id]; md += `| ${id} | ${F.nome} | ${F.orig} | ${c} | ${tc(INI[c] + e)} | ${tc(INI[c] + s)} | ${x} | ${y} | ${w} × ${h} | ${u} |\n`;
  csv += [id, F.nome, F.orig, c, tc(INI[c] + e), tc(INI[c] + s), x, y, w, h, u].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',') + '\n'; }
const usadas = new Set(U.map((u) => u[0])); const falta = Object.keys(FOTOS).filter((k) => !usadas.has(k));
md += `\n${usadas.size}/39 fotos com espaço definido${falta.length ? ' · sem uso: ' + falta.join(', ') : ''}.\n`;
const D = path.join(R, '../docs/v14.1'); fs.mkdirSync(D, { recursive: true }); fs.writeFileSync(path.join(D, 'mapa-fotos.md'), md); fs.writeFileSync(path.join(D, 'mapa-fotos.csv'), csv);
console.log('mapa', U.length, 'usos ·', usadas.size, 'fotos', falta);

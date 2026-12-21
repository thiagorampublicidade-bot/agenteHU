// Escreve docs/cenas-v13.md a partir de previews/v13/cenas/lista.json (gerado por build-cenas-v13.js).
const fs = require('fs'), path = require('path');
const RAIZ = path.join(__dirname, '..');
const L = JSON.parse(fs.readFileSync(path.join(RAIZ, 'previews', 'v13', 'cenas', 'lista.json')));
const SB = require('./storyboard.js');
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`.replace(/:60$/, ':59');
const tot = L.reduce((a, c) => a + c.total, 0), totSB = L.reduce((a, c) => a + c.durStoryboard, 0);
const cont = { clean: 0, expressive: 0, hero: 0 }; L.forEach((c) => c.niveis.forEach((n) => cont[n]++)); const nG = cont.clean + cont.expressive + cont.hero;
const mod = {}; L.forEach((c) => { mod[c.modelo] = (mod[c.modelo] || 0) + 1; });
const NOME = { A: 'Estrutural', B: 'Sobreposição', C: 'Contraste lateral', D: 'Intervenção diagonal', E: 'Grafite protagonista', F: 'Tipografia + fotografia' };
const md = ['# Telas v13 — sistema de spray aplicado ao storyboard', '',
  `${L.length} telas · duração **${mmss(tot)}** (storyboard: ${mmss(totSB)}). Gerado por \`design/build-cenas-v13.js\`; quadros, pranchas e animatic em \`previews/v13/cenas/\` (fora do git).`, '',
  '## Regras aplicadas', '',
  '- **Texto:** só o do roteiro, conferido automaticamente (60/60 blocos). Mudam só a caixa alta e as quebras de linha. A quebra automática divide dentro das linhas originais, no máximo em 3 linhas, e apenas quando a estrutura ficaria pequena.',
  '- **Ordem de leitura:** cada elemento entra na ordem do texto, seja tipografia estrutural (máscara precisa, sem elástico) ou spray (escrita na ordem dos traços). As fotos entram depois, uma por vez, colocadas à mão.',
  '- **Contraste sem sombra:**',
  '  - preto: estrutura off-white, número amarelo, spray amarelo (branco quando há número amarelo);',
  '  - amarelo: estrutura e spray pretos (branco só sobre o preto do 10);',
  '  - papel: estrutura e spray pretos (amarelo só sobre o cartão preto do 5).',
  '- **Escorridos:** nunca em C, Ç, G, O, Q, S, U nem em acentos. Uma gota nessas letras muda a leitura (C vira Ç, O vira Q).',
  '- **Espaçamento do lettering:** aberto por colisão, para que hastes vizinhas (I + N) não se fundam com o traço grosso.',
  `- **Níveis:** clean ${cont.clean} (${Math.round(cont.clean / nG * 100)}%) · expressive ${cont.expressive} (${Math.round(cont.expressive / nG * 100)}%) · hero ${cont.hero} (${Math.round(cont.hero / nG * 100)}%), em ${nG} telas com grafite.`,
  `- **Layouts:** ${Object.entries(mod).sort().map(([k, v]) => `${k} ${NOME[k]} (${v})`).join(' · ')}.`,
  '- **Telas aprovadas reaproveitadas:** C21 = teste 02, C61 = teste 01, C95 = teste 03 (fundo papel, como aprovado).', '',
  '## Telas', '', '| Tela | Bloco | Início | Dur. storyboard | Dur. v13 | Fundo | Layout | Grafite |', '|---|---|---|---|---|---|---|---|'];
L.forEach((c, i) => { const g = SB[i].p.filter((x) => x[0] === 'g').map((x) => x.slice(2).toLocaleUpperCase('pt-BR')).join(' / ');
  md.push(`| ${c.id} | ${c.b || '—'} | ${mmss(c.ini)} | ${c.durStoryboard.toFixed(1).replace('.', ',')} s | ${c.total.toFixed(1).replace('.', ',')} s | ${c.tom} | ${c.modelo} | ${g ? g + ' (' + c.niveis.join(', ') + ')' : '—'} |`); });
md.push('', '## Pendências', '',
  `- **Duração:** o spray mais lento e a entrada na ordem de leitura levaram o vídeo de ${mmss(totSB)} para ${mmss(tot)}. Os tempos finais dependem da trilha (BPM).`,
  '- **Transições:** as trocas de ato com pincelada de spray ainda não estão no animatic, que usa cortes secos.',
  '- **Mídias marcadas "?"** seguem como cartões de mídia a definir.',
  '- **Escudo:** o PNG disponível tem 284 px e está em tamanho natural. Para ampliar, é preciso exportar o escudo do `.ai` em alta resolução.', '');
fs.writeFileSync(path.join(RAIZ, 'docs', 'cenas-v13.md'), md.join('\n'));
console.log('docs/cenas-v13.md', L.length, 'telas', mmss(tot));

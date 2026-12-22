// Conferência de fidelidade: cada linha do roteiro aprovado aparece exatamente uma vez, no ato certo;
// os grafites reproduzem trechos exatos (só caixa alta) da linha da sua cena.
const path = require('path'); const R = path.resolve(__dirname, '..');
const ROT = require(path.join(R, '../design/v14/roteiro.js')); const CENAS = require(path.join(R, 'src/dados/cenas.json'));
const SPR = require(path.join(R, 'src/dados/sprays-def.json'));
const ONDE = { JOGAR: 'S06', SEMPARAR: 'S10', EDUARDA: 'S19', ESTATISTICA: 'S25', TENTOU: 'S29', COMECO: 'S32', SOCIAL: 'S40', AGORA: 'S45', MANU: 'S18M', QUERMAIS: 'S37', VAMOS: 'S46', GRITO: 'S31', PRIMEIRO: 'S06', PRIMEIRO2: 'S07' };
let erros = 0; const up = (s) => s.toLocaleUpperCase('pt-BR');
for (const a of Object.keys(ROT)) {
  const doAto = CENAS.filter((c) => String(c.ato) === a).flatMap((c) => c.textos);
  const r = [...ROT[a]].sort(), c = [...doAto].sort();
  if (JSON.stringify(r) !== JSON.stringify(c)) { erros++; console.log('ATO', a, 'diverge', { faltam: r.filter((x) => !c.includes(x)), sobram: c.filter((x) => !r.includes(x)) }); }
}
for (const [k, s] of Object.entries(SPR)) { const cena = CENAS.find((c) => c.id === ONDE[k]); const txt = s.texto || s.t || s[0];
  if (!cena.textos.some((l) => up(l).includes(up(txt)))) { erros++; console.log('grafite', k, txt, 'não está em', ONDE[k]); } }
const tot = CENAS.reduce((s, c) => s + c.dur, 0);
console.log(erros ? `FALHOU: ${erros}` : `ok · ${CENAS.length} cenas · ${Object.values(ROT).flat().length} linhas · ${Object.keys(SPR).length} grafites · ${Math.floor(tot / 60)}:${String(Math.round(tot % 60)).padStart(2, "0")}`);
process.exit(erros ? 1 : 0);

// Storyboard — "Echo em 2026 → 2027". Uma entrada por tela.
// Os textos são fragmentos literais de docs/roteiro-cliente.md, em ordem (verificados por build-storyboard.js).
// p: partes em ordem de leitura — e: estrutural · g: grafite (uma intervenção dominante) · a: apoio · n: número
//    "|" quebra a linha estrutural (só quebra de linha, não altera o texto).
// f: fundo (preto | amarelo | papel) · al: alinhamento (e | d | c) · fotos: amostras de marcação; "?rótulo" = mídia a definir
// ref: tela já aprovada (styleframe v11) · m: animação da tela · t: transição para a próxima · s: duração forçada (s)
// musica: marca de dinâmica musical a partir desta tela
module.exports = [
  // ===================== ATO 1 · ABERTURA =====================
  { ato: '1 · Abertura', musica: 'Intro rarefeita: textura/pad, sem batida', b: 1, f: 'preto', p: ['g:Tem gente', 'e:que entra numa|quadra', 'a:só para jogar.'], m: 'Fade-in do preto com grão; estrutura entra; o grafite "pinta" o traço.', t: 'corte' },
  { b: 2, f: 'papel', al: 'd', p: ['a:E tem gente que entra', 'e:e encontra|um lugar', 'g:seu.'], m: 'Linhas estruturais sobem de máscara inferior; "SEU." pintado por último.', t: 'corte' },
  { b: 3, f: 'amarelo', p: ['e:Este ano foi|assim', 'g:para a gente.'], m: 'Estrutura entra seca no tempo; spray segue o traço.', t: 'pincelada de spray preta (troca de ato)' },

  // ===================== ATO 2 · ORIGEM =====================
  { ato: '2 · Origem', musica: 'Entra o pulso (kick leve); cresce até o bloco 13', b: 4, f: 'preto', p: ['e:Tudo começou|num dia', 'g:de ensaio,'], m: 'Estrutura entra; grafite revela.', t: 'corte' },
  { b: 4, f: 'amarelo', p: ['a:em', 'n:29', 'e:de novembro de 2025.'], m: 'O 29 entra em escala curta (sem contagem); data marcada.', t: 'corte' },
  { b: 5, f: 'papel', al: 'e', fotos: ['bandeira-gato-mvp'], p: ['a:Foi ali que', 'e:o Echo|ganhou', 'g:cara.'], m: 'Polaroide desliza e é fixada com fita; texto entra depois.', t: 'corte' },
  { b: 6, f: 'preto', al: 'c', p: ['e:Um ensaio,', 'e:um sonho', 'a:e algumas meninas', 'g:dispostas a acreditar.'], m: 'Três batidas: uma linha por tempo.', t: 'corte' },
  { b: 7, f: 'papel', fotos: ['treino-2025-12-23'], p: ['a:O primeiro treino', 'e:não tinha|ninguém sabendo', 'g:o que vinha.'], m: 'Polaroide entra; texto em duas etapas.', t: 'corte' },
  { b: 8, f: 'preto', p: ['e:Teve treino', 'g:cansativo,'], m: 'Cortes rápidos no tempo (8a–8c).', t: 'corte seco' },
  { b: 8, f: 'preto', al: 'd', p: ['e:teve dia', 'g:de chuva,'], m: 'Idem; escorridos mais longos (chuva).', t: 'corte seco' },
  { b: 8, f: 'preto', al: 'c', p: ['e:teve dia de vontade', 'g:de desistir.'], m: 'Música recua (filtro); tela respira mais.', t: 'corte', musica: 'Respiro: batida some por 2 tempos' },
  { b: 9, f: 'preto', fotos: ['treino-2026-01-31'], p: ['a:Mas a quadra', 'e:sempre|estava lá,', 'g:esperando a gente voltar.'], m: 'Batida volta; polaroide da quadra.', t: 'corte', musica: 'Batida retorna' },
  { b: 10, f: 'amarelo', fotos: ['amistoso-grupo-grande', 'equipe-central-volei'], p: ['a:E, aos poucos,', 'e:o time virou', 'g:família.'], m: 'Duas polaroides se sobrepõem; "FAMÍLIA." pintado.', t: 'corte' },
  { b: 11, f: 'preto', p: ['e:Chegou|gente nova,'], m: 'Montagem rítmica 11a–11e, uma tela por tempo.', t: 'corte no tempo' },
  { b: 11, f: 'amarelo', al: 'c', p: ['a:chegaram', 'e:bolas,'], m: 'Idem.', t: 'corte no tempo' },
  { b: 11, f: 'papel', al: 'd', p: ['e:uma rede', 'g:nossa,'], m: 'Idem.', t: 'corte no tempo' },
  { b: 11, f: 'preto', al: 'c', p: ['e:um site'], m: 'Idem.', t: 'corte no tempo' },
  { b: 11, f: 'amarelo', p: ['a:e uma treinadora', 'e:que conquistou', 'g:todas.'], m: 'Tela segura um pouco mais.', t: 'corte' },
  { b: 12, f: 'papel', al: 'c', p: ['e:Nada disso|acontece', 'a:sem quem', 'g:aparece.'], m: 'Estrutura entra; grafite fecha a frase.', t: 'corte' },
  { b: 13, f: 'amarelo', p: ['a:Então vamos ver', 'e:o que o time|fez', 'g:este ano.'], m: 'Riser musical; última palavra pintada no pico.', t: 'pincelada de spray amarela (troca de ato)', musica: 'Riser para o drop' },

  // ===================== ATO 3 · OS NÚMEROS =====================
  { ato: '3 · Os números', musica: 'DROP: batida cheia (100–115 BPM)', b: 14, ref: '01-pergunta', p: ['g:Quantos', 'e:treinos', 'a:a gente fez?'], m: 'Styleframe 01. TREINOS sólido → QUANTOS pintado → "?" quica.', t: 'corte no drop' },
  { b: 14, ref: '02-72', p: ['n:72', 'g:treinos.'], m: 'Styleframe 02. 72 entra em escala; TREINOS. pintado sobre a base; os 72 tracinhos acendem em sequência.', t: 'corte' },
  { b: 14, f: 'papel', fotos: ['treino-2026-01-31'], p: ['e:Um ano inteiro', 'g:de quadra.'], m: 'Polaroide entra com fita.', t: 'corte' },
  { b: 15, f: 'preto', p: ['g:Quanto tempo', 'e:a gente passou|na quadra?'], m: 'Igual ao 01, espelhado.', t: 'corte' },
  { b: 15, f: 'amarelo', p: ['n:144', 'g:horas.'], m: 'Número sólido; grafite branco sobre o preto.', t: 'corte' },
  { b: 15, f: 'preto', al: 'c', p: ['a:É como se tivéssemos treinado', 'e:6 dias seguidos,'], m: 'Estrutura entra palavra a palavra.', t: 'corte' },
  { b: 15, f: 'preto', al: 'c', p: ['g:sem parar.'], m: 'Tela só de grafite, pintado inteiro no tempo.', t: 'corte' },
  { b: 16, f: 'papel', p: ['g:Quem', 'e:esteve mais|presente', 'a:no ano?'], m: 'Pergunta.', t: 'corte' },
  { b: 16, f: 'preto', fotos: ['?foto de Gabi', '?foto de Carol'], p: ['e:Gabi e Carol.'], m: 'Duas polaroides lado a lado; nomes sólidos.', t: 'corte' },
  { b: 16, f: 'amarelo', al: 'd', p: ['a:Presença que', 'g:faz diferença.'], m: 'Grafite preto direto sobre o amarelo.', t: 'corte' },
  { b: 17, f: 'amarelo', fotos: ['?foto das bolas novas'], p: ['a:Esse ano chegaram', 'n:6', 'g:bolas novas.'], m: 'O 6 cai com peso, no tempo.', t: 'corte' },
  { b: 17, f: 'preto', al: 'c', p: ['e:Treino mais|completo', 'a:para todo mundo.'], m: 'Estrutura.', t: 'corte' },
  { b: 18, f: 'papel', al: 'c', p: ['a:E a rede,', 'g:que é nossa.'], m: 'Grafite.', t: 'corte' },
  { b: 18, f: 'preto', fotos: ['?foto da rede personalizada'], p: ['e:Uma rede|personalizada,', 'g:com a nossa cara.'], m: 'Polaroide da rede.', t: 'corte' },
  { b: 19, f: 'amarelo', p: ['a:Agora', 'e:a gente|tem site.'], m: 'Estrutura.', t: 'corte' },
  { b: 19, f: 'preto', fotos: ['?print do site echovolei.com'], p: ['e:O Echo no ar', 'a:para quem quiser conhecer.'], m: 'Print do site em polaroide.', t: 'corte' },
  { b: 20, f: 'papel', al: 'c', p: ['a:E um', 'e:assistente|virtual.'], m: 'Estrutura.', t: 'corte' },
  { b: 20, f: 'preto', p: ['e:Ele organiza', 'a:a parte financeira e administrativa,'], m: 'Estrutura + apoio.', t: 'corte' },
  { b: 20, f: 'amarelo', p: ['a:e ainda ajuda a montar', 'g:as listas dos treinos.'], m: 'Grafite.', t: 'pincelada de spray preta (troca de ato)' },

  // ===================== ATO 4 · AS PESSOAS =====================
  { ato: '4 · As pessoas', musica: 'Mesma base, mais melódica', b: 21, f: 'papel', p: ['a:Em março,', 'e:a gente abriu|as portas', 'g:do time.'], m: 'Estrutura; grafite.', t: 'corte' },
  { b: 22, f: 'preto', fotos: ['?foto da seletiva'], p: ['a:E a seletiva trouxe', 'e:muita gente', 'g:nova.'], m: 'Polaroide da seletiva.', t: 'corte' },
  { b: 23, f: 'amarelo', nomes: true, p: ['e:Jessica, Brabo,|Jasminy, Gleice,|Juliana, Ana Alice,|Karen e Laura.'], m: 'Nomes entram um por tempo, em sequência.', t: 'corte', s: 5 },
  { b: 23, f: 'preto', al: 'd', p: ['a:Muitas delas estão', 'g:com a gente até hoje.'], m: 'Grafite.', t: 'corte' },
  { b: 24, f: 'papel', p: ['a:Depois da seletiva,', 'e:mais gente chegou', 'g:ao longo do ano.'], m: 'Estrutura.', t: 'corte' },
  { b: 25, f: 'preto', nomes: true, p: ['e:Amanda, Ana Julia,|Yasmin, Vitória, Polly,|Luana, Rayssa,|Viviane e Aramiza.'], m: 'Nomes um por tempo.', t: 'corte', s: 5.5 },
  { b: 25, f: 'amarelo', al: 'c', p: ['e:Seja bem-vinda,', 'g:a gente te quer aqui!'], m: 'Grafite branco com contorno.', t: 'corte' },
  { b: 26, f: 'preto', fotos: ['?foto da treinadora Eduarda'], p: ['a:E a Eduarda chegou', 'e:e fez a', 'g:diferença.'], m: 'Polaroide da treinadora.', t: 'corte' },
  { b: 27, f: 'papel', al: 'd', p: ['a:Ela criou uma', 'e:identificação|forte', 'g:com o time.'], m: 'Estrutura.', t: 'corte' },
  { b: 28, f: 'amarelo', p: ['a:E ganhou', 'e:a confiança', 'g:de todas as atletas.'], m: 'Grafite.', t: 'pincelada de spray amarela (troca de ato)' },

  // ===================== ATO 5 · O CANAL E A QUADRA =====================
  { ato: '5 · O canal e a quadra', musica: 'Segundo drop', b: 29, f: 'preto', mosaico: true, p: ['a:E no canal,', 'e:a gente|registrou', 'g:tudo.'], m: 'Polaroides (miniaturas do Echo TV) caem e se acumulam.', t: 'as fotos seguem para a tela seguinte' },
  { b: 30, ref: '06-47', p: ['g:Treinos', 'a:registrados:', 'n:47.'], m: 'Styleframe 06. Mosaico progressivo: registros entram e saem enquanto o 47 se fixa.', t: 'corte' },
  { b: 30, f: 'papel', al: 'c', p: ['e:Cada treino', 'g:virou memória.'], m: 'Grafite.', t: 'corte' },
  { b: 31, f: 'preto', fotos: ['amistoso-2026-04-11'], p: ['g:Amistosos', 'a:registrados:', 'n:14.'], m: 'Mesma gramática do 47, mais curta.', t: 'corte' },
  { b: 31, f: 'amarelo', al: 'c', p: ['e:Cada jogo', 'g:virou história.'], m: 'Grafite.', t: 'corte' },
  { b: 32, f: 'preto', fotos: ['?jogo de torneio (Interpesca)'], p: ['g:Jogos de torneio', 'a:registrados:', 'n:2.'], m: 'Idem.', t: 'corte' },
  { b: 32, f: 'papel', al: 'c', p: ['e:Cada disputa', 'g:virou lição.'], m: 'Grafite.', t: 'corte' },
  { b: 33, f: 'preto', p: ['g:Quantos amistosos', 'e:a gente jogou', 'a:em 2026?'], m: 'Pergunta, como o 01.', t: 'corte' },
  { b: 33, f: 'amarelo', fotos: ['amistoso-2025-12-03'], p: ['n:24', 'g:amistosos.'], m: 'Número + grafite branco sobre o preto.', t: 'corte' },
  { b: 33, f: 'preto', al: 'd', p: ['e:Cada um deles', 'g:foi um passo.'], m: 'Grafite.', t: 'corte' },
  { b: 34, f: 'preto', al: 'c', p: ['g:E o resultado?'], m: 'Tela só de grafite; pausa curta antes do placar.', t: 'corte seco' },
  { b: 34, ref: '03-10', p: ['n:10', 'g:vitórias,'], m: 'Styleframe 03. Pico de energia; estrelas estouram uma vez.', t: 'corte' },
  { b: 34, ref: '04-5', p: ['n:5', 'g:empates'], m: 'Styleframe 04. As metades deslizam e se encontram no 5.', t: 'corte' },
  { b: 34, ref: '05-9', p: ['g:e', 'n:9', 'a:derrotas.'], m: 'Styleframe 05. Entrada lenta; música recua.', t: 'corte', musica: 'Recuo curto (derrotas)' },
  { b: 35, f: 'papel', al: 'c', p: ['g:E a evolução?'], m: 'Grafite.', t: 'corte', musica: 'Batida volta crescendo' },
  { b: 35, f: 'preto', p: ['a:A maioria das vitórias', 'e:veio do meio|do ano pra cá.'], m: 'Sem gráfico: o dado é qualitativo, nenhuma curva é inventada.', t: 'corte' },
  { b: 35, f: 'amarelo', al: 'd', p: ['a:O time', 'g:mostrou a cara.'], m: 'Grafite preto direto no amarelo.', t: 'pincelada de spray preta (troca de ato)' },

  // ===================== ATO 6 · DATAS E CONQUISTAS =====================
  { ato: '6 · Datas e conquistas', musica: 'Base cheia, celebrativa', b: 36, f: 'papel', p: ['e:Um ano também|é feito', 'g:de datas.'], m: 'Estrutura.', t: 'corte' },
  { b: 36, f: 'preto', fotos: ['?foto Dia das Mães', '?foto aniversariantes'], p: ['e:Dia das Mães,|Dia da Mulher', 'a:e os aniversariantes do mês.'], m: 'Polaroides das datas.', t: 'corte' },
  { b: 37, f: 'amarelo', p: ['g:E o que', 'e:a gente|conquistou?'], m: 'Pergunta.', t: 'corte' },
  { b: 37, f: 'preto', p: ['e:Bolas, rede, site,|assistente virtual|e Echo TV.'], m: 'Itens entram um por tempo.', t: 'corte', s: 4.5 },
  { b: 37, f: 'papel', al: 'c', p: ['a:Tudo isso', 'g:é nosso.'], m: 'Grafite.', t: 'corte' },
  { b: 38, f: 'preto', fotos: ['?foto do troféu'], p: ['a:No fim do ano,', 'e:veio o nosso|primeiro troféu.'], m: 'Polaroide do troféu entra com fita; brilho de spray.', t: 'corte' },
  { b: 39, f: 'preto', al: 'c', p: ['a:Não foi de campeão,', 'g:mas foi o primeiro.'], m: 'Grafite.', t: 'corte', musica: 'Pausa de 1 tempo' },
  { b: 40, f: 'amarelo', p: ['a:E em', 'n:2027,', 'g:o de campeão vem.'], m: 'O 2027 entra pesado; grafite branco atravessa.', t: 'pincelada de spray preta (troca de ato)', musica: 'Hit + virada' },

  // ===================== ATO 7 · 2027 =====================
  { ato: '7 · 2027', musica: 'Terceiro drop: energia máxima', b: 41, f: 'preto', p: ['a:Agora,', 'e:o que vem|por aí.'], m: 'Estrutura.', t: 'corte' },
  { b: 42, f: 'amarelo', p: ['n:2027', 'a:é o ano da', 'g:competição.'], m: 'Mais próximo da arte da Confra: 2027 sólido + tag.', t: 'corte' },
  { b: 43, f: 'preto', p: ['a:A gente vai disputar', 'e:os principais|torneios', 'g:da cidade.'], m: 'Estrutura.', t: 'corte' },
  { b: 44, f: 'papel', al: 'd', p: ['a:E vai organizar', 'e:o nosso próprio', 'g:torneio.'], m: 'Grafite.', t: 'corte' },
  { b: 45, f: 'preto', al: 'c', p: ['e:Mais materiais', 'a:para treinar melhor.'], m: 'Estrutura.', t: 'corte' },
  { b: 46, f: 'amarelo', p: ['e:Novos setores', 'a:para o time', 'g:continuar crescendo.'], m: 'Grafite.', t: 'corte' },
  { b: 47, f: 'preto', p: ['a:Um deles analisa o desempenho junto com a Eduarda', 'e:e aponta o que|precisa de atenção.'], m: 'Frase longa: tela segura mais.', t: 'corte', s: 5 },
  { b: 48, f: 'papel', p: ['e:Organização', 'a:vai ser prioridade,', 'g:sempre.'], m: 'Grafite.', t: 'corte' },
  { b: 49, f: 'preto', fotos: ['?foto do uniforme 2027'], p: ['a:Os uniformes chegam', 'g:em janeiro.'], m: 'Polaroide do uniforme.', t: 'corte' },
  { b: 50, f: 'amarelo', p: ['a:E o ensaio de lançamento', 'e:da temporada|2027'], m: 'Estrutura.', t: 'corte' },
  { b: 50, f: 'preto', p: ['a:vai ser com', 'e:o maior fotógrafo|esportivo da região.'], m: 'Estrutura.', t: 'corte' },
  { b: 51, f: 'papel', al: 'c', p: ['e:Um dia feito', 'g:para vocês.'], m: 'Grafite.', t: 'pincelada de spray amarela', musica: 'Quebra: base mais emotiva' },
  { b: 52, f: 'preto', p: ['n:2027', 'a:também é o ano do', 'g:Echo Social.'], m: '2027 sólido amarelo + tag branca.', t: 'corte' },
  { b: 53, f: 'papel', p: ['e:Ações sociais', 'a:durante o ano inteiro,'], m: 'Estrutura.', t: 'corte' },
  { b: 53, f: 'preto', p: ['a:como arrecadação de', 'e:brinquedos,|alimentos e aulões.'], m: 'Itens um por tempo.', t: 'corte' },
  { b: 54, f: 'amarelo', p: ['a:O esporte é uma das', 'e:maiores|ferramentas', 'g:de inclusão.'], m: 'Grafite.', t: 'corte' },
  { b: 55, f: 'preto', p: ['a:E a gente é um', 'e:time feminino,', 'g:com mãe dentro de quadra.'], m: 'Grafite.', t: 'corte' },
  { b: 56, f: 'papel', al: 'c', p: ['e:Fazer parte|disso', 'g:é importante.'], m: 'Grafite.', t: 'corte' },
  { b: 57, f: 'preto', p: ['a:Respeitando a diversidade e,', 'e:principalmente,', 'g:nós, mulheres.'], m: 'Grafite; segura antes do clímax.', t: 'corte no tempo', musica: 'Build final' },

  // ===================== ATO 8 · FECHAMENTO =====================
  { ato: '8 · Fechamento', musica: 'Clímax', b: 0, f: 'preto', flipbook: true, p: [], m: 'PROPOSTA, sem texto: flipbook das fotos de grupo do ano (uma por batida), terminando na mais recente.', t: 'corte no tempo', s: 5 },
  { b: 58, f: 'amarelo', p: ['a:Um ano de Echo Vôlei,', 'e:que começou', 'g:no dia 1.'], m: 'Estrutura; grafite.', t: 'corte' },
  { b: 59, f: 'preto', p: ['n:2027', 'g:começa agora.'], m: '2027 amarelo; tag branca.', t: 'corte' },
  { b: 60, f: 'papel', al: 'c', p: ['e:Vaga aberta.'], m: 'Estrutura seca.', t: 'corte' },
  { b: 60, f: 'preto', p: ['a:Até', 'n:2027,', 'g:Echo.'], m: 'Tag ECHO, como a assinatura da Confra.', t: 'corte' },
  { b: 0, f: 'preto', escudo: true, p: [], m: 'Escudo oficial (arquivo da marca, sem alteração) sobre o preto. Fim da música.', t: 'fim', s: 4, musica: 'Último acorde' },
];

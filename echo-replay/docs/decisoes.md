# Registro de decisões — ECHO REPLAY 2026

| Data | Decisão | Origem |
|---|---|---|
| 2026-12-21 | Projeto fica na pasta `echo-replay/` do repositório `agenteHU` | Aprovado pelo cliente |
| 2026-12-21 | Manual-resumo, monograma e escudo recebidos; sistema extraído em `docs/marca.md` | Cliente enviou |
| 2026-12-21 | Tipografia única: Geist (300/400/600/700) | Manual |
| 2026-12-21 | Paleta: `#FFD500`, `#E6C000`, `#0A0A0B`, `#1A1A1E`, `#F4F4F2`, `#AEAEB3` | Manual |
| 2026-12-21 | "2025" no escudo é o ano de fundação; o escudo atual vale para o vídeo de 2026 sem alteração | Cliente |
| 2026-12-21 | Materiais recebidos via Drive; análise em `docs/analise-materiais.md`. Escudo e monograma vetoriais obtidos | Cliente enviou |
| 2026-12-21 | Imagens geradas por IA do Drive não serão usadas como registro de fatos reais | Regra do briefing |
| 2026-12-21 | As pastas "Fotos treinos" e "Amistosos" são amostras: a quantidade de fotos NÃO pode ser usada como número de treinos ou amistosos | Cliente |
| 2026-12-21 | Destino: exibição na festa de fim de ano. Formato 1920×1080 (16:9 horizontal), versão completa do roteiro do cliente | Cliente |
| 2026-12-21 | Não iniciar produção nem render até o design ser definido em conjunto | Cliente |
| 2026-12-21 | Sem narração: o roteiro inteiro aparece como texto na tela, com música | Cliente |
| 2026-12-21 | Estilo Spotify Wrapped: números dinâmicos, motion graphics, elementos de vôlei e mascote. Direção em `docs/direcao-design.md` | Cliente |
| 2026-12-21 | Mascote: autorizada a criação de novas poses no mesmo traço do arquivo oficial (silhueta preta, olhos âmbar). Cada pose precisa de aprovação antes de entrar no vídeo | Cliente |

## Decisões técnicas propostas (valem salvo objeção)

- 30 fps com motion blur simulado.
- 1920×1080, 16:9, MP4 H.264 + AAC (substitui o 9:16 inicial).
- Área segura de TV/projeção: textos e números dentro de 90% da tela (margem de 96 px laterais e 54 px vertical).
- Corte vertical para Reels: possível depois, derivado da versão da festa.
- Dados centralizados em `src/data`, marca em `src/theme`, cenas independentes.

## Pendentes de resposta

- Em que mês de 2025 o Echo foi fundado? (define se 2026 é o primeiro ano completo)

- Amarelo oficial: manual `#FFD500` × vetores `#FBC23B` (echo_logo.pdf) / `#EDBA2B` (ESCUDO_ECHO.ai).
- O manual-resumo (baseado no site) é a referência oficial aprovada?
- O monograma pode ser animado por partes (arcos surgindo como ondas)?
- Compressão/expansão de letras via transformação (a Geist não tem eixo de largura) está autorizada?

Ver o briefing inicial: manual de marca, fontes, dados do ano, materiais audiovisuais, direitos de imagem, licença do Remotion, trilha e encerramento.

## Regras de leitura (texto na tela, telão)

- Tempo mínimo de leitura por frase: 1,2 s + 0,3 s por palavra (ex.: 10 palavras ≈ 4,2 s).
- Uma frase por tela; frases longas divididas só em quebras de linha, sem alterar o texto.
- Animação de entrada termina antes de começar a contagem do tempo de leitura.
- Duração estimada da versão completa: 4 min 30 s a 5 min.

## 2026-12-21 — Etapa de storyboard obrigatória
- Pedido do cliente: discutir o vídeo numa etapa de storyboard antes de executar.
- Fluxo: poses do mascote + style frames estáticos (aprovação de design) → storyboard cena a cena (texto, composição, transição, música) → aprovação → só então animação no Remotion e render.
- Style frames v1 gerados por `design/build-frames.js` (HTML 1920×1080). As prévias PNG ficam fora do git (`previews/`) por conterem fotos de atletas.

## 2026-12-21 — Direção de design v2 (ajustes do cliente sobre os style frames v1)
- **Mascote removido do vídeo.** As poses desenhadas foram descartadas; os arquivos saíram do repositório e continuam no histórico do git.
- **Fotos em quadros preenchendo a tela**, em fileiras ou colunas alternadas que se movem em sentidos opostos (mosaico inclinado, cantos arredondados).
- **Fotos sempre coloridas**: nada de preto e branco.
- **Tipografia irregular**: dentro da mesma frase, as palavras variam de tamanho, peso (Geist 300–700) e alinhamento de base.
- Referências enviadas pelo cliente: composições no estilo Wrapped, com tipo gigante sobre foto e cartões inclinados em mosaico.
- A mensagem do cliente terminou cortada em "sem fotos em preto e branco e…". Falta confirmar o restante.

## 2026-12-21 — Telas de número (v3)
- Pedido do cliente: nem toda tela precisa de foto. **Os números aparecem em telas sozinhas**, sem foto.
- A pergunta vai numa tela própria, antes da tela do número. Frases como "Um ano inteiro de quadra." ficam na tela seguinte.
- Beat 34 dividido em três telas: "10 vitórias," / "5 empates" / "e 9 derrotas.".
- Fundo das telas de número: brilho difuso feito das ondas do uniforme desfocadas, com granulado. Cada tela alterna o fundo entre preto, amarelo e grafite.
- Tipografia: os dígitos variam de altura e tamanho, e as letras do rótulo ficam levemente desalinhadas.
- O mosaico de fotos fica para as telas narrativas: abertura, nomes e encerramento.
- Skill de diagramação indicada: `frontend-design`, usada nesta rodada. Na animação, usar `remotion:remotion-markup`.

## 2026-12-21 — Redesign v4 (briefing "ECHO — o impacto que reverbera")
- O cliente enviou um briefing completo de direção de arte, que substitui as direções v2 e v3 nas telas estatísticas e narrativas.
- O sistema está em `docs/sistema-visual.md`. Os seis styleframes estão em `design/frames-v4/`.
- A tipografia continua só Geist, porque o manual proíbe outras fontes. Uma condensada pode entrar se o cliente autorizar.
- O cliente pediu fotos de marcação nos styleframes: são amostras do Drive, marcadas na tela como provisórias.
- Ficou pendente decidir entre foto colorida e duotone, porque o briefing v4 permite P&B/duotone e um pedido anterior vetava P&B.

## 2026-12-21 — Refinamento v5: cartazes de festival / lambe-lambe
- O cliente decidiu que **o estilo prevalece sobre o manual na tipografia**: a Geist deixa de ser obrigatória.
- Fontes novas (licenças livres, arquivos e licenças em `materiais/fontes/`): **Anton** (extra condensada, OFL), **Anybody** (largura 50–150 e peso até 900, OFL) e **Permanent Marker** (gestual, Apache 2.0). A Geist fica só como apoio.
- Paleta continua só preto, amarelo, branco e variações tonais.
- Materialidade em camadas (`design/sistema/materia.js`):
  1. papel geral;
  2. noise fino;
  3. tinta e desgaste na tipografia;
  4. textura própria de cada papel e foto (duotone, xerox, retícula);
  5. bordas rasgadas e vincos.
  Todas as texturas têm semente fixa: não piscam na animação.
- Os 72 treinos viram marcas de contagem em grupos de cinco (exatamente 72). Os 47 registros viram uma folha de contato com 47 quadros numerados.
- Os styleframes são entregues sem códigos de depuração nem avisos de foto provisória. As fotos seguem como marcação (amostras do Drive) até chegarem as definitivas e as miniaturas reais do Echo TV.

## 2026-12-21 — Styleframes v6 (refinamento editorial, tipográfico e fotográfico)
- **Escala:** a tipografia e os números foram reduzidos de 10% a 20%, com respiro redistribuído frame a frame.
- **Sistema tipográfico em 3 níveis:**
  - N1 estrutural: Anybody (largura variável) e Big Shoulders Display.
  - N2 experimental: Unbounded (expandida), Big Shoulders ultra condensada e Fraunces (serifa pesada, uso pontual).
  - N3 gestual: Permanent Marker, só em gestos. Ela não tem minúsculas, então o "e" do beat 34 usa Fraunces itálica fina.
  - Cada composição tem no máximo um caractere especial: o "Q" de Quantos e o "ó" de vitórias em Fraunces.
- **Letras recortadas individualmente estão proibidas.** Toda palavra fica numa faixa única ou numa pincelada.
- **Fotos sempre em cores naturais.** Acabaram duotone, retícula e fotocópia como padrão. Os elementos gráficos seguem só na paleta oficial.
- **Materialidade:** o noise caiu cerca de 30%, os pretos ficaram mais profundos e os brancos mais limpos. As bordas agora são rasgos naturais (ondulação suave), e alguns papéis ficam cortados retos para dar contraste.
- **Gestos novos:** pincelada como suporte de palavra, respingos, X a marcador e fita adesiva, inspirados nas referências do cliente (cartaz "Sábado" e "Change the rules").
- **Intensidades:** alta no 10, média na pergunta, no 72, no 5 e no 47, baixa no 9.
- **Folha de contato:** 47 quadros exatos. As 10 amostras aparecem uma vez cada e os outros 37 quadros são marcadores técnicos neutros, sem inventar registros.
- Fontes novas em `materiais/fontes/` (OFL): Big Shoulders Display, Unbounded e Fraunces.

## 2026-12-21 — Styleframes v7: refinamento tipográfico (lettering autoral)

Direção geral v6 aprovada e preservada (paleta, lambe-lambe, fotos naturais, texturas, composições, escala reduzida). Só a tipografia mudou.

- **60% estrutural:** Anybody (todos os números: 72, 10, 5, 9) e Big Shoulders (palavras de leitura imediata). O 9 saiu da Fraunces e entrou na Anybody, para que vitórias, empates e derrotas tenham parentesco tipográfico.
- **30% lettering experimental:** Knewave (OFL), pincel display, em "Quantos", "?", "vitórias" e "Treinos". Recebe intervenções por caractere através do helper `L()`: altura e largura de 5–15%, rotação de ±3° e linha de base sutil, em no máximo 1–3 letras por palavra.
- **10% gestual:** Kaushan Script (OFL), em "a gente fez", "e" e na vírgula de "vitórias,".
- **Acabamentos:**
  - filtro `#organico` (borda orgânica + falhas mínimas de tinta);
  - `#seco` (dry brush localizado em uma letra);
  - sombra chapada (`sombra()`) em "vitórias" (off-white) e "empates" (amarelo).
  - Sem extrusão 3D nem efeito cartoon.
- **Ransom note** continua proibido: as palavras ficam em uma única faixa e numa só cor.
- **Saem do sistema:** Fraunces, Unbounded e Permanent Marker.
- **Animação prevista** (fase Remotion): revelação de traço para o gestual, máscara para o lettering, entrada em bloco para o estrutural. A composição fica estável durante a leitura.

### v7.1 — ajustes do cliente
- "Quantos" e "a gente fez" deixam o lettering/gestual e passam para o estrutural forte: Anybody 900, expandida (wdth 128) em "Quantos" e condensada (wdth 78) em "a gente fez".
- **Regra nova: nenhuma imagem dentro de fontes.** O 72 virou número sólido amarelo, e a foto foi para um papel com fita ao lado. O "?" voltou a ter ponto de tinta (a foto saiu). No 10, a foto foi afastada para não aparecer pelo miolo do "0".

### v7.2 — "vitórias" e rabiscos de marcador
- "vitórias," passa para Anton (condensada pesada, como o "MARKERS" da referência "Markers kit"), em amarelo com borda orgânica, sem sombra e com a vírgula na mesma fonte.
- **Nova biblioteca de rabiscos de marcador** em `materia.js`: `coroa`, `raio`, `zigue`, `rabisco` (preenchimento vai-e-vem), `faiscas` e `brilho` (4 pontas). Todos têm traço grosso, ponta redonda e filtro `#marcador`, sempre na paleta oficial.
- **Densidade:** alta no frame 10 (coroa sobre o "1", rabisco + raio, brilho, faíscas, zigue-zague); leve em 01, 72 e 47 (1 ou 2 elementos); nenhum em 5 e 9, que seguem a intensidade baixa e média.

### v7.3 — frame 10 mais limpo
- O cliente achou o frame 10 exagerado. Saíram asterisco, X, respingos, estrela pequena, rabisco, raio, zigue-zague e faíscas. As linhas radiais caíram de 26 para 14.
- Ficaram a estrela off-white, a foto com o círculo à mão, a coroa sobre o "1" e uma estrela de 4 pontas junto à faixa.
- Regra para as próximas cenas: no máximo 2 rabiscos de marcador por tela, mesmo nas de intensidade alta.

### v7.4 — caixa alta em pincel e rabiscos com textura
- **Tipografia em caixa alta** (referência "We change the world"): Anton é a dominante em QUANTOS, TREINOS, ?, TREINOS., VITÓRIAS,, EMPATES e TREINOS. Big Shoulders é a secundária, nas linhas menores: A GENTE FEZ, E, DERROTAS., REGISTRADOS:.
  - Filtro novo `#pincel`: borda ondulada de pincel + aspereza fina + falhas secas raras no sentido vertical.
  - Os números continuam em Anybody, sem pincel.
  - A mudança de caixa não altera o texto do roteiro.
- **Rabiscos com textura** (referência "Other elements"): `traco()` agora desenha o traço principal com uma cerda deslocada e interrompida e aplica o filtro `#marcadorSeco` (borda irregular + granulação).
  - A coroa saiu por ser infantil.
  - Entram `estouro` (explosão em contorno) e `pincelada` (marcador chanfrado seco).
  - Distribuição: 01 com faíscas + X; 72 com estouro + pincelada; 10 com faíscas + raio; 47 com estouro; 5 e 9 sem rabiscos.
- Knewave e Kaushan deixam de ser usadas nos frames.

## 2026-12-21 — Styleframes v9: scrapbook editorial esportivo

Base: v7.4. Gerador novo: `design/build-v9.js` → `design/frames-v9/`.

- **Fundos:** superfícies contínuas de papel preto, amarelo ou off-white, só com textura fina. Saíram explosões, linhas radiais, painéis grandes e divisões de cor.
- **Escala reduzida:**

  | Elemento | Antes → depois |
  |---|---|
  | 72 | 780 → 620 |
  | 10 | 820 → 640 |
  | 5 | 1000 → 600 |
  | 9 | 660 → 540 |
  | 47 | 440 → 340 |
  | TREINOS (01) | 300 → 236 |
  | ? | 800 → 420 |

  O espaço negativo fica entre ~35% e 45%.
- **Tipografia:** caixa alta.
  - Números em Anybody; palavras em Anton; apoio em Big Shoulders; gestual em Permanent Marker (o "E").
  - O desgaste pesado saiu: `#pincel` foi trocado por `#organico` (borda levemente imperfeita e falhas mínimas).
- **Componentes novos** em `materia.js`:
  - `polaroid()`: moldura off-white texturizada, margem inferior maior, sombra mínima e fita opcional; foto em cores naturais.
  - `etiqueta()`: recorte proporcional ao texto, com borda reta, cortada ou rasgada, e fita opcional.
  - `estouro` com preenchimento vira estrela pintada.
- **Por cena:**
  - **01:** QUANTOS em etiqueta amarela; TREINOS solto; A GENTE FEZ em etiqueta com fita; "?" reduzido, com ondas e faíscas.
  - **72:** contagem em faixa pequena (72 marcas exatas); polaroid protagonista + segunda sobreposta pela moldura; TREINOS. em etiqueta branca.
  - **10:** fundo amarelo limpo; 2 polaroids de comemoração; VITÓRIAS, em etiqueta preta; estrelas, raio e marcas de impacto.
  - **5:** dois recortes, branco e preto, com o 5 dividido; cinco pontos no recorte preto; "=" ao lado; EMPATES em etiqueta amarela.
  - **9:** cena silenciosa: 2 ondas discretas, "E" gestual, DERROTAS. em etiqueta grafite.
  - **47:** o rolo de filme saiu. O frame mostra um instante do mosaico progressivo: 7 polaroids distintas, sem repetição, com TREINOS REGISTRADOS: em etiqueta e 47. separado.
- **Animação prevista para o 47:** grupos de 5 a 8 polaroids entram, se sobrepõem e dão lugar a novos registros. O 47 é o total oficial, independentemente de quantas fotos estão visíveis. Precisa das mídias reais dos 47 treinos, sem repetir fotos.
- **Fotos de marcação:** são as 10 amostras do Drive; os registros finais ainda serão enviados.

## v11 — Identidade integrada à Confra Echo 2026 (styleframes para aprovação)

Referência principal: artes "confra ECHO 2026" (amarelo + tag branca; off-white + tag amarela). Menos elementos, mais personalidade.

- **Estrutural (~65%)**: Archivo variável (OFL) em wght 900 · wdth 125 — grotesca black expandida, a mais próxima do "confra"/"2026". Usada em números e palavras sólidas.
- **Grafite (~25%)**: Permanent Marker inclinada (rot −6° a −8°, skew −8°) com o filtro `#spray` (`materia.js`): núcleo de borda macia, pressão variável leve, partículas e overspray discreto. Escorridos ancorados na base de letras específicas (`gotas`). Contorno escuro pulverizado só quando o grafite claro cruza área clara (02, 03), como faria um grafiteiro.
- **Apoio (~10%)**: Archivo wght 500–600 · wdth 72, caixa alta espaçada.
- **Caixa**: mantida em caixa alta (pedido anterior do cliente). A Confra usa "confra" em minúsculas; a variante minúscula fica como alternativa se o cliente preferir.
- **Fundos**: `fundoConfra('amarelo'|'papel'|'preto')` — fibras e pintas sutis; `graoLeve()` substitui `papelGeral()` (sem nuvens de densidade; preto profundo, amarelo saturado).
- **Uma intervenção de grafite por cena**: 01 B (QUANTOS sobre TREINOS) · 02 A (TREINOS. sobre o 72) · 03 A (VITÓRIAS, branco sobre o 10 preto) · 04 E (EMPATES como assinatura no cartão preto) · 05 C (E ao lado do 9) · 06 D (TREINOS ligando o mosaico ao 47).
- 02: 72 tracinhos mantidos, discretos (cinza, 55%). 06: 47 mantido; sete fotos amostra distintas.
- 04 simplificado: um só recorte preto; pontos e "=" removidos.
- **Animação (para o storyboard)**: duas etapas — estrutura sólida entra primeiro; depois o grafite é revelado por máscara que segue a direção do traço (não fade), e os escorridos descem por último.

## v13 — Lettering em spray (protocolo de testes)

- **Substitui o grafite da v11** (Permanent Marker + filtro `#spray` + contorno): ficou com cara de fonte brush adesivada. A v13 não usa contorno, sombra, offset, extrusão nem brilho. `M.grafite` e `#spray` em `materia.js` ficam obsoletos e não entram nas cenas novas.
- **Método C (híbrido):** lettering desenhado por trajetórias de lata (esqueletos OFL de traço único, mais gesto e inclinação) e pintura procedural em 5 camadas, com seeds fixas e assets a 2×. Detalhes em `design/sistema/spray/README.md`.
- **Animação:** a revelação segue a ordem real dos traços, e o overspray nasce junto com cada traço. Os respingos ficam no fim dos traços, e os escorridos descem depois da escrita. A estrutura entra com máscara e bloco, sem elástico.
- **Testes:**
  - **T01, amarelo:** "10" preto com VITÓRIAS, branco Expressive sobre a faixa preta.
  - **T02, preto:** TREINOS off-white com QUANTOS amarelo Expressive.
  - **T03, off-white:** QUE COMEÇOU preto com NO DIA 1. preto Hero.
  - O amarelo sobre off-white foi descartado no T03 por contraste fraco e por cobrir a estrutura.
- **Próximo passo:** depois da aprovação, aplicar às 99 telas do storyboard com os modelos A–F, a distribuição 50/35/15 e a lista de palavras prioritárias.

### v13.1 — Ajustes do cliente nos testes

- **Spray mais lento:** palavra curta 1,1 s, palavra média 1,5 s, frase 1,9 s.
- **Ordem de leitura:** a linha do tempo segue a ordem do texto. No T02, por exemplo, QUANTOS é pintado primeiro, depois entram TREINOS e A GENTE FEZ?.
- **Pontuação:** a pontuação fica no fim da frase do roteiro ("Quantos treinos a gente fez?"). O "?" saiu de TREINOS e agora fecha A GENTE FEZ.

### v13.2 — Entrada das fotos (realismo)

- **Fim do bloco:** as fotos deixaram de deslizar juntas com fade. Agora entram uma por vez, com 0,34 s entre elas, como polaroids colocadas à mão sobre a mesa.
- **Chegada:** cada foto vem de fora do quadro, levemente erguida (6,5% maior, com sombra longa e difusa). Desacelera por atrito, desce no último terço do movimento e a sombra encosta na mesa.
- **Assentamento:** a rotação se acomoda com um ajuste mínimo e amortecido. Há desfoque de movimento proporcional à velocidade, como numa câmera a 30 fps.
- **Fita:** é colada 0,1 s depois do pouso, com uma leve pressão de escala.
- **Sem fade:** a foto aparece inteira assim que entra no quadro, como um objeto físico.

## v13.3 — Sistema aplicado às 99 telas do storyboard

- **Motor de página compartilhado** (`design/sistema/cena.js`): itens em ordem de leitura, máscaras estruturais, spray, fotos colocadas à mão e cartões de mídia a definir. Os testes e as telas usam o mesmo código.
- **Gerador** (`design/build-cenas-v13.js`):
  - confere o texto com o roteiro;
  - mede a tipografia real no navegador;
  - escolhe layout (A–F), nível e cores pelas regras de contraste;
  - reaproveita os testes aprovados (C21, C61, C95) e refaz os styleframes 02, 04, 05 e 06 no sistema v13.
- **Correções no lettering, encontradas na revisão das 99 telas:**
  - espaçamento por colisão: o "I" fundia com o N em TREINOS, CANSATIVO e DESISTIR;
  - escorridos proibidos em C, Ç, G, O, Q, S, U e acentos: a gota fazia ECHO virar "EÇHO" e depois "ECHQ";
  - máscara estrutural com folga acima: os acentos sobre maiúsculas eram cortados (NÃO, LÁ).
- Os três testes aprovados foram recalibrados para manter a mesma largura com o novo espaçamento.
- **Duração:** 6:34, contra 5:34 no storyboard, por causa do spray mais lento e da ordem de leitura. Detalhes por tela em `docs/cenas-v13.md`.

### v13.4 — Duração de volta à do storyboard (5:36)

- **Pedido do cliente:** voltar a cerca de 5:30.
- **Orçamento por tela** (`durAlvo` em `cena.js`): cada tela tem como alvo a duração do storyboard e, quando passa dele, é comprimida em níveis (intervalos menores → spray mais rápido, no máximo até a velocidade original → leitura de 0,8 s).
  - 33 telas não mudaram;
  - 27 voltaram à velocidade original do spray;
  - as demais ficaram no meio-termo.
- **Fotos:** a leitura do texto passa a acontecer enquanto as fotos pousam.
- **Ajustes pontuais:** a revelação dos 72 tracinhos caiu de 1,6 s para 1,0 s, e o intervalo entre as fotos dos mosaicos, de 0,2 s para 0,14 s.

## V14 — reconstrução (21/12/2026)

- Novo roteiro V14 do cliente (9 atos). A V13 fica preservada (commit c3e29dc + arquivos v13 intactos); V14 em `design/v14/` e `docs/v14/`.
- Storyboard de 45 cenas, 4:09 com o roteiro inteiro e leitura confortável; condensação para ~3:56 proposta, não aplicada.
- 39 fotos por ID (`materiais/fotos/v14/NN.ext`, fora do git), placeholders neutros nos espaços definitivos; guia em `docs/v14/guia-fotos.md`/`.csv`.
- Grafite restrito a 8 cenas (assinatura). Geist (fonte do manual) nas frases de apoio; Archivo mantida como estrutural.
- Implementação prevista em Remotion após aprovação.

## V14.1 — animatic de movimento (Remotion)

- Implementado em `echo-replay/remotion/` (Remotion 4.0.551). O texto vem só de `src/dados/cenas.json`, conferido contra `design/v14/roteiro.js` por `npm run conferir`; as divisões visuais de uma linha usam `divide()`, que falha se os pedaços não recompõem a frase exata.
- Fotos são substituídas por arquivo numerado (`materiais/fotos/v14/NN.*`), sem refazer a linha do tempo; ajuste fino em `src/dados/ajustes.json`. Placeholders limitam o zoom a 1,3 só para legibilidade do rótulo.
- S17 passou a trios iguais (480 × 600) para as 9 chegadas; S33/S34 abrem em detalhes do troféu; S22 sem números para não antecipar o 24.
- Trilha provisória sintetizada (autoria própria) com efeitos alinhados; música definitiva pendente.
- Renders, áudio e fotos ficam fora do git (repositório público).
- 22.12.2026 — Amarelo oficial do escudo: #FFD500 (o do site). O vetorial do Drive (#FBC23B) não é usado.

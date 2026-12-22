# Echo Replay 2026 — V14.1 · Relatório de implementação

**Animatic de movimento completo, com placeholders de 01 a 39 e trilha provisória.**

| | |
|---|---|
| Duração | **4:09** (249 s · 7.470 quadros). Está dentro da faixa de 3:45 a 4:10. |
| Formato | 1920 × 1080, 30 qps, H.264 com áudio AAC |
| Cenas | 45 cenas (S01–S45) em 9 atos, numa única composição Remotion (`EchoReplay`). Há também `Ato1`…`Ato9` para revisar cada ato isolado. |
| Texto | 118 linhas do roteiro aprovado, cada uma exatamente uma vez e no ato certo. Os 8 grafites conferem com a cena (`npm run conferir`). |
| Fotos | 39/39 com espaço definido, em 106 usos (mapa em `mapa-fotos.md` / `.csv`). |
| Projeto editável | `echo-replay/remotion/` (Remotion 4.0.551, React 19, TypeScript) |

## 1. Como o projeto funciona

```
echo-replay/remotion/
  src/dados/cenas.json       cenas, durações e textos aprovados (fonte única do texto na tela)
  src/dados/ajustes.json     ajuste fino por foto: escala, dx/dy, foco, escurecer
  src/dados/sprays-def.json  os 8 grafites (motor de spray v13, sem fontes "grafite" prontas)
  src/lib/base.tsx           curvas, mola, tremor, câmera, Foto/placeholder, revelações de texto, spray, anéis de eco, traços
  src/atos/ato*.tsx          as 45 cenas
  scripts/prep.js            copia fotos de materiais/fotos/v14 → public/fotos e pré-calcula os grafites
  scripts/conferir.js        conferência do texto contra design/v14/roteiro.js
  scripts/mapa.js            gera o mapa de fotos com os timecodes atuais
  scripts/trilha.py          trilha provisória + efeitos alinhados às cenas
  scripts/quadros.mjs        quadros de revisão em instantes escolhidos
```

### Comandos

- `npm run studio`: abre a pré-visualização editável.
- `npm run render`: prepara, confere o texto e renderiza o MP4.
- `npm run revisao`: gera a versão leve (540p).

### Troca das fotos

Não é preciso refazer a linha do tempo. Salve as fotos como `NN.jpg`, `.png` ou `.webp` em `echo-replay/materiais/fotos/v14/` (fora do git, porque o repositório é público). Os recortes sem fundo das fotos 04, 05 e 36 vão como `NN-recorte.png`. Rode `npm run render`.

- **Onde cada foto entra:** cada placeholder já ocupa a posição, o tamanho, a máscara, o movimento de câmera e o ponto focal definitivos.
- **Ajuste fino:** vai em `ajustes.json`, sem tocar no código.
- **Exceção nos placeholders:** o zoom das macros (troféu, uniforme e saltos de enquadramento da foto 33) fica limitado a 1,3, para o rótulo não cobrir a legenda. As fotos reais usam a escala completa programada (até ×3,2).

## 2. Técnicas por ato (comportamento audiovisual próprio)

| Ato | Modo | O que foi feito |
|---|---|---|
| 1 | Nostálgico / curiosidade | Faixas de fotos em paralaxe alternam com quadros em tela cheia, com tremor de projetor (*gate weave*), zoom rápido e congelamento na 35. A rebobinagem tem fatias deslocadas de fita, lampejos de 35 → 33 → 30 → 29, um carimbo de data que volta de 21.12.2026 até 29.11.2025 e anéis que se contraem até um ponto amarelo. |
| 2 | Nostálgico | O ponto amarelo vira a linha que abre a data, e a foto 01 é vista através dos algarismos (máscara de texto com fundo fixo na tela). A data cresce até a 01 ocupar a tela. Uma folha de álbum entra, a 02 pousa como foto impressa (física de pouso e fita) e o grafite JOGAR. é escrito. A linha da quadra vira a máscara que abre a 03. Linhas em perspectiva só na metade inferior, longe dos rostos. A linha de fundo sobe e vira o campo amarelo. |
| 3 | Dados | **Exatamente 72 marcas** em rajadas que aceleram. Elas convergem e viram o **72**, que rola como placar mecânico até **144** e conta acelerando até **8.640**. Uma cortina preta inverte as cores exatamente na borda, com barras de onda sonora. Os algarismos viram as **6 colunas de dias**, com relógios girando e 24 marcas de hora cada. Depois, molduras que se desenham. **Gabi × Carol**: divisão diagonal, recortes que sobem com mola, nomes em paralaxe atrás das atletas e anéis de eco. A composição encolhe e vira um cartão que pousa na cena seguinte. |
| 4 | Pertencimento | Recuo da câmera revelando o mural e molduras tracejadas que surgem em ondas. As portas abrem em 3D sobre luz amarela. **Seletiva em 2 grupos de 4** (~4 s cada), com persiana, faixa de nome e travelling entre os grupos. **Chegadas 14–22: 3 trios de retratos iguais (480 × 600)**, com câmera que para em cada trio (~3 s). Assim nenhuma atleta tem destaque diferente e nenhuma é cortada. Depois, o mosaico das 17 e **Eduarda** com travelling lento, texto em fases, grafite com o nome e escurecimento. |
| 5 | Afeto | A bola rola por um mural de 3840 px com a câmera acompanhando; cada painel acende quando ela passa (24, 25, o 26 num laptop, o 27 num monitor). **Echo TV** em linguagem de replay: indicador REC, contadores rolando e barra de capítulos proporcional (47/14/2). As linhas se dissolvem em desfoque antes de "Mas algumas coisas...". **12 s de memórias**: 31 e 32 impressas com texto, transição em chicote para a 28 em tela cheia e dissolução lenta para a 29. A S24 é um **momento sem texto** (álbum visto de cima, virada de página) antes do grafite "Não cabe em estatística." |
| 6 | Esportivo | Linhas da quadra acendem no ritmo e viram a moldura do placar. **24 em 7 segmentos** que gira, sobe e se divide em 9 / 5 / **10**, com mola e tremor no 10. Na 33, três enquadramentos com corte seco e tremor. **Escalada de impacto**: VOLTOU. entra deslizando com desfoque de movimento, TREINOU. bate vindo da profundidade com tremor forte, e um varrido amarelo na diagonal traz o grafite TENTOU DE NOVO. Divisão 33 \| 34 com barra do ano, só a 2ª metade acesa (sem curvas nem números inventados). A 35 desacelera até congelar; um círculo de marcação vira ondas de eco. |
| 7 | Emoção | Começa direto nos **detalhes ampliados do próprio troféu** sob luz rasante, sem prateleira vazia. Silêncio de ~1 s, depois a luz revela o recorte do troféu com mola lenta e anéis. O título entra junto com a mudança forte de som (sino e entrada do piano). Na 37, a revelação é circular a partir do troféu, com 2 s de contemplação e sem efeitos concorrentes. O brilho cresce e vira o amarelo do 2027. |
| 8 | Trailer | **2027.** vem da profundidade (escala 7 → 1, rotateX 40° → 0, inclinação), com onda de choque, tremor e faixas diagonais. A faixa "AGORA A GENTE QUER MAIS." entra inclinada a −3°. O trailer tem 7 blocos (≥ 0,9 s cada), varridos diagonais alternados, cores alternadas e barra de progresso. **Uniforme**: três janelas diagonais da mesma foto de detalhe, cada uma com câmera própria (gola, tecido, escudo), varredura de luz e colapso em faixas. As linhas da quadra passam além do quadro e o grafite ECHO SOCIAL. é escrito. Ondas de reverberação contínuas. |
| 9 | Crescendo | Quatro dedicatórias: 01 → trilho dos 17 retratos → 33 → **colagem de coletivas (03, 37, 35, 34)**, que representa as fundadoras e todas que vieram depois. **01 → 39** com a mesma câmera, revelada por uma linha amarela que varre a tela, e tempo para "Olha o que a gente construiu juntas.". Depois, 2026/2027, o 2027 com o grafite COMEÇA AGORA. e o escudo oficial no preto com ondas sutis. |

**Curvas usadas** (cada uma com uma função):

- `impacto`: chega rápido e assenta;
- `precisão`: estrutural;
- `contemplação`: câmeras lentas;
- `acelera`: saídas;
- `freia`: speed ramp e contadores;
- `mola`: recortes e placas, com elasticidade controlada;
- `tremor`: impactos.

O grão analógico é animado (troca a cada 2 quadros) em todo o filme.

## 3. Áudio

- **Trilha provisória sintetizada por mim** (`scripts/trilha.py`). Não é a música final. Ela existe para o animatic ter ritmo, silêncios e impactos no lugar.
  - A progressão é I–V–vi–IV, e o clima muda por ato: pad no Ato 1, piano no 2, batida a 112 bpm no 3, piano com batida no 4, piano no 5, bateria de trailer no 6 e no 8, piano e pad no 7 e no 9.
  - Há silêncio total na abertura do troféu (S35) e um corte antes de "Não cabe em estatística".
- **Efeitos alinhados às cenas:**
  - rebobinagem;
  - 72 ticks nas marcas;
  - papel (fotos impressas, álbum);
  - spray em cada grafite;
  - bola rolando;
  - bipes do placar;
  - apito;
  - impactos e *booms*;
  - *riser* antes do 8.640 e do 2027;
  - sinos no troféu e no escudo.
- **Limitações:**
  - a música final não foi escolhida, então os cortes ainda não estão sincronizados a uma faixa real;
  - os efeitos são sintéticos, não gravações;
  - não há depoimentos nem vozes das atletas, e nada disso foi simulado.

  Quando a faixa definitiva chegar, os tempos das cenas (`cenas.json`) podem ser ajustados às batidas sem refazer as cenas.

## 4. Mudanças em relação ao storyboard V14

- **Duração por cena redistribuída** (o total de 4:09 foi mantido):
  - seletiva em 8 s (2 × 4);
  - chegadas em 9 s (3 × 3);
  - memórias em 12 s;
  - trailer em 8 s.
- **S17:** de retratos grandes e pequenos misturados para três trios iguais. Isso resolve a Amanda (14) cortada no quadro-chave.
- **S22:** sem números. Os números de treinos e jogos não aparecem de novo, para não adiantar o 24 do Ato 6.
- **S33/S34:** em vez da prateleira vazia, começam nos detalhes do troféu, como pedido no brief de produção.
- **S42:** a última dedicatória usa a colagem das coletivas 03/37/35/34. Nenhuma foto nova foi acrescentada.
- **Ato 1:** os lampejos da rebobinagem reutilizam 35, 33, 30 e 29 como memória antecipada. Não simulam registros diferentes.

## 5. Revisão feita

- **Quadros de revisão** de todas as cenas, em 3 instantes cada, mais uma folha do filme inteiro a cada 3 s. Foram corrigidos:
  - acentos cortados no texto estrutural (S06, S26);
  - linhas sobrepostas (S11, S14, S18);
  - texto atrás das portas (S14);
  - placar cortado no topo (S27);
  - textos longos do trailer saindo do quadro (S38, S39, S37);
  - linha da quadra cruzando o grafite JOGAR. (S06);
  - rótulos de placeholders ampliados cobrindo legendas (S33, S34, S39).
- **Detecção de quadros pretos:** todos os trechos escuros são intencionais. São eles:
  - o ponto da rebobinagem (S03 → S04);
  - aberturas só de texto;
  - o fechamento das portas (S13);
  - o silêncio antes do troféu (S35);
  - o final com o escudo.
- **Texto:** `npm run conferir` passou (118 linhas, 8 grafites, 4:09).
- **Texto fora do roteiro:** o único é o selo **ECHO TV** da S21, o nome do canal, que já estava no storyboard V14 aprovado. Placeholders e carimbo de data da rebobinagem são elementos de interface.

### Não verificado

- **Escuta crítica da mixagem:** não houve. Os níveis medidos dão média de −14,8 dB e pico de 0 dB, com limitador.
- **Enquadramento e foco:** só com as fotos reais. A troca vai exigir uma rodada de ajustes em `ajustes.json`.
- **Escudo:** o arquivo disponível tem só 284 px. Ele é exibido em tamanho nativo (pequeno) para não perder nitidez.

## 6. Decisões pendentes (não bloqueiam o animatic)

1. ~~Amarelo oficial~~: **#FFD500**, conferido no site e no arquivo do escudo (ver `materiais-echofinanceiro.md`). O escudo vetorial do Drive usa #FBC23B, mas o cliente confirmou **#FFD500** como oficial (22.12.2026).
2. Música definitiva (estilo e licença) e a gravação do grito de união, se houver.
3. ~~Nome e colocação do torneio do troféu~~: a foto do troféu mostra **3º lugar · Vôlei Feminino · Interpesca 2026**. O roteiro não cita torneio nem colocação, e nenhum texto foi acrescentado.
4. Destaque às fundadoras: hoje é feito pelas coletivas. Se quiserem fotos específicas, precisam ser novas fotos numeradas, a partir de 40, com aprovação.
5. Vídeos curtos reais (V01–V03) para Echo TV, jogadas e memórias. Os espaços estão previstos, mas a numeração depende de aprovação.
6. Fotógrafo do ensaio de 2027 e itens confidenciais do uniforme.
7. Data da seletiva e eventuais piadas internas ou depoimentos (somente reais).

## 7. Materiais necessários

- Fotos 01–39 conforme `mapa-fotos.md` e o guia da V14 (`docs/v14/guia-fotos.md`).
- Recortes sem fundo de 04, 05 e 36. Podem ser feitos aqui, a partir das fotos, quando chegarem.
- Foto 38 em alta resolução (≥ 4000 × 5000), porque recebe zoom de até ×3,2.
- Escudo: aplicado o de 400 px do site, que basta para o tamanho atual. A versão vetorial chegou pelo Drive (`echo_logo.pdf`), mas usa o amarelo #FBC23B, diferente do #FFD500 do site. O cliente confirmou #FFD500, então segue o PNG do site.
- Fotos 04–21: aplicados os retratos oficiais do site. Faltam 22 (Aramiza) e os recortes de 04 e 05.
- Foto 36 (troféu): aplicada a foto do Drive (`Trofeu.png`, 1199 × 1312). Os macros da S33 e da S34 foram reduzidos de ×2,5–2,7 para ×1,5–1,75, para não perder nitidez, e ganharam degradê escuro atrás do texto. Na S35 entra a foto inteira, porque o troféu de acrílico transparente não permite um recorte limpo.
- Foto 23 (Eduarda): aplicada a foto vertical do Drive, na metade esquerda da S19.
- Drive: aplicadas, de forma provisória, as fotos 35 (D18) e 31 (D09), além do logo oficial da Echo TV na S21. As outras 18 fotos aguardam destino (ver `materiais-drive.md`).

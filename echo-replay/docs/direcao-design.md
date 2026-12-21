# Direção de design — ECHO REPLAY 2026 (em discussão)

Pedido do cliente (21/12/2026): estilo Spotify Wrapped. Números dinâmicos, elementos gráficos, motion graphics bem trabalhados, elementos de vôlei e o mascote (gato preto).

## Princípios

1. **Energia alta do começo ao fim**, com variação de ritmo entre capítulos, sem trechos parados.
2. **Estatística como entretenimento:** pergunta → suspense → revelação com número animado.
3. **Formas geométricas chapadas em movimento**, campos de cor cheios e composições assimétricas.
4. **Identidade Echo, não Spotify:** paleta só amarelo, preto, grafite e off-white. O "efeito Wrapped" vem de forma, escala e movimento, não da paleta multicolorida.

## Elementos gráficos

| Elemento | Origem | Uso |
|---|---|---|
| Bola | Vôlei, redesenhada como forma plana (círculo com gomos curvos) em amarelo e preto | Máscara de transição, "ponto" de contadores, trajetórias |
| Rede | Grade de losangos | Textura de fundo, revelação de fotos por trás da malha |
| Linhas de quadra | Retângulos e linhas | Molduras, gráficos de barra, divisão de tela |
| Trajetória | Arcos de saque e ataque | Ligam um número ao próximo |
| Ondas | Faixas do uniforme | Fundo vibrante, reverberação dos números |
| "ECHO" repetido | Bandeira | Paredes tipográficas, transições |
| Arcos do monograma | Marca | Pulso entre capítulos |
| Gato preto | Mascote oficial | Removido do vídeo |

## Mecânicas estilo Wrapped aplicadas ao roteiro

- **Contadores:** 72 treinos, 144 horas, 24 amistosos, 47 · 14 · 2 do Echo TV.
- **Conversões divertidas:** 144 horas → "6 dias seguidos" com relógio girando.
- **Ranking/pódio:** "Quem esteve mais presente?" → Gabi e Carol no topo (período do painel).
- **Placar:** 10 · 5 · 9 em placar de ginásio, com barras que crescem.
- **Curva da virada:** linha de quadra que vira gráfico.
- **Cascata de nomes:** seletiva e chegadas como cartões que caem e se empilham.
- **Card-resumo final:** "Echo 2026 em um card" com os principais números. Pode virar post depois.

## Mascote

**Removido do vídeo** por decisão do cliente (21/12/2026). Ver `docs/decisoes.md`.

## Direção v2 (vigente)

- **Mosaico de fotos:** quadros com cantos arredondados preenchem a tela, inclinados de -8° a 8°. Fileiras (ou colunas) alternadas correm em sentidos opostos.
- **Fotos sempre coloridas.** Quando houver texto por cima, escurecer com uma camada preta parcial.
- **Tipografia irregular:** a mesma frase mistura tamanhos de 40 a 720 px e pesos de 300 a 700, com linhas deslocadas e palavras pequenas encaixadas no alto das grandes. Os números ficam sempre monumentais.
- **Fundos:** preto, grafite ou amarelo chapado. O bloco amarelo aparece sobre o mosaico nas telas de fechamento.
- Gerador dos frames: `design/build-frames.js`.

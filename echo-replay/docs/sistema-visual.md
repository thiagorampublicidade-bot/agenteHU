# Sistema visual (v4 → v5)

> **v5 vigente:** acabamento de cartaz de festival / lambe-lambe. Ver `design/build-v5.js` e `design/sistema/materia.js`. As seções abaixo descrevem a estrutura v4, que continua valendo para composição e grafismos. A tipografia v5 usa Anton + Anybody + Permanent Marker, com a Geist como apoio.

# Sistema visual v4 — "ECHO: o impacto que reverbera"

Aplica o briefing de redesign do cliente (21/12/2026). Os styleframes estão em `design/frames-v4/` (gerados por `design/build-v4.js`) e os grafismos em `design/sistema/grafismos.js`.

## Cores
Somente as oficiais: preto #0A0A0B, amarelo #FFD500, off-white #F4F4F2 e cinza #AEAEB3 (pontual). As inversões alternam entre preto/amarelo, amarelo/preto, branco/preto, preto/branco e telas divididas. O amarelo oficial continua pendente (#FFB600 × #FFD500 × #FBC23B); por enquanto usamos #FFD500.

## Tipografia (só Geist, conforme o manual)
O manual de marca determina somente a Geist e proíbe outras fontes. A Geist vai do peso 300 ao 700 e não tem eixo de largura. As três categorias do briefing ficam assim:
- **Primária:** Geist 700, entrelinha 0,74 e espaçamento −0,055em. Usada em números e palavras-chave.
- **Secundária:** Geist 700 vazada (só contorno), em faixa de cor ou na vertical. Substitui a condensada, que a família não tem.
- **Apoio:** Geist 300/400/500 em frases curtas.
Se o cliente autorizar uma família condensada complementar, ela entra como secundária.

## Quatro linguagens
| Linguagem | Uso | Frame |
|---|---|---|
| Editorial experimental | Perguntas e frases narrativas | SF01 |
| Tipografia monumental | Estatísticas | SF02, SF06 |
| Maximalismo geométrico | Vitórias, celebração e clímax | SF03 |
| Minimalismo contrastante | Pausas e dados sensíveis | SF05 |
| (equilíbrio modular) | Dados neutros | SF04 |

## Grafismos (biblioteca)
- **Principais:** anéis concêntricos (reverberação) e contagem, com um traço por item real (72 traços = 72 treinos; 47 células = 47 registros; 5 pontos = 5 empates).
- **Ondas em 6 versões:** chapada, de linhas, fragmentada, concêntrica, tipográfica e geométrica.
- **Secundários:** estrela de 16 pontas, raios de impacto, asteriscos, retícula e granulação fina de impressão.
- **Regra:** grafismo com dado só repete quantidades reais. Nenhuma altura ou proporção é inventada.

## Fotos
Nos frames, as fotos são de marcação: amostras do Drive, identificadas na tela como "foto provisória". Tratamentos usados: foto dentro do número (SF02), foto no ponto do "?" (SF01), recorte circular (SF03) e miniaturas de registro (SF06). Está pendente a escolha entre foto colorida e duotone preto/amarelo; para comparar, existe a variação `02-72-duotone`.

## Movimento previsto (vale para o storyboard)
- **SF01:** o ponto do "?" pulsa e emite os anéis; ao final, o ponto cresce e vira a próxima tela.
- **SF02:** os 72 traços acendem em sequência; o 72 entra em escala; os contornos se afastam como eco.
- **SF03:** a estrela se expande em impacto, os raios disparam e os asteriscos giram uma vez.
- **SF04:** as duas metades deslizam em sentidos opostos e se encontram no 5.
- **SF05:** entra devagar, com um único anel se abrindo.
- **SF06:** as 47 células se preenchem em ritmo de contagem e o bloco amarelo empurra a tela.
- **Transições:** um elemento da cena anterior se transforma na próxima (máscara, bloco ou onda).

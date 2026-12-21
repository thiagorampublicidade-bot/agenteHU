# Biblioteca de spray (v13)

Grafite pintado de forma procedural (método C, híbrido). O lettering é desenhado à mão a partir de esqueletos de traço único, e um motor em canvas deposita tinta ao longo das trajetórias da lata. Não há fonte brush, contorno, sombra, offset, extrusão nem brilho.

## Arquivos

| Arquivo | Papel |
|---|---|
| `niveis.js` | Parâmetros centralizados: níveis Clean / Expressive / Hero, cores, `duracao(texto)`, `ESCALA_ASSET` (2×). |
| `lettering.js` | Texto → trajetórias da lata. Usa os esqueletos `materiais/fontes/esqueletos/EMSTech.svg` (OFL), mais um "1" próprio e os acentos. Aplica gesto, inclinação, rotação e suavização. |
| `../cena.js` | Motor de página: itens em ordem de leitura, máscaras, spray, fotos colocadas à mão. Usado pelos testes e pelas 99 telas. |
| `motor.js` | `SPRAY.pintar(canvas, spec, progresso)`. Pinta as 5 camadas e anima a escrita na ordem dos traços. |

## Camadas de tinta

1. **Núcleo de pigmento**: dabs acumulados até ficar sólido, com densidade levemente irregular.
2. **Borda pulverizada**: quebra estocástica local, sem desfoque uniforme em volta da palavra.
3. **Overspray**: microgotas que nascem junto com o traço, densas perto dele e caindo com a distância.
4. **Respingos**: poucos, sempre no fim de um traço (nunca à frente da escrita).
5. **Escorridos**: saem de trechos quase horizontais, onde a tinta acumula, e descem depois da escrita. São no máximo 1 (Expressive) ou 2 (Hero). Nunca saem de C, Ç, G, O, Q, S, U nem de acentos, porque a gota mudaria a leitura (C → Ç, O → Q).

**Espaçamento**: o esqueleto é espaçado por colisão. Os perfis das letras vizinhas são comparados por faixa de altura e o vão nunca fica menor que 1,15× o traço, para que hastes como I + N não se fundam.

## Níveis

| Nível | Uso | Proporção alvo |
|---|---|---|
| `clean` | Informação secundária e frases narrativas. Sem respingos nem escorridos. | ~50% |
| `expressive` | Palavras de impacto, perguntas e conquistas. | ~35% |
| `hero` | Revelações, clímax, identidade Confra e encerramento. | ~15% |

## Contraste, sem sombra

- **Preto:** grafite amarelo ou branco.
- **Amarelo:** grafite preto, ou branco sobre números e palavras pretas.
- **Off-white:** grafite preto, ou amarelo sobre elementos pretos.

Evitar amarelo pequeno sobre branco e branco sobre amarelo. Quando faltar contraste, recompor a cena. Nunca contornar.

## Tempo

- **Duração:** `duracao(texto)` dá 0,7 / 1,1 / 1,5 / 1,9 s conforme o comprimento do texto (v13.1: mais lento, a pedido do cliente).
- **Ordem:** os elementos entram na ordem de leitura do texto, seja tipografia estrutural ou spray. O spray não espera a estrutura terminar.
- **Escrita:** ocupa `ESCRITA` (86%) do progresso, e os escorridos ocupam o resto.
- **Pausas:** a lata levanta entre traços, e isso também consome tempo.

## Modelos de layout

- **A — Estrutural:** o grafite assina a tipografia sólida.
- **B — Sobreposição:** o grafite cruza a estrutura.
- **C — Contraste lateral:** o grafite fica ao lado do número ou da palavra.
- **D — Intervenção diagonal:** o grafite liga dois blocos.
- **E — Grafite protagonista:** o grafite é o foco da cena.
- **F — Tipografia + fotografia:** o grafite nunca passa sobre rostos.

## Testes

```bash
node design/build-testes-v13.js && node design/render-testes-v13.js
```

Gera em `previews/v13/` (fora do git): o frame completo, o recorte a 100%, o detalhe a 200% e o MP4 da formação dos traços.

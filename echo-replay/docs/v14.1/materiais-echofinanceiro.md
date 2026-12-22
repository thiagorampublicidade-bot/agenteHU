# Materiais do repositório echofinanceiro aplicados à V14.1

Fonte: site oficial do Echo Vôlei (`thiagorampublicidade-bot/echofinanceiro`): retratos do elenco, escudo, galeria do time, miniaturas do Echo TV e media kit 2026. As fotos foram copiadas para `materiais/fotos/v14/`, que fica fora do git.

## Resolvido

| Pendência | Situação |
|---|---|
| Amarelo oficial | O site (`--yellow`) e o arquivo do escudo usam **#FFD500**, a cor que o vídeo já usa. O fundo do media kit aparece como ~#F2C506, mas é JPEG comprimido; tomei como referência a cor dos arquivos digitais. |
| Escudo | Usado `img/logo.png` (400 × 400, fundo transparente), sem alterações, no lugar do arquivo de 284 px. Para telão, ainda vale exportar do ESCUDO_ECHO.ai em ≥ 2000 px. |
| Fotos 04–21 | Retratos oficiais do elenco (`img/atletas/*.jpg`, 640 × 800, 4:5), com o mesmo nome de arquivo e de roteiro. 04 Gabi, 05 Carol, 06 Jessica, 07 Brabo (`isa-brabo`), 08 Jasminy, 09 Gleice, 10 Juliana, 11 Ana Alice, 12 Karen, 13 Laura, 14 Amanda, 15 Ana Julia, 16 Yasmin, 17 Vitória, 18 Polly, 19 Luana, 20 Rayssa, 21 Viviane. A resolução é suficiente para os espaços (no máximo 600 × 750). |

## Parcial

- **04 e 05 (Gabi e Carol):** entram como retrato inteiro dentro do espaço. O recorte sem fundo continua pendente e o vídeo passa a usá-lo sozinho quando `04-recorte.png` e `05-recorte.png` existirem.
- **22 (Aramiza):** não há retrato no site.
- **23 (Eduarda):** só existe o retrato 4:5 de 640 × 800 da comissão. O espaço é 16:9 em tela cheia, então ele exigiria ampliar 3× e cortar o rosto. Não foi aplicado.

## Encontrado, aguardando atribuição

A galeria `img/fotos-do-time/foto-01…28.jpg` tem coletivas, jogos e momentos espontâneos de 2026. Não atribuí nenhuma dessas fotos aos números do vídeo, porque os arquivos não dizem qual é o primeiro ensaio, o Dia das Mães, o troféu etc.

- **Resolução:** as de 21 a 28 têm até 1400 px. As de 01 a 20, entre 560 e 940 px, ficam suaves em tela cheia.
- **Marca-d'água:** algumas têm o crédito do fotógrafo gravado na imagem (04, 09, 17, 25).
- **Echo TV:** há 5 miniaturas, mas com títulos e datas gravados. Por isso não entraram como imagem (seria texto fora do roteiro).
- **Media kit 2026:** traz uniformes 2026, projetos sociais e a página do idealizador. Não usei, porque o vídeo fala do uniforme de 2027.
- **Fundador:** há foto em `img/fundador-thiago.jpg`. Ele só entra se for aprovado como foto nova (40+).

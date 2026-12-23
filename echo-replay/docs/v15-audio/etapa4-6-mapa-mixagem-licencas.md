# ECHO REPLAY 2026 · V15 · Mapa sonoro, mixagem e licenciamento

A V15 recebe só o áudio novo. Textos, fotos, animações e estrutura são os mesmos da V14.3c aprovada, sem nenhuma mudança de timing visual.
- Para voltar ao áudio anterior, basta remover `public/audio/v15/`. O `prep.js` volta a usar a trilha provisória e o grito da S31.
- Direção musical: A, indie eletrônico. Tom de Lá maior (Lá menor na tensão), cerca de 120 BPM, e um motivo recorrente de 4 notas: Lá, Dó#, Mi, Si.

## Etapa 4 · Mapa sonoro (timecodes do vídeo final, 5:10,2)

| Tempo | Cena | Imagem | Fase | Música | Sound design |
|---|---|---|---|---|---|
| 0:00 | S01 | Quadra vazia, perguntas | Nostalgia | Pad quente e o tema na guitarra, bem baixos. Pausa em "Você imaginaria…" (0:10–0:11). | Room tone real do ginásio; bolas distantes reais com reverb de ~1,8 s; rangido de tênis. |
| 0:11 | S03 | Rewind de 23 fotos | Nostalgia | A própria abertura tocada ao contrário, acelerando e freando como fita. | Zumbido de fita, um tique em cada foto (23), tape stop e blip. |
| 0:21,95 | S04 | **29.11.2025** | — | Entra o tema (Lyria). | Impacto grave na data. |
| 0:25,9 | S05–S07 | Origem, primeiro jogo | Descoberta | Tema quente; kick e baixo entram por volta de 0:35. | Sprays nos grafites PRIMEIRO, JOGAR e PRIMEIRO2. |
| 0:48,5 | S08–S10 | "Escolhemos voltar", números | Celebração | Baixo pulsante, palmas e arpejo, em 3 degraus. | Impactos proporcionais em **72** (0:52,95), **144** (0:54,8), whoosh e **8.640** (0:58,1). Spray em SEMPARAR. |
| 1:05,6 | S11–S17 | Atletas e retratos | Pertencimento | Groove indie otimista. | Whoosh na entrada de GABI E CAROL. Notas do motivo em cada retrato (S15 grave, S17 uma oitava acima). |
| 1:48,7 | S18M | **Manu** | Pertencimento | Sobe a intensidade (1:49). | Whoosh de transição e spray em MANU. |
| 1:59,3 | S19 | **Eduarda** | Pertencimento | Passagem mais suave e quente. | Spray em EDUARDA. |
| 2:07,5 | S20–S21 | Estrutura, Echo TV | Pertencimento | Texturas digitais, plucks. | Blips de interface discretos em bolas, rede, site e assistente. Whoosh digital no Echo TV. |
| 2:20,7 | S22–S25 | Amizades, resenha, estatística | Pertencimento | Menos percussão, guitarra quente. | Spray em ESTATÍSTICA. |
| 2:44,8 | S26–S28 | "Dentro de quadra nem sempre foi fácil" | Tensão | A melodia sai; pulso grave e toms. | Passos, tênis e bola reais em loop irregular. Placar girando com 36 tiques; baques em derrotas e empates; impacto em VITÓRIAS. |
| 2:58,75 / 2:59,65 / 3:06,95 | S29 | **Voltou / Treinou / Tentou de novo** | Superação | Golpes em crescendo. | 3 impactos crescentes. Whoosh em cada coluna de vídeo das grades. Spray em TENTOU. |
| 3:10,5 | S30 | — | Superação | O tema volta com força. | — |
| 3:17,1 | S31 | **Grito real** | Orgulho | A música cai 20 dB. | Grito real das atletas com limpeza leve (HPF, EQ, compressão). O spray "OOOOO ECHO!!" acompanha o grito (3:19,05). |
| 3:25 | S32 | "Isso era só o começo" | Orgulho | Quase silêncio. | Spray em COMEÇO. |
| 3:27,2 | S32 | Grade de jogos | Orgulho | **Explosão** de breakbeat. | Impacto grande. |
| 3:31,1 | S33–S36P | Troféu, patrocinadores | Orgulho / Expectativa | Meio-tempo e swell melódico orgulhoso; elegante nos patrocinadores. | Só música: a foto do troféu é a protagonista. |
| 4:01,1 | S36Q | "Vem surpresa…" | Expectativa | Build com riser. | — |
| 4:05,85 | S37 | **2027** | Clímax | **Drop**. | Impacto máximo. Spray com lata chacoalhando em QUERMAIS. |
| 4:19,2 | S39 | **Uniforme novo** | Clímax | Quebra de 0,4 s. | Whoosh e impacto na revelação. |
| 4:23,6 | S40–S41 | Echo Social | Expectativa | Mais suave e harmônico, esperançoso. | Spray em SOCIAL. |
| 4:35,6 | S42–S44 | Agradecimento, comparação | Clímax | O motivo da abertura volta, crescendo. | Whoosh de "volta no tempo" na comparação (4:46,7). |
| 4:56,1 | S45 | **2027 COMEÇA AGORA** | Clímax | Ápice. | Impacto final grande. Spray com lata em AGORA. |
| 5:00,2 | S46 | **Vamos?** | — | A música para (corte em 5:00,6). | Só o spray do VAMOS: o silêncio é o efeito. |
| 5:04,1 | S46 | Escudo | — | — | **Assinatura sonora do Echo** (3,6 s). |

## Etapa 5 · Relatório de mixagem

**Camadas (stems em 48 kHz / 24-bit, alinhados ao vídeo desde 0:00):**

| Stem | Conteúdo | Tratamento |
|---|---|---|
| `musica.wav` | Lyria 4, em 3 fontes emendadas. Tema da abertura com rewind (0:00–0:22,6). Composição única de 5 min (0:21,3–4:01,6, cortando 0,8 s do silêncio pós-grito). Trecho de drop de 2027 (4:00,6–4:24,2). Composição única de novo (4:23,2–5:00,6). | Crossfades de 0,4 a 1 s. Automação: −20 dB sob o grito, −4 dB até a explosão, quebra de −16 dB no uniforme. |
| `ambiente.wav` | Room tone e sons de quadra reais (bola, passos) dos vídeos de treino do Echo. | HPF 140 Hz, LPF 4,2 kHz, reverb de ginásio. |
| `efeitos.wav` | Impactos, whooshes, sprays, tiques, blips e rewind. | Tudo sintetizado. Cada família tem variações de altura, peso e pan, para não repetir o mesmo som. |
| `vozes.wav` | Grito real das atletas (vídeo original). | HPF 100 Hz, −2,5 dB em 250 Hz, +2 dB em 3 kHz, compressão 2,5:1. Nenhuma voz sintética. |
| `assinatura.wav` | Assinatura sonora no escudo. | — |

**Masters (barramento: HPF 25 Hz, compressão leve 1,6:1; loudness com FFmpeg loudnorm em 2 passagens, modo linear):**

| Arquivo | Uso | Loudness | Pico | LRA |
|---|---|---|---|---|
| `echo-replay-v15-master-redes.wav` | Instagram, YouTube, WhatsApp. É o master usado no vídeo final. | −14,1 LUFS-I | −0,9 dBTP | 6,1 LU |
| `echo-replay-v15-master-evento.wav` | Exibição ao vivo, sem compressão de barramento. | −18,0 LUFS-I | −2,2 dBTP | 7,6 LU |

Pontos de controle no master de redes:

| Trecho | Nível (RMS) |
|---|---|
| Abertura | −33 dB (íntima, de propósito) |
| Música antes do grito | −17,7 dB |
| Grito | −14,8 dB (fica à frente) |
| Silêncio antes da explosão | −30,6 dB |
| Explosão | −14,8 dB |
| "Vamos?" | Silêncio relativo |
| Assinatura | −18 dB |

Para refazer a mixagem: `python3 -I remotion/scripts/audio/trilha_final.py <lyria> <stems_abertura> <sons_reais> <grito.wav> <cenas.json> <saída>`. O script inteiro está comentado e os tempos de cada efeito estão nele.

**Revisão (etapa 6):**
- Verificado:
  - loudness, picos e nível por cena;
  - emendas sem cliques (crossfades);
  - sincronia dos impactos e da explosão com os tempos das animações, tirados do código das cenas;
  - duração idêntica ao vídeo (310,2 s).
- Não verificado: uma escuta humana. A avaliação subjetiva fica com o cliente.

## Licenciamento

| Elemento | Origem | Situação |
|---|---|---|
| Música | Gerada pelo Echo no Google Lyria 4 (Gemini API), com chave do cliente, a cerca de US$ 0,10 por geração. Foram 8 gerações, cerca de US$ 0,80: 6 testes, 1 composição completa e 1 bloqueada pelo filtro de semelhança com obras existentes ("RECITATION"), que não gerou áudio. A versão final usa 3 delas. | Conteúdo original gerado pelo cliente. O áudio do Lyria leva marca d'água SynthID inaudível. Uso conforme os Termos Adicionais da Gemini API e a Política de Uso Proibido do Google. Recomendação: confirme os termos vigentes em ai.google.dev/gemini-api/terms antes de uso comercial ou monetizado. |
| Efeitos sonoros e assinatura | Sintetizados do zero, em código próprio (numpy, scipy, pedalboard). | 100% originais, sem amostras de terceiros. A assinatura pertence ao Echo e pode ser reutilizada. |
| Sons de quadra e grito | Vídeos do próprio Echo (treinos e grito). | Material do cliente. |
| Ferramentas | librosa (ISC), pedalboard (GPL-3.0, usada só como ferramenta, sem distribuição), pyloudnorm (MIT), FFmpeg (LGPL/GPL). | Nenhuma restrição sobre o áudio produzido. |

Nenhuma música comercial, banco de efeitos ou voz sintética foi usada.

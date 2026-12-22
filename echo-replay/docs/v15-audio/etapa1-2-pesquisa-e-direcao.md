# ECHO REPLAY 2026 · V15 áudio
## Etapas 1 e 2: pesquisa técnica e direção criativa

Base: V14.3c aprovada (5:10, 30 fps, 47 cenas). Nada visual será alterado sem autorização.
Data da pesquisa: 22.12.2026. Preços consultados em fontes públicas; vários vêm de terceiros e devem ser confirmados na página oficial antes da compra.

### Ambiente (verificado)
- Remotion 4.0.551. Hoje o vídeo usa `trilha-provisoria.wav` (44,1 kHz, 249 s, −12,4 LUFS), que é mais curta que o vídeo, e o grito (48 kHz, 4,3 s, −13,5 LUFS).
- Máquina sem GPU: 4 CPUs e 15 GB de RAM.
- Rede: os repositórios de pacotes estão liberados. ElevenLabs, Stability, Hugging Face, Freesound e o servidor de modelos do Demucs estão bloqueados, e cada um precisa de liberação.
- Instalado e testado: librosa 1.1.0, pedalboard 0.9.26, pyloudnorm, soundfile, scipy e noisereduce, além do FFmpeg 6.1 (com loudnorm, sidechaincompress, afir e arnndn).
- O teste mediu loudness, transientes e andamento do áudio original dos vídeos de treino e jogo, e aplicou um reverb de 1,8 s e compressão com o pedalboard. Os vídeos têm sons reais aproveitáveis: bola, tênis e ambiente de ginásio.

### Ferramentas avaliadas

| Ferramenta | Fonte | Finalidade | Vantagens | Limitações | API | Custo | Decisão |
|---|---|---|---|---|---|---|---|
| ElevenLabs Music | elevenlabs.io/eleven-music-model-specific-terms | Trilha instrumental completa | O composition plan define seções com duração exata, o que permite cortar a música nos timecodes do vídeo. Faixas de até 5–10 min. Mesma conta para efeitos sonoros. | Licença comercial só nos planos pagos. Self-serve exclui filme, TV e rádio. Créditos compartilhados entre os produtos. | Sim, com chave do usuário | Starter a partir de ~US$ 6/mês (confirmar) | **Recomendada** (paga, precisa de autorização) |
| Suno (Pro/Premier) | suno.com/pricing | Alternativa para o tema | Qualidade musical alta. Stems no plano pago. | Sem API oficial pública. O trabalho seria manual, no navegador. Não respeita timecodes. Termos e limite de downloads mudaram em set/2026. Direitos em disputa judicial. | Não (só wrappers não oficiais, que descartei) | ~US$ 8–10/mês | Plano B manual |
| Google Lyria 3 Pro | blog.google (Lyria 3 para desenvolvedores) | Trechos musicais | Barato (~US$ 0,08 por faixa) e em 48 kHz estéreo. | Preview. Até ~3 min por faixa. Não edita depois de gerar. Seriam preciso 2 ou mais faixas costuradas. | Sim (Gemini API) | ~US$ 0,04–0,08 por faixa | Alternativa |
| Stable Audio 2.5 | stability.ai/news (Stable Audio 2.5) | Trechos e texturas, inpainting de áudio | Dataset licenciado. Bom em eletrônico instrumental. Rápido. | Até ~3 min. Menos controle de estrutura longa. | Sim | ~US$ 0,08–0,20 por geração | Alternativa para texturas |
| ACE-Step 1.5 | huggingface.co/ACE-Step | Geração local open source (MIT) | Gratuito, com licença livre. | Precisa de GPU e de download do Hugging Face, que está bloqueado. Na CPU daqui seria lento demais. | Não | Grátis | Inviável neste ambiente |
| Udio | — | — | — | Downloads fechados depois do acordo com a UMG (out/2025). | — | — | Descartado |
| MusicGen (Meta) | — | — | — | Pesos com licença não comercial (CC-BY-NC). | — | — | Descartado |
| ElevenLabs Sound Effects | elevenlabs.io | Efeitos específicos (rewind, impactos, spray) | Texto para efeito, rápido. | Usa os mesmos créditos pagos. | Sim | Incluso no plano | Complemento opcional |
| Sons reais dos vídeos do Echo | materiais/videos | Bola, tênis, ambiente, risadas | Autênticos, gratuitos e do próprio time. | Captação de celular, que exige limpeza e EQ. | — | Grátis | **Usar** |
| Síntese própria (numpy + pedalboard) | github.com/spotify/pedalboard | Rewind, whooshes, sub-impactos, spray, assinatura sonora | 100% original, sincronizado ao quadro, sem custo de licença. | Exige mais trabalho de design. | — | Grátis | **Usar** |
| librosa | github.com/librosa/librosa | BPM, batidas, transientes, alinhamento | Padrão em Python. Testado aqui. | — | — | Grátis (ISC) | **Usar** |
| Essentia | essentia.upf.edu | Análise avançada | Muito completo. | AGPL. Redundante com librosa neste projeto. | — | Grátis | Não necessário |
| Demucs | github.com/adefossez/demucs | Separar stems | Melhor separador open source (MIT). | Precisa baixar o modelo, que está bloqueado. Na CPU leva alguns minutos. | — | Grátis | Só se a música vier sem stems |
| pedalboard (Spotify) | github.com/spotify/pedalboard | EQ, compressão, reverb, limiter | Qualidade de estúdio em Python. Testado aqui. | GPL-3 (ok para uso no projeto). | — | Grátis | **Usar** |
| pyloudnorm + FFmpeg loudnorm | github.com/csteinmetz1/pyloudnorm · ffmpeg.org | Medir e ajustar LUFS e true peak | Precisão EBU R128 / ITU-R BS.1770. | — | — | Grátis | **Usar** |
| noisereduce + FFmpeg afftdn/arnndn | github.com/timsainb/noisereduce | Limpar o grito e os sons reais | Simples e eficaz. | Com exagero, gera artefatos. | — | Grátis | **Usar** com moderação |
| Remotion `<Audio>` | remotion.dev/docs/audio | Pôr o áudio no vídeo | Já está no projeto. | Mixagem fina com ducking fica melhor fora do Remotion. | — | — | Usar com o master pronto |

### Fluxo de produção proposto
1. **Mapa de sincronização.** Extraio de `cenas.json` e do código cada entrada de texto, número, grafite, troca de ato e o grito, com timecode exato ao quadro.
2. **Grade musical.** Andamento-base de 122 BPM (1 compasso = 1,967 s). Desenho as 9 fases e os pontos de queda e de drop sobre essa grade. Se algum corte visual estiver a menos de alguns quadros de um tempo forte, apresento a sugestão de ajuste antes de mexer.
3. **Composição.** Gero o tema e as seções no ElevenLabs Music com o composition plan, com durações por seção casadas ao mapa, em 2 ou 3 variações por trecho de teste. Peço os stems quando disponíveis; se não vierem, separo com Demucs.
4. **Sound design.** Uso sons reais dos vídeos (bola, tênis, ginásio, risadas). Sintetizo rewind, whooshes, sub-impactos, spray e a assinatura do Echo. ElevenLabs SFX entra só onde faltar algo.
5. **Grito.** Limpeza leve, EQ e compressão. A trilha sai de baixo dele com ducking, e o grafite fica alinhado ao pico real do grito.
6. **Mixagem em Python, sincronizada por amostra.** Camadas: música (stems), percussão, ambiente, efeitos, vozes reais e assinatura. Automação de volume, EQ, compressão, reverb e ducking.
7. **Masters em 48 kHz / 24 bits.** Versão **redes**: −14 LUFS-I, −1 dBTP. Versão **evento** (telão e caixas no local): cerca de −18 LUFS-I, −1 dBTP, com mais dinâmica e grave preservado, para não cansar em volume alto de sala.
8. **Render e revisão.** O vídeo é gerado com o master pronto e o áudio final é colocado com FFmpeg. Depois analiso o vídeo inteiro (loudness por trecho, picos, sincronia) e corrijo antes de entregar.

---

### Etapa 2 · Três direções musicais

**A · Indie eletrônico emocional e esportivo** (118–122 BPM)
Guitarra limpa com delay, sintetizador quente em fita, bateria eletrônica leve e palmas, baixo arredondado, vocal chop sem palavras.
- Forte em saudade e pertencimento (origem, amizades, atletas).
- Fraco nos picos: a revelação de 2027 e o "2027 COMEÇA AGORA" pedem mais impacto do que o gênero entrega sem soar forçado.
- Risco: soar "vídeo de memórias" demais.

**B · Progressive house melódico e cinematográfico** (122 BPM) ← **recomendada**
Arpejo analógico como tema do Echo, pads largos, baixo pulsante em colcheias, kick 4/4 que entra e sai, risers e quedas controladas, percussão orgânica e sons de vôlei integrados ao groove.
- É o gênero que mais naturalmente evolui por 5 minutos: camadas que se somam, quebras, retornos do mesmo motivo e drops sem agressividade.
- O mesmo arpejo funciona em três momentos: íntimo na abertura, com batida nos números e aberto no clímax de 2027.
- Risco: virar "set de DJ" repetitivo. Resolvo com quebras reais (rewind, "nem sempre foi fácil", grito, troféu, "Vamos?").

**C · Cinematic breakbeat com identidade esportiva intensa** (124–126 BPM)
Breaks quebrados, sub-impactos, cordas sintéticas em staccato, braams curtos, muita percussão.
- Excelente para "nem sempre foi fácil", "Voltou. Treinou." e os jogos.
- Cansa em 5 minutos e compete com os textos.
- Risco: cara de trailer genérico e pouca saudade.

**Recomendação.** Uso **B** como espinha dorsal, com dois empréstimos:
- a textura e o calor de **A** na abertura, na origem e nas amizades;
- o break e a percussão grave de **C** só no bloco de tensão ("nem sempre foi fácil" até "Tentou de novo"), mais a explosão depois do grito.

Assim a trilha conta a história sozinha: lembrança, descoberta, groove, tensão, superação, orgulho e lançamento. E o tema reaparece no final com o arranjo completo.

**Tema do Echo.** Um motivo de 4 notas ascendente, em tom maior com 9ª, que imita o "eco": repete com delay em colcheia pontuada. Aparece:
- sozinho e filtrado na abertura;
- com baixo nos números;
- em pad no troféu;
- aberto e completo no clímax de 2027;
- condensado em 2–4 s na assinatura sonora final, sobre um impacto grave com reverb longo e decaimento em ondas.

### Decisões que dependem de você
1. **Direção musical:** B (recomendada), A ou C.
2. **Ferramenta paga:** autorizar a assinatura do ElevenLabs (Starter ou Creator, na sua conta) e cadastrar a chave pelo formulário seguro da sessão. Alternativas:
   - Suno feito manualmente por você, com os prompts que eu escrever;
   - só síntese própria, gratuita, com qualidade musical inferior.
3. **Rede:** liberar `api.elevenlabs.io` nesta sessão. Opcionalmente, liberar também `dl.fbaipublicfiles.com`, para separar stems com o Demucs.

---

### Etapa 3 · testes musicais (direção A, Google Lyria 4)
- **Ferramenta.** O cliente escolheu o Google Lyria 4, pela Gemini API: 48 kHz estéreo, até 5 min, cerca de US$ 0,10 por faixa. A chave fica salva como segredo do ambiente e não aparece no código.
- **Faixas.** 6 faixas geradas: abertura, números, grito, troféu, 2027 e encerramento. Os prompts estão em `remotion/scripts/audio/lyria-testes.py`. Todas partem do mesmo motivo de 4 notas (A, C#, E, B), a cerca de 120 BPM.
- **Abertura e rewind.**
  - Room tone e batidas de bola reais, tirados dos vídeos de treino.
  - Rangido de tênis sintetizado.
  - O tema do Lyria entra no zoom.
  - O rewind é a própria abertura invertida, com velocidade variável e um tique em cada foto.
  - Um impacto marca a data.
- **Números.** Impactos proporcionais: 72 leve, 144 médio, 8.640 forte, mais um whoosh antes dele.
- **Grito.** A trilha cai 18 dB sob o grito real, levemente comprimido. A explosão da faixa cai no início dos vídeos de jogos (S32 + 3,7 s).
- **Troféu.** Só a música, sem efeitos: a foto é a protagonista.
- **2027.** O drop da faixa (15,9 s) cai no "2027". Uma quebra de 0,4 s e um impacto marcam o uniforme novo (S39 + 2,1 s).
- **Encerramento.**
  - O golpe final da música fecha antes do "Vamos?".
  - Segue um silêncio.
  - A assinatura sonora entra no escudo (S46 + 3,9 s).
- **Assinatura sonora do Echo (3,6 s), 100% sintetizada.** Impacto grave coletivo, motivo de 4 notas com eco em colcheia pontuada, pad em A add9 com "ondas" de tremolo que desaceleram e somem, e reverb controlado.
- **Masters dos testes.** −14 LUFS-I e cerca de −1 dBTP, com FFmpeg loudnorm em 2 passagens (linear). A abertura fica intencionalmente mais baixa, em torno de −22 LUFS.
- **Nota técnica.** O Limiter do pedalboard aplica ganho de compensação. Por isso o loudness final é feito pelo FFmpeg.

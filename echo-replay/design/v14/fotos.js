// V14 — registro central das fotografias.
// Cada foto tem um ID fixo (01–48; V14.2 acrescentou 40–48). A 22 foi desativada na V14.2 (atleta removida do vídeo). O arquivo é procurado em materiais/fotos/v14/ pelo número,
// em qualquer extensão suportada: 01.jpg, 01.jpeg, 01.png, 01.webp.
// Sem arquivo → placeholder numerado no mesmo espaço. Nunca há substituição por outra foto.
// Ajustes individuais de enquadramento (ponto focal, escala, deslocamento) ficam em `ajustes`,
// sem mexer no layout nem na timeline das cenas.
const fs = require('fs');
const path = require('path');

const PASTA = path.join(__dirname, '../../materiais/fotos/v14'); // fora do git (.gitignore cobre materiais/fotos/*)
const EXT = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG', 'WEBP'];

// orig = proporção do ARQUIVO pedido; rostos = orientação de enquadramento; recorte = precisa de recorte de fundo
const RET = { orig: '4:5 vertical', rostos: 'Retrato individual da cintura para cima. Olhos a cerca de 1/3 da altura, rosto centralizado, cabeça inteira com folga acima.', recorte: false, res: 'mínimo 1600 × 2000 px' };
const FOTOS = {
  '01': { nome: 'Primeiro ensaio oficial do Echo', grupo: 'Origem', orig: '16:9 horizontal', rostos: 'Grupo inteiro no terço central; folga acima das cabeças e nas laterais (a foto é reenquadrada com zoom lento e casa com a 39 no fim).', recorte: false, res: 'mínimo 3840 × 2160 px' },
  '02': { nome: 'Primeiro treino', grupo: 'Origem', orig: '3:2 horizontal', rostos: 'Ação ou grupo em quadra; rostos fora das bordas.', recorte: false, res: 'mínimo 2400 × 1600 px' },
  '03': { nome: 'Coletiva dos primeiros meses (1º amistoso, dez 2025)', grupo: 'Origem', orig: '9:16 vertical', rostos: 'Grupo no centro, piso da quadra visível na parte de baixo (recebe as linhas da quadra desenhadas).', recorte: false, res: 'mínimo 3840 × 2160 px' },
  '04': { nome: 'Gabi', grupo: 'Destaques de frequência', ...RET, recorte: true, rostos: 'Retrato da cintura para cima, de frente, fundo liso ou contrastante (a silhueta é recortada). Cabeça a ~12% do topo.', res: 'mínimo 2000 × 2500 px' },
  '05': { nome: 'Carol (CAROL.jpg, de costas)', grupo: 'Destaques de frequência', ...RET, recorte: true, rostos: 'Retrato da cintura para cima, de frente, fundo liso ou contrastante (a silhueta é recortada). Cabeça a ~12% do topo.', res: 'mínimo 2000 × 2500 px' },
  '06': { nome: 'Jessica', grupo: 'Seletiva', ...RET }, '07': { nome: 'Brabo', grupo: 'Seletiva', ...RET },
  '08': { nome: 'Jasminy', grupo: 'Seletiva', ...RET }, '09': { nome: 'Gleice', grupo: 'Seletiva', ...RET },
  '10': { nome: 'Juliana', grupo: 'Seletiva', ...RET }, '11': { nome: 'Ana Alice', grupo: 'Seletiva', ...RET },
  '12': { nome: 'Karen', grupo: 'Seletiva', ...RET }, '13': { nome: 'Laura', grupo: 'Seletiva', ...RET },
  '14': { nome: 'Amanda', grupo: 'Chegaram durante o ano', ...RET }, '15': { nome: 'Ana Julia', grupo: 'Chegaram durante o ano', ...RET },
  '16': { nome: 'Yasmin', grupo: 'Chegaram durante o ano', ...RET }, '17': { nome: 'Vitória', grupo: 'Chegaram durante o ano', ...RET },
  '18': { nome: 'Polly', grupo: 'Chegaram durante o ano', ...RET }, '19': { nome: 'Luana', grupo: 'Chegaram durante o ano', ...RET },
  '20': { nome: 'Rayssa', grupo: 'Chegaram durante o ano', ...RET }, '21': { nome: 'Viviane', grupo: 'Chegaram durante o ano', ...RET },
  // '22': desativada na V14.2 (removida do vídeo a pedido do cliente). O número não é reaproveitado.
  '23': { nome: 'Eduarda', grupo: 'Comissão técnica', orig: '16:9 horizontal', rostos: 'Eduarda trabalhando com as atletas, de preferência no terço esquerdo, olhando para dentro da foto; o lado direito recebe texto.', recorte: false, res: 'mínimo 3840 × 2160 px' },
  '24': { nome: 'Bolas novas', grupo: 'Estrutura', orig: '4:5 vertical', rostos: 'As 6 bolas inteiras, sem cortar nenhuma.', recorte: false, res: 'mínimo 1600 × 2000 px' },
  '25': { nome: 'Rede personalizada', grupo: 'Estrutura', orig: '16:9 horizontal', rostos: 'A faixa da rede com a personalização legível no centro.', recorte: false, res: 'mínimo 2560 × 1440 px' },
  '26': { nome: 'Captura de tela do site oficial', grupo: 'Estrutura', orig: '16:9 (captura de desktop 1920 × 1080)', rostos: 'Tela inteira do navegador SEM barra de endereço nem abas; página inicial no topo.', recorte: false, res: 'exatamente 1920 × 1080 ou 3840 × 2160 px' },
  '27': { nome: 'Captura de tela do assistente virtual', grupo: 'Estrutura', orig: '16:9 (captura de desktop 1920 × 1080)', rostos: 'Uma tela que mostre o assistente em uso, SEM dados pessoais de atletas (telefones, e-mails, nascimento).', recorte: false, res: 'exatamente 1920 × 1080 ou 3840 × 2160 px' },
  '28': { nome: 'Comemoração do Dia das Mães', grupo: 'Memórias', orig: '16:9 horizontal', rostos: 'Grupo com rostos visíveis; folga de 10% nas bordas (moldura de álbum).', recorte: false, res: 'mínimo 2400 × 1600 px' },
  '29': { nome: 'Comemoração do Dia da Mulher', grupo: 'Memórias', orig: '3:2 horizontal', rostos: 'Grupo com rostos visíveis; também aparece em fragmento na abertura (faixa central da foto).', recorte: false, res: 'mínimo 3000 × 2000 px' },
  '30': { nome: 'Aniversariantes', grupo: 'Memórias', orig: '4:5 vertical', rostos: 'Aniversariante(s) e bolo no centro; também aparece em fragmento na abertura.', recorte: false, res: 'mínimo 1600 × 2000 px' },
  '31': { nome: 'Momento engraçado ou espontâneo', grupo: 'Memórias', orig: '4:5 vertical', rostos: 'Expressões visíveis; vale foto de celular se estiver nítida.', recorte: false, res: 'mínimo 1440 × 1800 px' },
  '32': { nome: 'Resenhas', grupo: 'Memórias', orig: '3:2 horizontal', rostos: 'Duas ou mais atletas juntas, rostos visíveis.', recorte: false, res: 'mínimo 2400 × 1600 px' },
  '33': { nome: 'Um dos primeiros amistosos do ano (jan 2026)', grupo: 'Competição', orig: '4:3 horizontal', rostos: 'Ação de jogo; atletas no terço central (é usada em tela cheia e em tela dividida).', recorte: false, res: 'mínimo 3840 × 2160 px' },
  '34': { nome: 'Amistoso recente (Volart)', grupo: 'Competição', orig: '3:2 horizontal', rostos: 'Mesmo tipo de plano da 33, se possível (comparação início × fim do ano).', recorte: false, res: 'mínimo 3840 × 2160 px' },
  '35': { nome: 'Comemoração ou vitória', grupo: 'Competição', orig: '16:9 horizontal', rostos: 'Explosão de comemoração, rostos no terço superior/central.', recorte: false, res: 'mínimo 3840 × 2160 px' },
  '36': { nome: 'Troféu (foto horizontal nova)', grupo: 'Competição', orig: '16:9 horizontal', rostos: 'Troféu inteiro, centralizado, fundo escuro e liso se possível (a peça é recortada e iluminada).', recorte: true, res: 'mínimo 2400 × 3000 px' },
  '37': { nome: 'Atletas com o troféu (Foto mais atuall.jpeg, versão nova)', grupo: 'Competição', orig: '16:9 horizontal', rostos: 'Grupo com o troféu no centro; folga acima das cabeças (zoom lento de aproximação).', recorte: false, res: 'mínimo 3840 × 2160 px' },
  '38': { nome: 'Uniforme 2027 (foto horizontal nova)', grupo: 'Próxima temporada', orig: '16:9 horizontal', rostos: 'Uma foto nítida que mostre tecido, escudo e gola: a cena usa três recortes ampliados da mesma imagem.', recorte: false, res: 'mínimo 4000 × 5000 px' },
  '39': { nome: 'Coletiva mais recente (Foto mais atuall.jpeg, versão nova)', grupo: 'Encerramento', orig: '16:9 horizontal', rostos: 'Idealmente no mesmo local/ângulo da 01, grupo no terço central (corte casado 01 → 39).', recorte: false, res: 'mínimo 3840 × 2160 px' },
  '40': { nome: 'Quadra vazia', grupo: 'Abertura', orig: '16:9 horizontal', rostos: 'Quadra vazia, centro da quadra no centro do quadro (recebe um zoom lento contínuo até o meio). Sem pessoas.', recorte: false, res: 'mínimo 3840 × 2160 px' },
  '41': { nome: 'Bastidor do ensaio · detalhe da camisa', grupo: 'Origem', orig: '2:3 vertical', rostos: 'Bastidores do ensaio de 29.11.2025; rostos fora das bordas.', recorte: false, res: 'mínimo 2400 × 1350 px' },
  '42': { nome: 'Bastidor do ensaio · coração', grupo: 'Origem', orig: '3:2 horizontal', rostos: 'Bastidores do ensaio de 29.11.2025; rostos fora das bordas.', recorte: false, res: 'mínimo 2400 × 1350 px' },
  '43': { nome: 'Ensaio oficial · formação', grupo: 'Origem', orig: '3:2 horizontal', rostos: 'Bastidores do ensaio de 29.11.2025; rostos fora das bordas.', recorte: false, res: 'mínimo 2400 × 1350 px' },
  '44': { nome: 'Comemoração de Páscoa', grupo: 'Memórias', orig: '16:9 horizontal', rostos: 'Grupo com rostos visíveis.', recorte: false, res: 'mínimo 2400 × 1350 px' },
  '45': { nome: 'Manu', grupo: 'Manu', orig: '16:9 horizontal', rostos: 'Manu em quadra; rosto no terço esquerdo ou central (o lado direito recebe texto).', recorte: false, res: 'mínimo 3840 × 2160 px' },
  '46': { nome: 'Patrocinador 01', grupo: 'Patrocinadores', orig: '4:5 vertical', rostos: 'Material oficial do patrocinador (foto ou peça).', recorte: false, res: 'mínimo 1600 × 2000 px' },
  '47': { nome: 'Patrocinador 02', grupo: 'Patrocinadores', orig: '4:5 vertical', rostos: 'Material oficial do patrocinador (foto ou peça).', recorte: false, res: 'mínimo 1600 × 2000 px' },
  '48': { nome: 'Patrocinador 03', grupo: 'Patrocinadores', orig: '4:5 vertical', rostos: 'Material oficial do patrocinador (foto ou peça).', recorte: false, res: 'mínimo 1600 × 2000 px' },
  // V14.3 · rebobinagem: amistosos de 2026 (datas dos arquivos do WhatsApp; na tela só mês/ano, aprovado pelo cliente)
  '49': { nome: 'Amistoso · dez 2026', grupo: 'Rebobinagem', data: 'DEZ 2026', orig: '9:16 vertical', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1080 × 1920 px' },
  '50': { nome: 'Amistoso · nov 2026', grupo: 'Rebobinagem', data: 'NOV 2026', orig: '16:9 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1920 × 1080 px' },
  '51': { nome: 'Amistoso · set 2026', grupo: 'Rebobinagem', data: 'SET 2026', orig: '3:4 vertical', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1080 × 1440 px' },
  '52': { nome: 'Amistoso · ago 2026', grupo: 'Rebobinagem', data: 'AGO 2026', orig: '4:3 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1440 × 1080 px' },
  '53': { nome: 'Amistoso · jun 2026', grupo: 'Rebobinagem', data: 'JUN 2026', orig: '9:16 vertical', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1080 × 1920 px' },
  '54': { nome: 'Amistoso · mai 2026', grupo: 'Rebobinagem', data: 'MAI 2026', orig: '3:2 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1920 × 1280 px' },
  '55': { nome: 'Amistoso · mai 2026 (2)', grupo: 'Rebobinagem', data: 'MAI 2026', orig: '9:16 vertical', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1080 × 1920 px' },
  '56': { nome: 'Amistoso · abr 2026', grupo: 'Rebobinagem', data: 'ABR 2026', orig: '3:4 vertical', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1080 × 1440 px' },
  '57': { nome: 'Amistoso · abr 2026 (2)', grupo: 'Rebobinagem', data: 'ABR 2026', orig: '9:16 vertical', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1080 × 1920 px' },
  '58': { nome: 'Amistoso · abr 2026 (3)', grupo: 'Rebobinagem', data: 'ABR 2026', orig: '3:2 horizontal', rostos: 'Coletiva posada (crédito do fotógrafo recortado, aprovado).', recorte: false, res: 'mínimo 1920 × 1280 px' },
  '59': { nome: 'Amistoso · mar 2026', grupo: 'Rebobinagem', data: 'MAR 2026', orig: '3:4 vertical', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1080 × 1440 px' },
  '60': { nome: 'Amistoso · mar 2026 (2)', grupo: 'Rebobinagem', data: 'MAR 2026', orig: '3:2 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1920 × 1280 px' },
  '61': { nome: 'Amistoso · jan 2026', grupo: 'Rebobinagem', data: 'JAN 2026', orig: '4:3 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1440 × 1080 px' },
  // V14.3 · retratos do primeiro ensaio (29.11.2025), sem nomes na tela
  '63': { nome: 'Ensaio · retrato 1', grupo: 'Origem', orig: '2:3 vertical', rostos: 'Retrato de estúdio.', recorte: false, res: 'mínimo 1080 × 1620 px' },
  '64': { nome: 'Ensaio · retrato 2', grupo: 'Origem', orig: '2:3 vertical', rostos: 'Retrato de estúdio.', recorte: false, res: 'mínimo 1080 × 1620 px' },
  '65': { nome: 'Ensaio · retrato 3', grupo: 'Origem', orig: '2:3 vertical', rostos: 'Retrato de estúdio.', recorte: false, res: 'mínimo 1080 × 1620 px' },
  '66': { nome: 'Ensaio · retrato 4', grupo: 'Origem', orig: '2:3 vertical', rostos: 'Retrato de estúdio.', recorte: false, res: 'mínimo 1080 × 1620 px' },
  '67': { nome: 'Ensaio · retrato 5', grupo: 'Origem', orig: '2:3 vertical', rostos: 'Retrato de estúdio.', recorte: false, res: 'mínimo 1080 × 1620 px' },
  '68': { nome: 'Ensaio · retrato 6', grupo: 'Origem', orig: '2:3 vertical', rostos: 'Retrato de estúdio.', recorte: false, res: 'mínimo 1080 × 1620 px' },
  '69': { nome: 'Ensaio · retrato 7', grupo: 'Origem', orig: '3:2 horizontal', rostos: 'Retrato de estúdio.', recorte: false, res: 'mínimo 1620 × 1080 px' },
  '70': { nome: 'Treino · ginásio (rebobinagem)', grupo: 'Rebobinagem', orig: '16:9 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1280 px de largura' },
  '71': { nome: 'Coletiva com faixas (rebobinagem)', grupo: 'Rebobinagem', orig: '3:2 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1280 px de largura' },
  '72': { nome: 'Comemoração em quadra (rebobinagem)', grupo: 'Rebobinagem', orig: '3:2 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1280 px de largura' },
  '73': { nome: 'Atleta com a bandeira do Echo (rebobinagem)', grupo: 'Rebobinagem', orig: '3:2 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1280 px de largura' },
  '74': { nome: 'Coletiva com cartazes MVP (rebobinagem)', grupo: 'Rebobinagem', orig: '3:2 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1280 px de largura' },
  '75': { nome: 'Coletiva com a bandeira do Echo (rebobinagem)', grupo: 'Rebobinagem', orig: '3:2 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1280 px de largura' },
  '76': { nome: 'Coletiva em quadra azul (rebobinagem)', grupo: 'Rebobinagem', orig: '4:3 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1280 px de largura' },
  '77': { nome: 'Coletiva com a bandeira (rebobinagem)', grupo: 'Rebobinagem', orig: '4:3 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1280 px de largura' },
  '78': { nome: 'Coletiva em ginásio de madeira (rebobinagem)', grupo: 'Rebobinagem', orig: '16:9 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1280 px de largura' },
  '79': { nome: 'Treino noturno com a bandeira (rebobinagem)', grupo: 'Rebobinagem', orig: '16:9 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1280 px de largura' },
  '80': { nome: 'Treino noturno com a bandeira 2 (rebobinagem)', grupo: 'Rebobinagem', orig: '16:9 horizontal', rostos: 'Coletiva posada.', recorte: false, res: 'mínimo 1280 px de largura' },
  '81': { nome: 'Último amistoso (Ultimo amistoso.jpg)', grupo: 'Competição', orig: '9:16 vertical', rostos: 'Coletiva posada no centro do quadro.', recorte: false, res: 'mínimo 720 × 1280 px' },
  '82': { nome: 'Ensaio · coletiva 1', grupo: 'Origem', orig: '3:2 horizontal', rostos: 'Coletiva de estúdio.', recorte: false, res: 'mínimo 1620 × 1080 px' },
  '83': { nome: 'Ensaio · coletiva 2', grupo: 'Origem', orig: '3:2 horizontal', rostos: 'Coletiva de estúdio.', recorte: false, res: 'mínimo 1620 × 1080 px' },
  '84': { nome: 'Ensaio · coletiva 3', grupo: 'Origem', orig: '3:2 horizontal', rostos: 'Coletiva de estúdio.', recorte: false, res: 'mínimo 1620 × 1080 px' },
  '85': { nome: 'Ensaio · coletiva 4', grupo: 'Origem', orig: '3:2 horizontal', rostos: 'Coletiva de estúdio.', recorte: false, res: 'mínimo 1620 × 1080 px' },
  '86': { nome: 'Grito de guerra (vídeo antigo) · roda', grupo: 'Competição', orig: '9:16 vertical (quadro de vídeo)', rostos: 'Atletas em roda; usar como painel vertical.', recorte: false, res: '1080 × 1920 px' },
  '87': { nome: 'Grito de guerra (vídeo antigo) · concentração', grupo: 'Competição', orig: '9:16 vertical (quadro de vídeo)', rostos: 'Atletas em roda; usar como painel vertical.', recorte: false, res: '1080 × 1920 px' },
  '88': { nome: 'Grito de guerra (vídeo antigo) · grito', grupo: 'Competição', orig: '9:16 vertical (quadro de vídeo)', rostos: 'Atletas em roda; usar como painel vertical.', recorte: false, res: '1080 × 1920 px' },
  '89': { nome: 'Grito de guerra (vídeo antigo) · braços para cima', grupo: 'Competição', orig: '9:16 vertical (quadro de vídeo)', rostos: 'Atletas em roda; usar como painel vertical.', recorte: false, res: '1080 × 1920 px' },
};

// ajustes por foto, aplicados só quando o arquivo existir: { foco: [x%, y%], escala: 1, dx: 0, dy: 0 }
const ajustes = {};

function arquivo(id) {
  for (const e of EXT) { const p = path.join(PASTA, `${id}.${e}`); if (fs.existsSync(p)) return p; }
  return null;
}

module.exports = { FOTOS, PASTA, arquivo, ajustes };

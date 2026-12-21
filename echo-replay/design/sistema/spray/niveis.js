// Parâmetros centrais do grafite em spray (v13). Mudar aqui corrige o acabamento em todas as cenas.
// Valores relativos à altura da caixa-alta (caixa) do lettering, salvo indicação.
// Funciona em Node (require) e no navegador (window.SPRAY_NIVEIS).
(function (raiz) {
  const NIVEIS = {
    // Informações secundárias, frases narrativas, pequenas intervenções. ~50% das telas com grafite.
    clean: {
      espessura: .175,    // largura do traço / caixa
      pressaoVar: .06,    // variação de pressão ao longo do traço (0–1)
      borda: .34,         // fração do raio em transição pulverizada (borda macia, com falhas)
      over: 1.4,          // gotículas de overspray por amostra do traço
      dispersao: .55,     // alcance do overspray (em raios além do núcleo)
      respingos: 0,       // gotas isoladas por palavra
      escorridos: 0,      // escorridos por palavra
      gesto: .6,          // intensidade das variações de desenho (rotação/escala/linha de base por letra)
      inclinacao: 9,      // graus
      esqueleto: 'EMSTech',
    },
    // Palavras de impacto, perguntas, conquistas, destaques emocionais. ~35%.
    expressive: {
      espessura: .2, pressaoVar: .14, borda: .36, over: 3.2, dispersao: .9,
      respingos: 4, escorridos: 1, gesto: 1, inclinacao: 11, esqueleto: 'EMSTech',
    },
    // Grandes revelações, clímax, identidade da Confra, encerramento. ~15%.
    hero: {
      espessura: .22, pressaoVar: .2, borda: .38, over: 5, dispersao: 1.25,
      respingos: 7, escorridos: 2, gesto: 1.25, inclinacao: 12, esqueleto: 'EMSTech',
    },
  };
  // Cores permitidas (mesma paleta do sistema). Contraste se resolve por composição, nunca por contorno ou sombra.
  const CORES = { preto: '#0A0A0B', amarelo: '#FFD500', branco: '#F4F4F2' };
  // Duração da escrita (s), por tamanho do texto: curto 0,3–0,6 · palavra 0,5–0,9 · frase 0,8–1,2
  const duracao = (texto) => { const n = texto.replace(/\s/g, '').length; return n <= 3 ? .7 : n <= 6 ? 1.1 : n <= 11 ? 1.5 : 1.9; }; // v13.1: escrita mais lenta, a pedido do cliente
  const api = { NIVEIS, CORES, duracao, ESCALA_ASSET: 2 }; // assets rasterizados a 2× a exibição
  if (typeof module !== 'undefined') module.exports = api; else raiz.SPRAY_NIVEIS = api;
})(this);

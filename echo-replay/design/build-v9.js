// Styleframes v9 — scrapbook editorial esportivo. Textos literais do roteiro (beats 14, 30, 34), em caixa alta.
// Fotos em cores naturais (amostras do Drive como marcação). Nenhuma imagem dentro de fontes.
const fs = require('fs'), path = require('path');
const M = require('./sistema/materia.js'); const { C } = M;
const OUT = path.join(__dirname, 'frames-v9'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
const F = (n) => `../../materiais/fotos/${n}.jpg`;
const FN = '../../materiais/fontes/';
// 60% estrutural: Anybody (números), Anton (palavras), Big Shoulders (linhas de apoio)
// 30% experimental: intervenções por caractere L() nas palavras protagonistas
// 10% gestual: Permanent Marker (o "E")
const T = {
  num: (wg = 900, wd = 112) => `font-family:Anybody;font-variation-settings:'wght' ${wg},'wdth' ${wd}`,
  ant: 'font-family:Anton',
  big: (wg) => `font-family:BigShoulders;font-weight:${wg}`,
  mao: 'font-family:Marker',
};
const L = (txt, mods = {}) => [...txt].map((ch, i) => { const m = mods[i]; if (!m) return ch; const sy = m.s || 1;
  return `<span style="display:inline-block;transform:translateY(${m.dy || 0}px) rotate(${m.r || 0}deg) scale(${(m.sx || 1) * sy},${sy});transform-origin:50% 88%">${ch}</span>`; }).join('');
const txt = (estilo, conteudo, cor = C.preto) => `<span style="${estilo};color:${cor};display:inline-block;filter:url(#organico)">${conteudo}</span>`;
const base = (body, bg, tom = 'escuro') => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face{font-family:Geist;src:url(${FN}Geist-Variable.woff2);font-weight:300 700}
@font-face{font-family:Anybody;src:url(${FN}Anybody-Variable.woff2);font-weight:100 900;font-stretch:50% 150%}
@font-face{font-family:BigShoulders;src:url(${FN}BigShouldersDisplay-Variable.woff2);font-weight:100 900}
@font-face{font-family:Anton;src:url(${FN}Anton-Regular.woff2)}
@font-face{font-family:Marker;src:url(${FN}PermanentMarker-Regular.woff2)}
*{box-sizing:border-box;margin:0}
body{width:1920px;height:1080px;overflow:hidden;position:relative;background:${M.texturaPapel(99, tom)},${M.densidade(42, tom)},${bg}}
.a{position:absolute}.n{line-height:.8;white-space:nowrap}svg.a{overflow:visible}
</style></head><body>${M.filtros}${body}${M.papelGeral()}</body></html>`;
const svg = (inner) => `<svg class="a" style="left:0;top:0" width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`;
const estrela = (o) => M.estouro({ n: 5, r: o.R * .46, fill: o.cor, ...o });
const fr = {};

// ===== 01 — QUANTOS TREINOS A GENTE FEZ? · média =====
fr['01-pergunta'] = base(`
  ${M.etiqueta({ x: 548, y: 296, papel: C.amarelo, rot: -2.5, seed: 3, px: 26, py: 12, estW: 520, estH: 140,
    html: txt(T.ant + ';font-size:112px;letter-spacing:.01em', 'QUANTOS') })}
  <div class="a n" style="left:530px;top:452px;${T.ant};font-size:236px;line-height:1;letter-spacing:.01em;color:${C.off};filter:url(#organico)">${L('TREINOS', { 0: { s: 1.06, dy: -4 }, 3: { sx: 1.08 }, 6: { s: 1.04, r: 1.5 } })}</div>
  ${M.etiqueta({ x: 830, y: 732, papel: C.off, rot: 2, seed: 8, px: 22, py: 10, borda: 'reta', fita: true,
    html: txt(T.big(900) + ';font-size:70px;letter-spacing:.03em', 'A GENTE FEZ') })}
  <div class="a n" style="left:1380px;top:310px;${T.ant};font-size:420px;line-height:1;color:${C.amarelo};transform:rotate(4deg);filter:url(#organico)">?</div>
  ${svg(M.ondasMao({ cx: 1432, cy: 650, r0: 66, passo: 34, n: 3, seed: 4, cor: C.amarelo, sw: 3, amp: 3 }) +
    M.faiscas({ cx: 1500, cy: 390, r0: 130, r1: 180, a0: -1.25, a1: -.35, n: 3, seed: 3, cor: C.off, sw: 10 }) +
    M.seta({ x1: 1230, y1: 800, x2: 1380, y2: 700, curva: 50, cor: C.off, sw: 6 }))}
`, C.preto);

// ===== 02 — 72 TREINOS. · média =====
const t72 = M.tally({ x: 24, y: 12, h: 28, n: 72, gap: 9, grupoGap: 20, seed: 12, cor: C.preto, sw: 4 });
fr['02-72'] = base(`
  ${M.etiqueta({ x: 150, y: 120, papel: C.amarelo, rot: -1, seed: 15, px: 0, py: 0, borda: 'rasgada', estW: t72.largura + 40, estH: 52,
    html: `<svg width="${Math.ceil(t72.largura + 40)}" height="52" style="display:block">${t72.svg}</svg>` })}
  ${M.polaroid({ x: 1000, y: 210, w: 560, h: 360, foto: F('treino-2026-01-31'), pos: '50% 45%', rot: 4, seed: 21, fita: { x: 230, w: 130, rot: -4 } })}
  ${M.polaroid({ x: 1460, y: 590, w: 270, h: 340, foto: F('treino-2025-12-23'), pos: '50% 40%', rot: -5, seed: 22 })}
  <div class="a n" style="left:140px;top:250px;${T.num(900, 112)};font-size:620px;letter-spacing:-.04em;color:${C.amarelo};filter:url(#organico)">72</div>
  ${M.etiqueta({ x: 640, y: 800, papel: C.off, rot: -2, seed: 23, px: 24, py: 10,
    html: txt(T.ant + ';font-size:96px;letter-spacing:.01em', 'TREINOS.') })}
  ${svg(estrela({ cx: 1640, cy: 200, R: 46, seed: 5, cor: C.amarelo, sw: 6 }) + M.brilho({ cx: 1712, cy: 260, s: 18, seed: 2, cor: C.amarelo, sw: 5 }) +
    M.seta({ x1: 1060, y1: 880, x2: 1420, y2: 760, curva: 40, cor: C.off, sw: 6 }))}
`, C.preto);

// ===== 03 — 10 VITÓRIAS, · alta (equilibrada) =====
fr['03-10'] = base(`
  ${M.polaroid({ x: 1140, y: 150, w: 560, h: 372, foto: F('comemoracao'), pos: '55% 42%', rot: -4, seed: 31, fita: { x: 250, w: 120, rot: 3 } })}
  ${M.polaroid({ x: 1310, y: 560, w: 420, h: 280, foto: F('equipe-central-volei'), pos: '50% 35%', rot: 5, seed: 32 })}
  <div class="a n" style="left:130px;top:210px;${T.num(900, 112)};font-size:640px;letter-spacing:-.05em;color:${C.preto};filter:url(#organico)">10</div>
  ${M.etiqueta({ x: 300, y: 770, papel: C.preto, rot: -2, seed: 33, px: 28, py: 14, estW: 560, estH: 150,
    html: txt(T.ant + ';font-size:118px;letter-spacing:.01em', L('VITÓRIAS,', { 0: { s: 1.05, dy: 2 } }), C.amarelo) })}
  ${svg(estrela({ cx: 1110, cy: 150, R: 52, seed: 6, cor: C.preto, sw: 6 }) + estrela({ cx: 1046, cy: 222, R: 22, seed: 7, cor: C.preto, sw: 5 }) +
    M.raio({ x: 870, y: 730, s: .95, rot: 16, seed: 3, sw: 9 }) +
    M.faiscas({ cx: 230, cy: 270, r0: 90, r1: 150, a0: -2.6, a1: -1.6, n: 4, seed: 4, sw: 12 }))}
`, C.amarelo, 'claro');

// ===== 04 — 5 EMPATES · média, equilíbrio =====
const cinco = (cor, clip) => `<div class="a" style="inset:0;clip-path:${clip}"><div class="a n" style="left:660px;top:296px;width:600px;text-align:center;${T.num(900, 100)};font-size:600px;color:${cor};filter:url(#organico)">5</div></div>`;
fr['04-5'] = base(`
  <div class="a" style="left:560px;top:230px;width:400px;height:560px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.22))">${M.papel({ x: 0, y: 0, w: 400, h: 560, cor: C.off, seed: 41, lados: 'te', amp: 6, tom: 'claro' })}</div>
  <div class="a" style="left:952px;top:250px;width:408px;height:560px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.22))">${M.papel({ x: 0, y: 0, w: 408, h: 560, cor: C.preto, seed: 42, lados: 'eb', amp: 7 })}</div>
  ${cinco(C.preto, 'polygon(0 0, 958px 0, 958px 1080px, 0 1080px)')}${cinco(C.off, 'polygon(958px 0, 1920px 0, 1920px 1080px, 958px 1080px)')}
  ${svg([[1080, 770, 13], [1118, 772, 11], [1156, 769, 14], [1195, 772, 12], [1233, 770, 13]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.amarelo}" filter="url(#gasto)"/>`).join('') +
    M.sublinhado({ x: 1440, y: 500, w: 130, seed: 3, cor: C.preto, sw: 12 }) + M.sublinhado({ x: 1440, y: 536, w: 130, seed: 7, cor: C.preto, sw: 12 }))}
  ${M.etiqueta({ x: 830, y: 850, papel: C.amarelo, rot: 1.5, seed: 43, px: 22, py: 10,
    html: txt(T.ant + ';font-size:72px;letter-spacing:.03em', 'EMPATES') })}
`, C.papel, 'claro');

// ===== 05 — E 9 DERROTAS. · baixa =====
fr['05-9'] = base(`
  ${svg(M.ondasMao({ cx: 930, cy: 520, r0: 300, passo: 70, n: 2, seed: 8, cor: '#2E2E33', sw: 2.5, amp: 5 }))}
  <div class="a n" style="left:640px;top:386px;${T.mao};font-size:120px;line-height:1;color:${C.amarelo};transform:rotate(-7deg)">E</div>
  <div class="a n" style="left:790px;top:270px;${T.num(860, 96)};font-size:540px;letter-spacing:-.04em;color:${C.off};filter:url(#organico)">9</div>
  ${M.etiqueta({ x: 1110, y: 640, papel: C.grafite, rot: -1.5, seed: 51, px: 20, py: 10, borda: 'reta', sombra: false,
    html: txt(T.big(600) + ';font-size:84px;letter-spacing:.04em', 'DERROTAS.', C.off) })}
`, C.preto);

// ===== 06 — TREINOS REGISTRADOS: 47. · média/alta =====
// Um instante do mosaico progressivo: 7 registros visíveis (amostras distintas), que entram, se sobrepõem e dão lugar a outros.
fr['06-47'] = base(`
  ${M.polaroid({ x: 120, y: 110, w: 400, h: 266, foto: F('amistoso-grupo-grande'), rot: -5, seed: 61 })}
  ${M.polaroid({ x: 540, y: 78, w: 230, h: 300, foto: F('amistoso-2025-12-03'), pos: '50% 40%', rot: 4, seed: 62, fita: { x: 70, w: 110, rot: 5 } })}
  ${M.polaroid({ x: 790, y: 190, w: 380, h: 253, foto: F('equipe-central-volei'), pos: '50% 35%', rot: -3, seed: 63 })}
  ${M.polaroid({ x: 140, y: 470, w: 240, h: 320, foto: F('levantamento'), pos: '50% 30%', rot: 3, seed: 64 })}
  ${M.polaroid({ x: 430, y: 440, w: 400, h: 225, foto: F('treino-2026-01-31'), rot: -2, seed: 65 })}
  ${M.polaroid({ x: 880, y: 520, w: 230, h: 330, foto: F('amistoso-2026-12-03'), pos: '50% 50%', rot: 5, seed: 66, fita: { x: 60, w: 110, rot: -6 } })}
  ${M.polaroid({ x: 450, y: 740, w: 360, h: 220, foto: F('treino-2025-12-23'), pos: '50% 45%', rot: 2.5, seed: 67 })}
  ${M.etiqueta({ x: 1290, y: 300, papel: C.off, rot: -2, seed: 68, px: 22, py: 12,
    html: txt(T.ant + ';font-size:62px;letter-spacing:.02em', 'TREINOS') + '<span style="display:inline-block;width:16px"></span>' + txt(T.big(800) + ';font-size:62px;letter-spacing:.03em', 'REGISTRADOS:') })}
  <div class="a n" style="left:1290px;top:450px;${T.num(900, 112)};font-size:340px;letter-spacing:-.04em;color:${C.amarelo};filter:url(#organico)">47.</div>
  ${svg(M.circuloMao({ cx: 655, cy: 245, rx: 160, ry: 190, seed: 3, cor: C.amarelo, sw: 6 }) +
    M.seta({ x1: 1130, y1: 900, x2: 1330, y2: 800, curva: 50, cor: C.off, sw: 6 }) + estrela({ cx: 1760, cy: 830, R: 34, seed: 9, cor: C.amarelo, sw: 5 }))}
`, C.preto);

for (const [k, v] of Object.entries(fr)) fs.writeFileSync(path.join(OUT, k + '.html'), v);
console.log(Object.keys(fr).join(' '));

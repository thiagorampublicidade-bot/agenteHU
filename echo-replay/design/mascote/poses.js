// Poses do mascote Echo (gato preto) — PROPOSTAS para aprovação do cliente.
// Traço: silhueta preta chapada, olhos âmbar do arquivo oficial (#D4985B),
// detalhes internos em grafite (#292929), sem contorno e sem gradiente.
// Cada pose é um SVG 400×400 com o "chão" em y≈380.

const K = '#0A0A0B';      // corpo
const D = '#292929';      // detalhe interno (como no arquivo oficial)
const EYE = '#D4985B';    // olho âmbar oficial
const Y = 'var(--amarelo, #FFD500)';
const W = '#F4F4F2';      // acessórios (off-white) para contrastar sobre o amarelo

// ---------- peças ----------
const head = (eyes = 'sly') => `
  <path fill="${K}" d="M-70,10 C-74,-26 -66,-50 -56,-62 L-66,-122 C-66,-128 -61,-130 -57,-127
    L-14,-84 C-5,-86 5,-86 14,-84 L57,-127 C61,-130 66,-128 66,-122 L56,-62
    C66,-50 74,-26 70,10 C66,52 34,76 0,76 C-34,76 -66,52 -70,10 Z"/>
  <path fill="${D}" d="M-58,-114 L-52,-74 L-30,-88 Z M58,-114 L52,-74 L30,-88 Z"/>
  ${eyePair(eyes)}
  <path fill="${D}" d="M-7,26 L7,26 L0,34 Z"/>`;

function eyePair(kind) {
  if (kind === 'wide') return `
    <circle cx="-28" cy="-4" r="15" fill="${EYE}"/><circle cx="28" cy="-4" r="15" fill="${EYE}"/>
    <circle cx="-28" cy="-4" r="5" fill="${K}"/><circle cx="28" cy="-4" r="5" fill="${K}"/>`;
  if (kind === 'happy') return `
    <path d="M-46,0 Q-30,-18 -14,0" stroke="${EYE}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M14,0 Q30,-18 46,0" stroke="${EYE}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  if (kind === 'focus') return `
    <path fill="${EYE}" d="M-50,-2 C-40,-12 -22,-14 -12,-4 C-24,4 -40,6 -50,-2 Z"/>
    <path fill="${EYE}" d="M50,-2 C40,-12 22,-14 12,-4 C24,4 40,6 50,-2 Z"/>
    <rect x="-33" y="-12" width="5" height="16" rx="2.5" fill="${K}"/>
    <rect x="28" y="-12" width="5" height="16" rx="2.5" fill="${K}"/>`;
  // sly: olhar de lado, como no arquivo oficial
  return `
    <path fill="${EYE}" d="M-50,-6 C-40,-22 -20,-22 -12,-8 C-24,0 -40,2 -50,-6 Z"/>
    <path fill="${EYE}" d="M50,-6 C40,-22 20,-22 12,-8 C24,0 40,2 50,-6 Z"/>
    <ellipse cx="-22" cy="-9" rx="3.5" ry="9" fill="${K}"/>
    <ellipse cx="38" cy="-9" rx="3.5" ry="9" fill="${K}"/>`;
}

const sitBody = `
  <path fill="${K}" d="M-58,40 C-96,110 -112,200 -98,252 C-88,288 -42,298 0,298
    C42,298 88,288 98,252 C112,200 96,110 58,40 Z"/>
  <path fill="${D}" d="M-6,120 C-14,170 -14,220 -4,270 L4,270 C10,220 10,170 6,120 Z" opacity=".6"/>`;

const tail = (d) => `<path d="${d}" stroke="${K}" stroke-width="24" fill="none" stroke-linecap="round"/>`;

const ball = (cx, cy, r) => {
  // bola de vôlei: 3 gomos em espiral a partir do centro
  const seam = (a) => `<path transform="rotate(${a})" d="M0,0 C${r * .1},${-r * .55} ${r * .55},${-r * .85} ${r * .98},${-r * .2}"
      stroke="${K}" stroke-width="${r * .08}" fill="none" stroke-linecap="round"/>
    <path transform="rotate(${a})" d="M${r * .22},${r * .05} C${r * .34},${-r * .4} ${r * .66},${-r * .62} ${r * .96},${r * .1}"
      stroke="${K}" stroke-width="${r * .06}" fill="none" stroke-linecap="round"/>`;
  return `<g transform="translate(${cx},${cy})">
    <circle r="${r}" fill="${Y}" stroke="${K}" stroke-width="${r * .09}"/>
    ${seam(0)}${seam(120)}${seam(240)}</g>`;
};

const svg = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">${inner}</svg>`;

// ---------- poses ----------
const poses = {
  'espiando': svg(`
    <g transform="translate(200,330) scale(1.25)">${head('sly')}
      <ellipse cx="-50" cy="62" rx="26" ry="17" fill="${K}"/>
      <ellipse cx="50" cy="62" rx="26" ry="17" fill="${K}"/>
      <path fill="${D}" d="M-58,58 v10 M-50,56 v12" stroke="${D}" stroke-width="3"/>
      <path fill="${D}" d="M42,56 v12 M50,58 v10" stroke="${D}" stroke-width="3"/>
    </g>`),

  'surpreso': svg(`
    <g transform="translate(200,108) scale(.84)">
      ${tail('M70,250 C130,250 150,180 140,80 L150,60 L132,64 L140,40 L124,50 L126,26')}
      <path fill="${K}" d="M-58,40 L-80,70 L-92,64 L-96,100 L-112,104 L-104,140 L-120,150 L-106,186
        L-118,204 L-100,230 L-104,262 C-88,290 -42,298 0,298 C42,298 88,290 104,262 L100,230
        L118,204 L106,186 L120,150 L104,140 L112,104 L96,100 L92,64 L80,70 L58,40 Z"/>
      ${head('wide')}
      <ellipse cx="-40" cy="292" rx="26" ry="13" fill="${K}"/><ellipse cx="40" cy="292" rx="26" ry="13" fill="${K}"/>
    </g>`),

  'saltando-ataque': svg(`
    ${ball(330, 62, 36)}
    ${tail('M128,286 C80,300 40,280 34,226')}
    <path fill="${K}" d="M112,300 C96,258 120,206 170,170 C214,138 262,128 286,150
      C304,168 290,206 250,236 C210,268 160,300 112,300 Z"/>
    <path d="M142,292 L96,352" stroke="${K}" stroke-width="26" stroke-linecap="round"/>
    <path d="M170,286 L150,360" stroke="${K}" stroke-width="26" stroke-linecap="round"/>
    <path d="M262,150 L306,90" stroke="${K}" stroke-width="26" stroke-linecap="round"/>
    <path d="M246,176 C270,176 286,158 290,140" stroke="${K}" stroke-width="22" fill="none" stroke-linecap="round"/>
    <ellipse cx="310" cy="84" rx="17" ry="14" fill="${K}"/>
    <g transform="translate(244,128) rotate(18) scale(.62)">${head('focus')}</g>
    <path d="M318,30 q14,-10 28,-4 M352,44 q12,4 16,18" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>`),

  'deitado-na-bola': svg(`
    ${ball(196, 298, 84)}
    <g transform="translate(196,214)">
      ${tail('M-128,22 C-164,40 -170,92 -146,124')}
      <path fill="${K}" d="M-140,24 C-140,-12 -96,-30 -20,-30 C60,-30 112,-20 130,6
        C140,24 116,40 60,42 L-104,42 C-132,42 -140,36 -140,24 Z"/>
      <ellipse cx="-104" cy="46" rx="24" ry="12" fill="${K}"/>
      <ellipse cx="96" cy="48" rx="26" ry="12" fill="${K}"/>
      <ellipse cx="56" cy="50" rx="24" ry="11" fill="${K}"/>
      <g transform="translate(110,-28) scale(.7)">${head('happy')}</g>
    </g>`),

  'trofeu': svg(`
    <g transform="translate(200,168) scale(.68)">
      ${tail('M86,270 C150,268 170,200 140,150')}
      ${sitBody}
      ${head('happy')}
      <path d="M-62,60 C-96,20 -98,-40 -84,-74" stroke="${K}" stroke-width="30" fill="none" stroke-linecap="round"/>
      <path d="M62,60 C96,20 98,-40 84,-74" stroke="${K}" stroke-width="30" fill="none" stroke-linecap="round"/>
      <g transform="translate(0,-150)">
        <path d="M-58,-46 C-92,-46 -92,-4 -50,0 M58,-46 C92,-46 92,-4 50,0" stroke="${W}" stroke-width="10" fill="none"/>
        <path fill="${W}" d="M-60,-62 L60,-62 C60,-4 32,22 10,26 L10,46 L34,58 L34,72 L-34,72 L-34,58 L-10,46 L-10,26 C-32,22 -60,-4 -60,-62 Z"/>
        <path fill="${Y}" d="M0,-48 L7,-30 L26,-30 L11,-19 L17,0 L0,-11 L-17,0 L-11,-19 L-26,-30 L-7,-30 Z"/>
      </g>
      <ellipse cx="-78" cy="-80" rx="20" ry="15" fill="${K}"/><ellipse cx="78" cy="-80" rx="20" ry="15" fill="${K}"/>
      <ellipse cx="-40" cy="292" rx="26" ry="13" fill="${K}"/><ellipse cx="40" cy="292" rx="26" ry="13" fill="${K}"/>
    </g>`),

  'analista-headset': svg(`
    <g transform="translate(200,118) scale(.8)">
      ${tail('M86,270 C150,268 170,200 140,150')}
      ${sitBody}
      ${head('focus')}
      <path d="M-76,-4 C-84,-118 84,-118 76,-4" stroke="${W}" stroke-width="12" fill="none"/>
      <rect x="-94" y="-24" width="28" height="46" rx="11" fill="${W}"/>
      <rect x="66" y="-24" width="28" height="46" rx="11" fill="${W}"/>
      <path d="M-82,18 C-82,58 -50,66 -20,60" stroke="${W}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="-18" cy="60" r="8" fill="${W}"/>
      <g transform="rotate(-8)">
        <rect x="-62" y="140" width="104" height="128" rx="8" fill="${W}"/>
        <rect x="-26" y="132" width="32" height="16" rx="4" fill="${D}"/>
        <path d="M-44,240 L-22,208 L-2,224 L24,176" stroke="${K}" stroke-width="7" fill="none" stroke-linejoin="round"/>
      </g>
    </g>`),

  'acenando': svg(`
    <g transform="translate(190,118) scale(.8)">
      ${tail('M86,270 C150,268 168,190 150,120 C140,80 170,60 190,76')}
      ${sitBody}
      ${head('happy')}
      <path d="M64,80 C98,46 112,0 110,-44" stroke="${K}" stroke-width="30" fill="none" stroke-linecap="round"/>
      <ellipse cx="110" cy="-56" rx="20" ry="17" fill="${K}"/>
      <path d="M140,-84 q12,-12 6,-28 M154,-58 q18,-6 20,-24" stroke="${K}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="-40" cy="292" rx="26" ry="13" fill="${K}"/><ellipse cx="0" cy="292" rx="26" ry="13" fill="${K}"/>
    </g>`),
};

if (typeof module !== 'undefined') module.exports = { poses };

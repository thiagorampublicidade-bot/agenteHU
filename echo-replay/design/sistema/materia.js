// Materialidade analógica — papel, tinta, rasgos, gestos. Tudo determinístico (seed fixa):
// a mesma textura em todos os renders, sem flicker quando animado.
const C = { preto: '#0A0A0B', amarelo: '#FFD500', off: '#F4F4F2', papel: '#EDEAE2', cinza: '#AEAEB3', grafite: '#1A1A1E' };
const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// ---- filtros SVG (camadas 3, 4 e 5) ----
const filtros = `<svg width="0" height="0" style="position:absolute"><defs>
<filter id="tinta" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="7" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -14 11.8" result="furos"/>
  <feComposite in="SourceGraphic" in2="furos" operator="in" result="s"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="3" result="d"/>
  <feDisplacementMap in="s" in2="d" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="gasto" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="11" result="n"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="5" result="m"/>
  <feComposite in="n" in2="m" operator="arithmetic" k2="1" k3="1.1" result="nm"/>
  <feColorMatrix in="nm" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -7 0 0 0 8.1" result="furos"/>
  <feComposite in="SourceGraphic" in2="furos" operator="in" result="s"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="9" result="d"/>
  <feDisplacementMap in="s" in2="d" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="borda" x="-3%" y="-3%" width="106%" height="106%">
  <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="4" seed="21" result="d"/>
  <feDisplacementMap in="SourceGraphic" in2="d" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="marcador" x="-10%" y="-10%" width="120%" height="120%">
  <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="4" result="d"/>
  <feDisplacementMap in="SourceGraphic" in2="d" scale="4" result="s"/>
  <feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="1" seed="2" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -4 3.3" result="f"/>
  <feComposite in="s" in2="f" operator="in"/></filter>
<filter id="organico" x="-4%" y="-6%" width="108%" height="112%">
  <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="17" result="d"/>
  <feDisplacementMap in="SourceGraphic" in2="d" scale="4" xChannelSelector="R" yChannelSelector="G" result="s"/>
  <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="5" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -16 13.6" result="f"/>
  <feComposite in="s" in2="f" operator="in"/></filter>
<filter id="seco" x="-4%" y="-6%" width="108%" height="112%">
  <feTurbulence type="fractalNoise" baseFrequency="0.006 0.55" numOctaves="2" seed="23" result="r"/>
  <feColorMatrix in="r" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -34 26.5" result="f"/>
  <feComposite in="SourceGraphic" in2="f" operator="in" result="s"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="8" result="d"/>
  <feDisplacementMap in="s" in2="d" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="pincel" x="-5%" y="-10%" width="110%" height="120%">
  <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="d"/>
  <feDisplacementMap in="SourceGraphic" in2="d" scale="8" xChannelSelector="R" yChannelSelector="G" result="s1"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="2" seed="6" result="d2"/>
  <feDisplacementMap in="s1" in2="d2" scale="4" xChannelSelector="R" yChannelSelector="G" result="s"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.28 0.012" numOctaves="3" seed="9" result="r"/>
  <feColorMatrix in="r" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -30 23.4" result="f"/>
  <feComposite in="s" in2="f" operator="in"/></filter>
<filter id="marcadorSeco" x="-10%" y="-10%" width="120%" height="120%">
  <feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="2" seed="14" result="d"/>
  <feDisplacementMap in="SourceGraphic" in2="d" scale="5" xChannelSelector="R" yChannelSelector="G" result="s"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.9 0.25" numOctaves="2" seed="3" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -13 8.9" result="f"/>
  <feComposite in="s" in2="f" operator="in"/></filter>
<filter id="spray" x="-15%" y="-30%" width="130%" height="160%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="w"/>
 <feDisplacementMap in="SourceAlpha" in2="w" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feGaussianBlur in="d" stdDeviation="1.4" result="b1"/>
 <feComponentTransfer in="b1" result="core"><feFuncA type="linear" slope="2.4" intercept="-.5"/></feComponentTransfer>
 <feGaussianBlur in="d" stdDeviation="6" result="b2"/>
 <feComponentTransfer in="b2" result="mist"><feFuncA type="linear" slope=".11" intercept="0"/></feComponentTransfer>
 <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="7" result="n"/>
 <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 14 -8.7" result="dots"/>
 <feGaussianBlur in="d" stdDeviation="10" result="b3"/>
 <feComponentTransfer in="b3" result="halo"><feFuncA type="linear" slope="2" intercept="0"/></feComponentTransfer>
 <feComposite in="dots" in2="halo" operator="in" result="part"/>
 <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="1" seed="11" result="pr"/>
 <feColorMatrix in="pr" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .34 .84" result="press"/>
 <feComposite in="core" in2="press" operator="in" result="core2"/>
 <feMerge result="m"><feMergeNode in="mist"/><feMergeNode in="part"/><feMergeNode in="core2"/></feMerge>
 <feMorphology in="SourceGraphic" operator="dilate" radius="14" result="col"/>
 <feComposite in="col" in2="m" operator="in"/>
</filter>
<filter id="duo" color-interpolation-filters="sRGB">
  <feColorMatrix type="saturate" values="0"/>
  <feComponentTransfer><feFuncR type="gamma" exponent="1.5" amplitude="1.25" offset="-.08"/><feFuncG type="gamma" exponent="1.5" amplitude="1.25" offset="-.08"/><feFuncB type="gamma" exponent="1.5" amplitude="1.25" offset="-.08"/></feComponentTransfer>
  <feComponentTransfer><feFuncR type="table" tableValues="0.039 1"/><feFuncG type="table" tableValues="0.039 0.835"/><feFuncB type="table" tableValues="0.043 0"/></feComponentTransfer></filter>
<filter id="xerox" color-interpolation-filters="sRGB">
  <feColorMatrix type="saturate" values="0" result="g"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="13" result="n"/>
  <feColorMatrix in="n" type="saturate" values="0" result="ng"/>
  <feComposite in="g" in2="ng" operator="arithmetic" k2="1" k3=".22" k4="-.11"/>
  <feComponentTransfer><feFuncR type="discrete" tableValues="0.04 0.04 0.3 0.75 0.95 0.95"/><feFuncG type="discrete" tableValues="0.04 0.04 0.3 0.75 0.95 0.95"/><feFuncB type="discrete" tableValues="0.04 0.04 0.3 0.73 0.93 0.93"/></feComponentTransfer></filter>
</defs></svg>`;

// ---- camada 1 e 2: papel geral + noise fino (fixos) ----
const papelGeral = (op = 1) => `<svg style="position:absolute;inset:0;pointer-events:none;opacity:${op}" width="1920" height="1080">
<filter id="pg"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.45" numOctaves="2" seed="8"/><feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .5 -.18"/></filter>
<filter id="nf"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="1"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .48 -.18"/></filter>
<filter id="nb"><feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="1" seed="6"/><feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .2 -.14"/></filter>
<rect width="1920" height="1080" filter="url(#pg)" style="mix-blend-mode:overlay"/>
<rect width="1920" height="1080" filter="url(#nf)"/><rect width="1920" height="1080" filter="url(#nb)"/></svg>`;

// data-URI seguro dentro de atributo style="..." (sem aspas nem parênteses crus)
const dataUri = (svg) => `url(data:image/svg+xml,${encodeURIComponent(svg.replace(/%23/g, '#')).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29')})`;
// textura própria de uma superfície (data-URI), para cada papel ter a sua
const texturaPapel = (seed, tom = 'escuro') => {
  const v = tom === 'escuro' ? '1' : '0'; const al = tom === 'escuro' ? '.2 -.09' : '.16 -.07';
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><filter id='f'><feTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' seed='${seed}'/><feColorMatrix type='matrix' values='0 0 0 0 ${v} 0 0 0 0 ${v} 0 0 0 0 ${v} 0 0 0 ${al}'/></filter><rect width='600' height='600' filter='url(%23f)'/></svg>`;
  return dataUri(svg);
};
// mancha de densidade (preto/amarelo com variação de tinta)
const densidade = (seed, tom = 'escuro') => {
  const v = tom === 'escuro' ? '1' : '0';
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='900' height='900'><filter id='f'><feTurbulence type='fractalNoise' baseFrequency='0.006' numOctaves='3' seed='${seed}'/><feColorMatrix type='matrix' values='0 0 0 0 ${v} 0 0 0 0 ${v} 0 0 0 0 ${v} 0 0 0 .1 -.04'/></filter><rect width='900' height='900' filter='url(%23f)'/></svg>`;
  return dataUri(svg);
};

// polígono de borda natural (clip-path) para w×h; lados = 'tdbe' rasgados, os demais ficam cortados (retos)
// rasgo = ondulação suave (ruído de baixa frequência) + fibras finas ocasionais
const ruido1d = (seed) => { const g = rng(seed); const ph = [g() * 6.28, g() * 6.28, g() * 6.28]; const fr = [0.011 + g() * .006, 0.031 + g() * .01, 0.083 + g() * .02];
  return (t) => .55 * Math.sin(t * fr[0] + ph[0]) + .3 * Math.sin(t * fr[1] + ph[1]) + .15 * Math.sin(t * fr[2] + ph[2]); };
const rasgado = (w, h, lados = 'tdbe', seed = 1, amp = 10, passo = 6) => {
  const g = rng(seed + 900); const pts = [];
  const borda = (lado, sd) => { const n = ruido1d(seed * 7 + sd); return (t) => lados.includes(lado) ? Math.max(0, amp * (.55 + .45 * n(t)) + (g() < .18 ? g() * amp * .35 : 0)) : 0; };
  const T = borda('t', 1), D = borda('d', 2), B = borda('b', 3), E = borda('e', 4);
  for (let x = 0; x <= w; x += passo) pts.push([x, T(x)]);
  for (let y = 0; y <= h; y += passo) pts.push([w - D(y), y]);
  for (let x = w; x >= 0; x -= passo) pts.push([x, h - B(x)]);
  for (let y = h; y >= 0; y -= passo) pts.push([E(y), y]);
  return `polygon(${pts.map(([x, y]) => `${(x / w * 100).toFixed(2)}% ${(y / h * 100).toFixed(2)}%`).join(',')})`;
};

// pedaço de papel (cartaz/faixa) com textura, rasgo e vinco opcional
const papel = ({ x, y, w, h, cor, rot = 0, seed = 1, lados = 'tdbe', amp = 10, tom, vinco = false, conteudo = '', z = '', extra = '' }) => {
  const escuro = tom || (cor === C.preto ? 'escuro' : 'claro');
  const vincoBg = vinco ? `linear-gradient(${90 + (seed % 7)}deg,transparent 48.8%,rgba(255,255,255,.10) 49.3%,rgba(0,0,0,.16) 49.6%,transparent 50.4%),` : '';
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);${z ? `z-index:${z};` : ''}
    background:${vincoBg}${texturaPapel(seed, escuro)},${densidade(seed + 50, escuro)},${cor};clip-path:${rasgado(w, h, lados, seed, amp)};${extra}">${conteudo}</div>`;
};

// ---- gestos (camada orgânica) ----
const circuloMao = ({ cx, cy, rx, ry, voltas = 1.15, seed = 1, cor = C.amarelo, sw = 7 }) => {
  const r = rng(seed); let d = ''; const n = 60 * voltas; const a0 = r() * 6.28;
  for (let i = 0; i <= n; i++) { const a = a0 + (i / 60) * Math.PI * 2; const k = 1 + (r() - .5) * .05 + i / n * .06; d += `${i ? 'L' : 'M'}${(cx + rx * k * Math.cos(a)).toFixed(1)},${(cy + ry * k * Math.sin(a)).toFixed(1)}`; }
  return `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" filter="url(#marcador)"/>`;
};
const ondasMao = ({ cx, cy, r0, passo, n, seed = 1, cor = C.amarelo, sw = 4, amp = 6 }) => {
  const r = rng(seed); let o = '';
  for (let k = 0; k < n; k++) { const R = r0 + k * passo; let d = ''; const fase = r() * 6; const freq = 5 + Math.floor(r() * 4);
    for (let i = 0; i <= 120; i++) { const a = (i / 120) * Math.PI * 2; const rr = R + Math.sin(a * freq + fase) * amp * (1 + k * .15) + (r() - .5) * 2; d += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`; }
    o += `<path d="${d}Z" fill="none" stroke="${cor}" stroke-width="${sw}" opacity="${(1 - k / (n + 1)).toFixed(2)}" stroke-dasharray="${k % 3 === 2 ? '30 14' : 'none'}" filter="url(#marcador)"/>`; }
  return o;
};
const seta = ({ x1, y1, x2, y2, curva = 80, cor = C.amarelo, sw = 7 }) => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - curva; const a = Math.atan2(y2 - my, x2 - mx);
  const h = (da) => `${(x2 - 36 * Math.cos(a + da)).toFixed(1)},${(y2 - 36 * Math.sin(a + da)).toFixed(1)}`;
  return `<path d="M${x1},${y1} Q${mx},${my} ${x2},${y2} M${h(.45)} L${x2},${y2} L${h(-.5)}" fill="none" stroke="${cor}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" filter="url(#marcador)"/>`;
};
const sublinhado = ({ x, y, w, seed = 1, cor = C.amarelo, sw = 9 }) => { const r = rng(seed); let d = `M${x},${y}`; for (let i = 1; i <= 8; i++) d += ` L${x + (w * i) / 8},${y + (r() - .5) * 10}`; return `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${sw}" stroke-linecap="round" filter="url(#marcador)"/>`; };
const estrelaTorta = ({ cx, cy, R, r, n = 13, seed = 1, cor = C.off, rot = 0 }) => { const g = rng(seed); const pts = []; for (let i = 0; i < n * 2; i++) { const a = (Math.PI * i) / n + rot + (g() - .5) * .12; const rr = (i % 2 ? r : R) * (0.78 + g() * .38); pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`); } return `<polygon points="${pts.join(' ')}" fill="${cor}" filter="url(#borda)"/>`; };
const pinceladas = ({ cx, cy, n = 22, r0, r1, seed = 1, cor = C.preto }) => { const g = rng(seed); let o = ''; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + (g() - .5) * .2; const a0 = r0 * (0.9 + g() * .3), a1 = r1 * (0.7 + g() * .5); const sw = 6 + g() * 16; o += `<line x1="${(cx + a0 * Math.cos(a)).toFixed(1)}" y1="${(cy + a0 * Math.sin(a)).toFixed(1)}" x2="${(cx + a1 * Math.cos(a)).toFixed(1)}" y2="${(cy + a1 * Math.sin(a)).toFixed(1)}" stroke="${cor}" stroke-width="${sw.toFixed(1)}" stroke-linecap="round"/>`; } return `<g filter="url(#gasto)">${o}</g>`; };
const asteriscoMao = ({ cx, cy, s, seed = 1, cor = C.preto, sw = 12 }) => { const g = rng(seed); let d = ''; for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI + (g() - .5) * .3; const s1 = s * (0.8 + g() * .4); d += `M${(cx - s1 * Math.cos(a)).toFixed(1)},${(cy - s1 * Math.sin(a)).toFixed(1)} L${(cx + s1 * Math.cos(a)).toFixed(1)},${(cy + s1 * Math.sin(a)).toFixed(1)}`; } return `<path d="${d}" stroke="${cor}" stroke-width="${sw}" stroke-linecap="round" fill="none" filter="url(#marcador)"/>`; };
// contagem em grupos de 5 (4 traços + 1 diagonal): n exato
const tally = ({ x, y, h, n, gap = 15, grupoGap = 26, seed = 1, cor = C.preto, sw = 6 }) => {
  const g = rng(seed); let d = '', cx = x;
  for (let i = 0; i < n; i++) {
    const p = i % 5;
    if (p < 4) { const jx = (g() - .5) * 4; d += `M${(cx + jx).toFixed(1)},${(y + (g() - .5) * 6).toFixed(1)} L${(cx - jx + (g() - .5) * 5).toFixed(1)},${(y + h + (g() - .5) * 6).toFixed(1)} `; cx += gap; }
    else { d += `M${(cx - gap * 4 - 8).toFixed(1)},${(y + h * .82).toFixed(1)} L${(cx + 4).toFixed(1)},${(y + h * .18).toFixed(1)} `; cx += grupoGap; }
  }
  return { svg: `<path d="${d}" stroke="${cor}" stroke-width="${sw}" stroke-linecap="round" fill="none" filter="url(#marcador)"/>`, largura: cx - x };
};
// retícula sobre foto
const reticula = (tam = 7, cor = 'rgba(10,10,11,.55)') => `radial-gradient(circle at center,${cor} 32%,transparent 36%) 0 0/${tam}px ${tam}px`;

// pincelada larga que serve de suporte para uma palavra (bordas secas nas pontas)
const pincelSuporte = ({ x, y, w, h, seed = 1, cor = C.amarelo, rot = 0 }) => { const g = rng(seed); let o = ''; const n = 7;
  for (let i = 0; i < n; i++) { const yy = y + (i + .5) * h / n + (g() - .5) * 6; const x0 = x + g() * 30, x1 = x + w - g() * 40;
    o += `<path d="M${x0.toFixed(1)},${yy.toFixed(1)} C${(x0 + w * .3).toFixed(1)},${(yy + (g() - .5) * 10).toFixed(1)} ${(x1 - w * .3).toFixed(1)},${(yy + (g() - .5) * 10).toFixed(1)} ${x1.toFixed(1)},${(yy + (g() - .5) * 8).toFixed(1)}" stroke="${cor}" stroke-width="${(h / n * 1.7).toFixed(1)}" stroke-linecap="round" fill="none"/>`; }
  return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})" filter="url(#gasto)">${o}</g>`; };
const respingos = ({ cx, cy, n = 14, raio = 120, seed = 1, cor = C.preto }) => { const g = rng(seed); let o = ''; for (let i = 0; i < n; i++) { const a = g() * 6.28, d = Math.pow(g(), 1.6) * raio, r = 2 + Math.pow(g(), 3) * 16; o += `<circle cx="${(cx + d * Math.cos(a)).toFixed(1)}" cy="${(cy + d * Math.sin(a)).toFixed(1)}" r="${r.toFixed(1)}" fill="${cor}"/>`; } return `<g filter="url(#borda)">${o}</g>`; };
const xis = ({ cx, cy, s = 40, seed = 1, cor = C.amarelo, sw = 12 }) => { const g = rng(seed); const j = () => (g() - .5) * s * .25; return `<path d="M${cx - s + j()},${cy - s + j()} L${cx + s + j()},${cy + s + j()} M${cx + s + j()},${cy - s * .9 + j()} L${cx - s * .9 + j()},${cy + s + j()}" stroke="${cor}" stroke-width="${sw}" stroke-linecap="round" fill="none" filter="url(#marcador)"/>`; };
const fita = ({ x, y, w, h = 46, rot = 0, seed = 1, op = .82 }) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);background:${texturaPapel(seed, 'claro')},rgba(244,244,242,${op});clip-path:${rasgado(w, h, 'de', seed, 6, 4)}"></div>`;


// ---- rabiscos de marcador (v7.2, referência "Markers kit") ----
const traco = (d, cor, sw, extra = '') => { const k = (sw * .28).toFixed(1);
  return `<g filter="url(#marcadorSeco)"><path d="${d}" ${extra.includes('fill=') ? '' : 'fill="none"'} stroke="${cor}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`
    + `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${(sw * .5).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${sw * 9} ${sw * .8} ${sw * 4} ${sw * 1.4}" transform="translate(${k} -${k})"/></g>`; };
const jit = (g, a) => (g() - .5) * a;
// coroa rabiscada (contorno + 3 bolinhas)
const coroa = ({ x, y, w, h, seed = 1, cor = C.preto, sw = 11 }) => { const g = rng(seed); const P = [[0, h], [w * .06, h * .18], [w * .3, h * .55], [w * .5, 0], [w * .7, h * .55], [w * .94, h * .14], [w, h], [0, h + 4]];
  const d = P.map(([a, b], i) => `${i ? 'L' : 'M'}${(x + a + jit(g, 8)).toFixed(1)},${(y + b + jit(g, 8)).toFixed(1)}`).join(' ');
  const pts = [[w * .06, h * .18], [w * .5, 0], [w * .94, h * .14]].map(([a, b]) => `<circle cx="${(x + a).toFixed(1)}" cy="${(y + b - sw * 1.6).toFixed(1)}" r="${(sw * .9).toFixed(1)}" fill="${cor}"/>`).join('');
  return traco(d, cor, sw) + `<g filter="url(#borda)">${pts}</g>`; };
// raio em contorno
const raio = ({ x, y, s = 1, rot = 0, seed = 1, cor = C.preto, sw = 9, fill = 'none' }) => { const g = rng(seed); const P = [[40, 0], [0, 110], [34, 104], [14, 200], [86, 72], [50, 78], [78, 0]];
  const d = P.map(([a, b], i) => `${i ? 'L' : 'M'}${(a * s + jit(g, 5)).toFixed(1)},${(b * s + jit(g, 5)).toFixed(1)}`).join(' ') + 'Z';
  return `<g transform="translate(${x} ${y}) rotate(${rot})">${traco(d, cor, sw, `fill="${fill}"`)}</g>`; };
// zigue-zague
const zigue = ({ x, y, w, h = 40, n = 7, seed = 1, cor = C.preto, sw = 10, rot = 0 }) => { const g = rng(seed); let d = `M${x},${y}`; for (let i = 1; i <= n; i++) d += ` L${(x + w * i / n + jit(g, 6)).toFixed(1)},${(y + (i % 2 ? -h : 0) + jit(g, 6)).toFixed(1)}`;
  return `<g transform="rotate(${rot} ${x + w / 2} ${y})">${traco(d, cor, sw)}</g>`; };
// rabisco de preenchimento (vai-e-vem com laços)
const rabisco = ({ x, y, w, h, linhas = 9, seed = 1, cor = C.preto, sw = 12, rot = 0 }) => { const g = rng(seed); let d = `M${x},${y}`; let px = x, py = y;
  for (let i = 1; i <= linhas * 2; i++) { const ida = i % 2 === 1; const nx = ida ? x + w * (.75 + g() * .3) : x + w * (g() * .22); const ny = y + h * i / (linhas * 2) + jit(g, h / linhas * .8);
    const c1x = px + (nx - px) * .35 + jit(g, 40), c1y = py + jit(g, 30), c2x = px + (nx - px) * .7 + jit(g, 40), c2y = ny + jit(g, 30);
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${nx.toFixed(1)},${ny.toFixed(1)}`; px = nx; py = ny; }
  return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">${traco(d, cor, sw)}</g>`; };
// faíscas (traços curtos em leque)
const faiscas = ({ cx, cy, r0 = 40, r1 = 90, a0 = -2.4, a1 = -.8, n = 4, seed = 1, cor = C.preto, sw = 10 }) => { const g = rng(seed); let d = '';
  for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / Math.max(1, n - 1) + jit(g, .12); const q = r0 + jit(g, 10), t = r1 + jit(g, 18); d += `M${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)} L${(cx + t * Math.cos(a)).toFixed(1)},${(cy + t * Math.sin(a)).toFixed(1)} `; }
  return traco(d, cor, sw); };
// brilho de 4 pontas em contorno
const brilho = ({ cx, cy, s = 40, seed = 1, cor = C.preto, sw = 8, fill = 'none' }) => { const g = rng(seed); const k = s * .22; const P = [[0, -s], [k, -k], [s, 0], [k, k], [0, s], [-k, k], [-s, 0], [-k, -k]];
  return traco(P.map(([a, b], i) => `${i ? 'L' : 'M'}${(cx + a + jit(g, 4)).toFixed(1)},${(cy + b + jit(g, 4)).toFixed(1)}`).join(' ') + 'Z', cor, sw, `fill="${fill}"`); };
// estouro em contorno (explosão de pontas irregulares)
const estouro = ({ cx, cy, R, r, n = 11, seed = 1, cor = C.preto, sw = 8, fill = 'none' }) => { const g = rng(seed); const P = [];
  for (let i = 0; i < n * 2; i++) { const a = Math.PI * i / n + jit(g, .14); const rr = (i % 2 ? r : R) * (.8 + g() * .35); P.push(`${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`); }
  return traco(P.join(' ') + 'Z', cor, sw, `fill="${fill}"`); };
// pincelada seca: 3 traços largos sobrepostos, como marcador chanfrado
const pincelada = ({ x, y, w, seed = 1, cor = C.preto, sw = 18, rot = 0 }) => { const g = rng(seed); let o = '';
  for (let i = 0; i < 3; i++) { const yy = y + i * sw * .75 + jit(g, 6); const x0 = x + g() * w * .12, x1 = x + w - g() * w * .2;
    o += traco(`M${x0.toFixed(1)},${yy.toFixed(1)} C${(x0 + w * .35).toFixed(1)},${(yy - 6 + jit(g, 10)).toFixed(1)} ${(x1 - w * .3).toFixed(1)},${(yy + jit(g, 10)).toFixed(1)} ${x1.toFixed(1)},${(yy - 4 + jit(g, 8)).toFixed(1)}`, cor, sw * (.7 + g() * .4)); }
  return `<g transform="rotate(${rot} ${x + w / 2} ${y})">${o}</g>`; };

// ---- scrapbook (v9) ----
// polaroid: moldura off-white com textura, margem inferior maior, foto em cores naturais, sombra mínima
const polaroid = ({ x, y, w, h, foto, pos = 'center', rot = 0, seed = 1, m = 14, mb = 46, fita = null }) => {
  const W = w + m * 2, H = h + m + mb;
  const tape = fita ? `<div class="fita-pol" style="position:absolute;left:${fita.x ?? W / 2 - 60}px;top:-18px;width:${fita.w ?? 120}px;height:38px;transform:rotate(${fita.rot ?? -3}deg);background:${texturaPapel(seed + 7, 'claro')},rgba(244,244,242,.78);clip-path:${rasgado(fita.w ?? 120, 38, 'de', seed, 5, 4)}"></div>` : '';
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${W}px;height:${H}px;transform:rotate(${rot}deg);filter:drop-shadow(0 2px 3px rgba(0,0,0,.28))">
    <div style="position:absolute;inset:0;background:${texturaPapel(seed, 'claro')},#F2EFE8"></div>
    <div style="position:absolute;left:${m}px;top:${m}px;width:${w}px;height:${h}px;background:url(${foto}) ${pos}/cover"></div>${tape}</div>`;
};
// etiqueta: recorte de papel proporcional ao texto. borda: 'reta' | 'cortada' | 'rasgada'
const etiqueta = ({ x, y, html, papel = C.off, rot = 0, seed = 1, px = 22, py = 10, borda = 'cortada', estW = 400, estH = 100, fita = false, sombra = true }) => {
  const tom = papel === C.preto || papel === C.grafite ? 'escuro' : 'claro';
  const clip = borda === 'rasgada' ? `clip-path:${rasgado(estW, estH, 'tdbe', seed, 5, 5)};` : borda === 'cortada' ? `clip-path:polygon(0 3%,100% 0,99.4% 100%,.6% 96%);` : '';
  const tape = fita ? `<div style="position:absolute;left:-26px;top:-14px;width:96px;height:32px;transform:rotate(-24deg);background:${texturaPapel(seed + 3, 'claro')},rgba(244,244,242,.8);clip-path:${rasgado(96, 32, 'de', seed, 4, 4)}"></div>` : '';
  return `<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${rot}deg);${sombra ? 'filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))' : ''}">
    <div style="position:relative;display:inline-block;white-space:nowrap;padding:${py}px ${px}px;line-height:1;background:${texturaPapel(seed, tom)},${densidade(seed + 40, tom)},${papel};${clip}">${html}</div>${tape}</div>`;
};


// ===== v11 — Confra Echo 2026 =====
// grafite em spray: tag legível (Permanent Marker inclinada) com borda macia, partículas e overspray discreto (#spray).
// contorno: sombra/contorno escuro pulverizado por baixo, para quando o grafite claro cruza uma área clara.
const grafite = ({ x, y, texto, cor = C.off, size = 150, rot = -7, skew = -8, ls = '.01em', contorno = null, z = '', gotas = [] }) => {
  const st = `position:absolute;left:${x}px;top:${y}px;font-family:Marker;font-size:${size}px;line-height:1;white-space:nowrap;letter-spacing:${ls};transform:rotate(${rot}deg) skewX(${skew}deg);transform-origin:0 70%;filter:url(#spray);${z}`;
  const sob = contorno ? `<div style="${st};color:${contorno};-webkit-text-stroke:${Math.round(size * .09)}px ${contorno};translate:${Math.round(size * .03)}px ${Math.round(size * .04)}px">${texto}</div>` : '';
  // gotas: [[dx, comprimento, espessura]] — saem da base da letra em dx px, acompanhando a rotação da linha de base
  const t = Math.tan(rot * Math.PI / 180), by = y + size * .7, bx = x;
  const g = gotas.map(([dx, l, w = 6]) => [Math.round(bx + dx), Math.round(by + size * .12 + dx * t - 6), Math.round(l * 1.25), +(w * 1.9).toFixed(1)]);
  return sob + `<div style="${st};color:${cor}">${texto}</div>` + (g.length ? escorridos(g, cor) : '');
};
// escorridos: linhas finas com gota na ponta, no mesmo spray. pts = [[x, y, comprimento, espessura]]
const escorridos = (pts, cor = C.off) => `<svg style="position:absolute;left:0;top:0;overflow:visible;filter:url(#spray)" width="1920" height="1080">${pts.map(([x, y, l, w = 5]) =>
  `<path d="M${x - w / 2},${y} C${x - w * .4},${y + l * .5} ${x - w * .35},${y + l * .8} ${x - w * .3},${y + l} L${x + w * .3},${y + l} C${x + w * .35},${y + l * .8} ${x + w * .4},${y + l * .5} ${x + w / 2},${y} Z" fill="${cor}"/><ellipse cx="${x}" cy="${y + l}" rx="${(w * .62).toFixed(1)}" ry="${(w * .78).toFixed(1)}" fill="${cor}"/>`).join('')}</svg>`;
// fundos da Confra: amarelo vibrante com fibras e pintas; papel natural com fibras; preto profundo quase liso.
const fundoConfra = (tom, seed = 1) => {
  const cfg = { amarelo: ['#FFD500', '1', '.18 -.09', '0.10 0.08 0.02', '.55'], papel: ['#F1EDE4', '.42', '.26 -.12', '0.18 0.16 0.12', '.5'], preto: ['#0A0A0B', '1', '.07 -.04', '0.9 0.9 0.9', '.12'] }[tom];
  const [bg, fib, fa, sp, sa] = cfg; const [r, g, b] = sp.split(' ');
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800'><filter id='a'><feTurbulence type='fractalNoise' baseFrequency='0.018 0.42' numOctaves='2' seed='${seed}' stitchTiles='stitch'/><feColorMatrix type='matrix' values='0 0 0 0 ${fib} 0 0 0 0 ${fib} 0 0 0 0 ${fib} 0 0 0 ${fa}'/></filter><filter id='b'><feTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='1' seed='${seed + 5}' stitchTiles='stitch'/><feColorMatrix type='matrix' values='0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 16 -11.6'/></filter><rect width='800' height='800' filter='url(%23a)'/><rect width='800' height='800' filter='url(%23b)' opacity='${sa}'/></svg>`;
  return `${dataUri(svg)},${bg}`;
};
const graoLeve = (op = 1) => `<svg style="position:absolute;inset:0;pointer-events:none;opacity:${op}" width="1920" height="1080"><filter id="gl"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="2"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .22 -.1"/></filter><rect width="1920" height="1080" filter="url(#gl)"/></svg>`;

module.exports = { grafite, escorridos, fundoConfra, graoLeve, polaroid, etiqueta, estouro, pincelada, coroa, raio, zigue, rabisco, faiscas, brilho, pincelSuporte, respingos, xis, fita, C, rng, filtros, papelGeral, texturaPapel, densidade, rasgado, papel, circuloMao, ondasMao, seta, sublinhado, estrelaTorta, pinceladas, asteriscoMao, tally, reticula };

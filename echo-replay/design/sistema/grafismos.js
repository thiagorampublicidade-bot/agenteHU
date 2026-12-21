// Biblioteca de grafismos proprietários — conceito "ECHO: o impacto que reverbera".
// Tudo SVG chapado (2D), nas cores oficiais. Cada função devolve um fragmento SVG.
const C = { preto: '#0A0A0B', amarelo: '#FFD500', off: '#F4F4F2', cinza: '#AEAEB3', grafite: '#1A1A1E' };

// --- reverberação ---
const aneis = ({ cx, cy, r0 = 40, passo = 60, n = 10, cor = C.amarelo, sw = 4, fade = false }) =>
  Array.from({ length: n }, (_, i) => `<circle cx="${cx}" cy="${cy}" r="${r0 + i * passo}" fill="none" stroke="${cor}" stroke-width="${sw}"${fade ? ` opacity="${(1 - i / n).toFixed(2)}"` : ''}/>`).join('');

// linhas de frequência / contagem: n traços iguais (um por item real, sem inventar alturas)
const contagem = ({ x, y, w, h, n, cor = C.preto, gap = .45 }) => {
  const step = w / n, bw = step * (1 - gap);
  return Array.from({ length: n }, (_, i) => `<rect x="${(x + i * step).toFixed(1)}" y="${y}" width="${bw.toFixed(1)}" height="${h}" fill="${cor}"/>`).join('');
};

// --- ondas (6 versões) ---
const sen = (x0, x1, y, amp, per, k = 0) => { let d = `M${x0},${y}`; for (let x = x0; x < x1; x += per / 2) { const s = (Math.round((x - x0) / (per / 2)) + k) % 2 ? -1 : 1; d += ` Q${x + per / 4},${y + amp * s} ${x + per / 2},${y}`; } return d; };
const onda = {
  chapada: ({ x0 = 0, x1 = 1920, y, amp = 60, per = 480, base = 1080, cor = C.amarelo }) => `<path d="${sen(x0, x1, y, amp, per)} L${x1 + per},${base} L${x0},${base}Z" fill="${cor}"/>`,
  linhas: ({ x0 = -40, x1 = 1960, y, amp = 40, per = 420, n = 6, gap = 34, sw = 12, cor = C.preto }) => Array.from({ length: n }, (_, i) => `<path d="${sen(x0, x1, y + i * gap, amp, per)}" fill="none" stroke="${cor}" stroke-width="${sw}" stroke-linecap="round"/>`).join(''),
  fragmentada: ({ x0 = -40, x1 = 1960, y, amp = 50, per = 420, n = 4, gap = 40, sw = 12, cor = C.preto }) => Array.from({ length: n }, (_, i) => `<path d="${sen(x0, x1, y + i * gap, amp, per)}" fill="none" stroke="${cor}" stroke-width="${sw}" stroke-dasharray="${40 + i * 18} ${26 + i * 10}"/>`).join(''),
  concentrica: ({ cx, cy, r0 = 60, passo = 50, n = 8, sw = 10, cor = C.preto }) => Array.from({ length: n }, (_, i) => { const r = r0 + i * passo; return `<path d="M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy}" fill="none" stroke="${cor}" stroke-width="${sw}"/>`; }).join(''),
  tipografica: ({ id, x0 = -100, x1 = 2100, y, amp = 50, per = 600, texto = 'ECHO', size = 56, cor = C.preto, wt = 700 }) => `<defs><path id="${id}" d="${sen(x0, x1, y, amp, per)}"/></defs><text font-family="Geist" font-weight="${wt}" font-size="${size}" fill="${cor}" letter-spacing="4"><textPath href="#${id}">${Array(40).fill(texto).join(' · ')}</textPath></text>`,
  geometrica: ({ x0 = 0, x1 = 1920, y, amp = 50, per = 420, passo = 36, s = 16, cor = C.preto }) => { let o = ''; for (let x = x0; x <= x1; x += passo) { const yy = y + amp * Math.sin((x - x0) / per * Math.PI * 2); o += `<rect x="${x - s / 2}" y="${yy - s / 2}" width="${s}" height="${s}" fill="${cor}" transform="rotate(45 ${x} ${yy})"/>`; } return o; },
};

// --- secundários ---
const estrela = ({ cx, cy, R, r, n = 12, cor = C.off, rot = 0 }) => { const pts = []; for (let i = 0; i < n * 2; i++) { const a = (Math.PI * i) / n + rot; const rr = i % 2 ? r : R; pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`); } return `<polygon points="${pts.join(' ')}" fill="${cor}"/>`; };
const raios = ({ cx, cy, n = 36, r0 = 300, r1 = 1600, cor = C.preto, sw = 6 }) => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n; return `<line x1="${(cx + r0 * Math.cos(a)).toFixed(1)}" y1="${(cy + r0 * Math.sin(a)).toFixed(1)}" x2="${(cx + r1 * Math.cos(a)).toFixed(1)}" y2="${(cy + r1 * Math.sin(a)).toFixed(1)}" stroke="${cor}" stroke-width="${sw}"/>`; }).join('');
const asterisco = ({ cx, cy, s, cor = C.preto, sw = 18, bracos = 6 }) => Array.from({ length: bracos / 2 }, (_, i) => { const a = (Math.PI * i) / (bracos / 2); return `<line x1="${(cx - s * Math.cos(a)).toFixed(1)}" y1="${(cy - s * Math.sin(a)).toFixed(1)}" x2="${(cx + s * Math.cos(a)).toFixed(1)}" y2="${(cy + s * Math.sin(a)).toFixed(1)}" stroke="${cor}" stroke-width="${sw}" stroke-linecap="butt"/>`; }).join('');
const reticula = ({ id, cor = C.preto, passo = 14, r = 3.2 }) => `<pattern id="${id}" width="${passo}" height="${passo}" patternUnits="userSpaceOnUse"><circle cx="${passo / 2}" cy="${passo / 2}" r="${r}" fill="${cor}"/></pattern>`;
// granulação fina de impressão (acabamento, sutil)
const grao = (op = .07) => `<svg style="position:absolute;inset:0;pointer-events:none;opacity:${op};mix-blend-mode:multiply" width="1920" height="1080"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.4 0"/></filter><rect width="1920" height="1080" filter="url(#g)"/></svg>`;

module.exports = { C, aneis, contagem, onda, estrela, raios, asterisco, reticula, grao };

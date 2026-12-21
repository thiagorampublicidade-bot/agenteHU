// Motor de spray (navegador / canvas). Simula a lata percorrendo cada traço do lettering:
//   1 núcleo do pigmento   — sobreposição de jatos (dabs) que satura no centro do traço
//   2 bordas pulverizadas  — a transição do jato é quebrada por grão estocástico (sem desfoque uniforme)
//   3 overspray            — microgotículas em torno do traço, densidade cai com a distância
//   4 respingos            — poucas gotas isoladas, localizadas
//   5 escorridos           — opcionais, saem de pontos de acúmulo e descem por gravidade
// Sem sombra, contorno, brilho ou relevo. Tudo é determinístico (sementes fixas): o mesmo progresso
// gera sempre o mesmo quadro. pintar(canvas, spec, progresso) desenha a escrita até `progresso` (0–1).
(function (raiz) {
  const rng = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gauss = (g) => { let u = 0, v = 0; while (!u) u = g(); while (!v) v = g(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); };
  const ruido1 = (g, n = 64) => { const T = Array.from({ length: n }, g); return (x) => { const i = Math.floor(x), f = x - i, a = T[((i % n) + n) % n], b = T[(((i + 1) % n) + n) % n], s = f * f * (3 - 2 * f); return a + (b - a) * s; }; };
  const hash = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
  const ESCRITA = .86; // fração do tempo para escrever; o restante é dos escorridos

  // Prepara os eventos de tinta (uma vez por spec). Cada evento tem um instante t (0–1).
  function preparar(spec) {
    const N = spec.params, E = spec.escala || 2, g = rng(spec.seed || 1), pr = ruido1(rng((spec.seed || 1) + 9));
    const R = spec.caixa * N.espessura / 2 * E; // raio do traço em px do canvas
    const tracos = spec.tracos.map((t) => t.map(([x, y]) => [x * E, y * E]));
    const comp = tracos.map((t) => { let L = 0; for (let i = 1; i < t.length; i++) L += Math.hypot(t[i][0] - t[i - 1][0], t[i][1] - t[i - 1][1]); return L; });
    const pausa = 1.4 * R; // a lata "levanta" entre traços: custa tempo como se fosse comprimento
    const total = comp.reduce((a, b) => a + b, 0) + pausa * (tracos.length - 1);
    const dabs = [], gotas = [], amostras = []; let acum = 0;
    tracos.forEach((t, ti) => {
      const L = comp[ti]; let s = 0, prox = 0; const ds = L < R * 1.5 ? Math.max(.5, L / 8) : R * .16;
      for (let i = 1; i < t.length; i++) {
        const [ax, ay] = t[i - 1], [bx, by] = t[i]; const seg = Math.hypot(bx - ax, by - ay); if (!seg) continue;
        while (prox <= s + seg) {
          const u = (prox - s) / seg, x = ax + (bx - ax) * u, y = ay + (by - ay) * u, sl = prox;
          const ponto = L < R * 1.5; // ponto/vírgula curtos: jato parado, cheio
          const inicio = ponto ? 1 : Math.min(1, sl / (R * 1.1)), fim = ponto ? 1 : Math.min(1, (L - sl) / (R * 1.6));
          const p = (1 - N.pressaoVar * pr((acum + sl) / (R * 5))) * (.72 + .28 * inicio);
          const rf = (.86 + .14 * Math.min(inicio * 1.4, 1)) * (.72 + .28 * fim) * (1 + (pr((acum + sl) / (R * 3) + 30) - .5) * .12);
          const tt = ESCRITA * (acum + sl) / total;
          dabs.push([tt, x, y, R * rf * 1.1, .2 * p]);
          amostras.push([tt, x, y, (bx - ax) / seg, (by - ay) / seg, p, ti, sl / L]);
          // overspray: acompanha o traço, cai com a distância
          const n = N.over * p * (.6 + g() * .8); for (let k = 0; k < n; k++) {
            const d = R * (.92 + Math.abs(gauss(g)) * N.dispersao * .85), a = g() * 6.2832;
            const queda = Math.exp(-(d - R) / (R * Math.max(.35, N.dispersao)));
            gotas.push([tt, x + Math.cos(a) * d, y + Math.sin(a) * d, (.35 + Math.pow(g(), 3) * 1.1) * E, (.25 + .65 * g()) * queda * p]);
          }
          prox += ds;
        }
        s += seg;
      }
      acum += L + pausa;
    });
    // respingos: poucos, no fim dos traços (a lata acelera ao sair) — nunca à frente da escrita
    const resp = [];
    for (let i = 0; i < N.respingos; i++) {
      const cand = amostras.filter((a) => a[7] > .86); const a = cand[Math.floor(g() * cand.length)] || amostras[0];
      const ang = g() * 6.2832, d = R * (1.5 + g() * 2.4), r = (1.1 + g() * 2.2) * E;
      resp.push([a[0], a[1] + Math.cos(ang) * d, a[2] + Math.sin(ang) * d, r, .95]);
      const sat = 1 + Math.floor(g() * 3); for (let k = 0; k < sat; k++) resp.push([a[0], a[1] + Math.cos(ang) * (d + r * (2 + g() * 4)), a[2] + Math.sin(ang) * (d + r * (2 + g() * 4)), r * (.25 + g() * .35), .9]);
    }
    // escorridos: saem da parte de baixo de trechos quase horizontais (onde a tinta acumula), descem na vertical
    const esc = [];
    if (N.escorridos) {
      const sem = new Set(spec.semGota || []); const cand = amostras.filter((a) => !sem.has(a[6]) && Math.abs(a[4]) < .45 && a[7] > .2 && a[7] < .85).sort((a, b) => b[2] - a[2]);
      const usados = [];
      for (const a of cand) { if (esc.length >= N.escorridos) break; if (usados.some((x) => Math.abs(x - a[1]) < R * 8)) continue; if (g() < .5) continue;
        usados.push(a[1]); esc.push({ x: a[1] + (g() - .5) * R * .4, y: a[2] + R * .62, L: R * (1.2 + g() * 1.6), w: R * (.34 + g() * .14), t0: ESCRITA + g() * .04 }); }
    }
    return { R, E, dabs, gotas, resp, esc, larg: Math.ceil(spec.largura * E), alt: Math.ceil(spec.altura * E) };
  }

  const memo = new WeakMap();
  function pintar(canvas, spec, progresso = 1) {
    let P = memo.get(spec); if (!P) { P = preparar(spec); memo.set(spec, P); }
    canvas.width = P.larg; canvas.height = P.alt;
    const m = document.createElement('canvas'); m.width = P.larg; m.height = P.alt; const c = m.getContext('2d');
    // 1 núcleo: jatos acumulados (gradiente radial: centro denso, borda que se dissolve)
    for (const [t, x, y, r, a] of P.dabs) { if (t > progresso) break;
      const gr = c.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(.62, `rgba(255,255,255,${a})`);
      gr.addColorStop(.82, `rgba(255,255,255,${a * .3})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
    // 5 escorridos (crescem depois da escrita)
    for (const d of P.esc) { const f = Math.max(0, Math.min(1, (progresso - d.t0) / (1 - d.t0))); if (!f) continue;
      const L = d.L * (1 - Math.pow(1 - f, 2)), w = d.w, dx = (hash(d.x | 0, 7) - .5) * w * .8, x1 = d.x + dx;
      c.fillStyle = 'rgba(255,255,255,.97)'; c.beginPath();
      c.moveTo(d.x - w * 1.9, d.y - w * 1.6);
      c.bezierCurveTo(d.x - w * 1.2, d.y - w * .2, d.x - w * .45, d.y + w * .4, d.x - w * .4 + dx * .3, d.y + L * .35);
      c.bezierCurveTo(x1 - w * .3, d.y + L * .7, x1 - w * .34, d.y + L * .9, x1 - w * .42, d.y + L);
      c.arc(x1, d.y + L, w * .5, Math.PI, 0, true);
      c.bezierCurveTo(x1 + w * .34, d.y + L * .9, x1 + w * .3, d.y + L * .7, d.x + w * .4 + dx * .3, d.y + L * .35);
      c.bezierCurveTo(d.x + w * .45, d.y + w * .4, d.x + w * 1.2, d.y - w * .2, d.x + w * 1.9, d.y - w * 1.6); c.fill(); }
    // 2 bordas pulverizadas + textura do pigmento (passo por pixel, grão fixo)
    const img = c.getImageData(0, 0, P.larg, P.alt), D = img.data, k = spec.params.borda;
    const den = ruido1(rng((spec.seed || 1) + 3), 97);
    for (let y = 0; y < P.alt; y++) for (let x = 0; x < P.larg; x++) {
      const i = (y * P.larg + x) * 4 + 3; let a = D[i] / 255; if (!a) continue;
      a = Math.min(1, Math.max(0, (a - .06) / .8)); // núcleo mais definido: a transição fica estreita
      if (a < .985) { const n = hash(x, y); a = Math.max(0, Math.min(1, (a - n * k) / (1 - k))); }
      a *= .95 + .05 * den(x * .011 + y * .007);
      D[i] = a * 255;
    }
    c.putImageData(img, 0, 0);
    // 3 overspray e 4 respingos (por cima, já com a forma final das gotas)
    c.fillStyle = '#fff';
    for (const [t, x, y, r, a] of P.gotas) { if (t > progresso) break; c.globalAlpha = Math.min(1, a); c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
    for (const [t, x, y, r, a] of P.resp) { if (t > progresso) continue; c.globalAlpha = a; c.beginPath(); c.ellipse(x, y, r, r * (.8 + hash(x | 0, y | 0) * .3), hash(y | 0, x | 0) * 3, 0, 6.2832); c.fill(); }
    c.globalAlpha = 1;
    // cor: a máscara recorta a tinta
    const ctx = canvas.getContext('2d'); ctx.clearRect(0, 0, P.larg, P.alt); ctx.fillStyle = spec.cor; ctx.fillRect(0, 0, P.larg, P.alt);
    ctx.globalCompositeOperation = 'destination-in'; ctx.drawImage(m, 0, 0); ctx.globalCompositeOperation = 'source-over';
  }
  const api = { pintar, preparar, ESCRITA };
  if (typeof module !== 'undefined') module.exports = api; else raiz.SPRAY = api;
})(this);

/* ---------- EFFETS VISUELS RÉUTILISABLES (méga, évolutions, explosions) ---------- */
let SCH = []; // brûlures au sol

function vScorch(x, y, r, L = 4, c = '255,120,40') {
  if (LQ) return;
  if (SCH.length > 40) SCH.shift();
  SCH.push({ x, y, r, l: L, m: L, c, s: R() * TAU });
}
function tickScorch(dt) {
  for (const s of SCH) s.l -= dt;
  SCH = SCH.filter(s => s.l > 0);
}
function drawScorch() {
  for (const s of SCH) {
    const a = Math.min(1, (s.l / s.m) * 2),
      g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
    g.addColorStop(0, `rgba(0,0,0,${0.6 * a})`);
    g.addColorStop(0.65, `rgba(12,2,4,${0.35 * a})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, TAU);
    ctx.fill();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 7; i++) {
      const an = s.s + i * 0.9,
        rr = s.r * (0.2 + ((i * 37) % 55) / 100);
      ctx.fillStyle = `rgba(${s.c},${0.55 * a * (0.5 + 0.5 * Math.sin(time * 6 + s.s + i))})`;
      ctx.fillRect(s.x + Math.cos(an) * rr - 1.5, s.y + Math.sin(an) * rr - 1.5, 3, 3);
    }
    ctx.globalCompositeOperation = 'source-over';
  }
}
// cible au sol qui se resserre avant un impact
function reticle(r, k, col) {
  const rr = r * (1.25 - 0.45 * k);
  ctx.strokeStyle = col;
  ctx.lineWidth = 2;
  ctx.save();
  ctx.rotate(time * 3);
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 2);
    ctx.beginPath();
    ctx.arc(0, 0, rr, -0.45, 0.45);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(rr + 4, 0);
    ctx.lineTo(rr + 14, 0);
    ctx.stroke();
  }
  ctx.restore();
  ctx.globalAlpha *= 0.05 + 0.04 * Math.sin(time * 24);
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.arc(0, 0, rr, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 1;
}
// colonne de feu ou de lumière qui jaillit du sol
function vColumn(x, y, h, w, c1, c2, L = 0.7) {
  fxv({
    x,
    y,
    l: L,
    m: L,
    fa: false,
    nog: 1,
    d: (v, k) => {
      ctx.globalCompositeOperation = 'lighter';
      const ww = w * (1 - k * 0.5),
        hh = h * (1 - k * 0.3) * Math.min(1, k * 6 + 0.25),
        g = ctx.createLinearGradient(0, 0, 0, -hh);
      g.addColorStop(0, c1);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 1 - k;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-ww, 0);
      ctx.quadraticCurveTo(-ww * 0.3, -hh * 0.5, 0, -hh);
      ctx.quadraticCurveTo(ww * 0.3, -hh * 0.5, ww, 0);
      ctx.fill();
      ctx.fillStyle = c2;
      ctx.beginPath();
      ctx.moveTo(-ww * 0.35, 0);
      ctx.quadraticCurveTo(0, -hh * 0.45, ww * 0.35, 0);
      ctx.fill();
    }
  });
}
function vEmbers(x, y, n, cs = ['#ffb020', '#ff6a3d']) {
  if (LQ || FX.length > 600) return;
  for (let i = 0; i < n; i++) {
    const a = R() * TAU,
      s = rnd(40, 220);
    FX.push({
      k: 'f',
      x: x + rnd(-20, 20),
      y: y + rnd(-20, 20),
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - rnd(80, 220),
      l: rnd(0.5, 1.1),
      m: 1.1,
      s: rnd(2, 5),
      c: cs[i % cs.length]
    });
  }
}
function vShock(x, y, r, col) {
  RG.push({ x, y, r: 8, v: r * 3, l: 0.35, m: 0.35, s: 2.4, c: col });
  RG.push({ x, y, r: 4, v: r * 1.8, l: 0.5, m: 0.5, s: 1, c: '#ffffff' });
}
// silhouette du bombardier (Tapis de feu)
function bomberPath() {
  pth([
    [60, 0],
    [12, -14],
    [-18, -72],
    [-34, -72],
    [-24, -12],
    [-44, -10],
    [-52, -26],
    [-60, -26],
    [-55, 0],
    [-60, 26],
    [-52, 26],
    [-44, 10],
    [-24, 12],
    [-34, 72],
    [-18, 72],
    [12, 14]
  ]);
  ctx.closePath();
}
// rocher irrégulier (astéroïdes)
const rockPts = n => Array.from({ length: n }, (_, i) => [(i / n) * TAU, rnd(0.7, 1.05)]);
function rockPath(P0, r) {
  ctx.beginPath();
  P0.forEach(([a, q], i) => (i ? ctx.lineTo : ctx.moveTo).call(ctx, Math.cos(a) * r * q, Math.sin(a) * r * q));
  ctx.closePath();
}

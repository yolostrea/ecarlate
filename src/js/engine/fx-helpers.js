/* ---------- SIGNATURES VISUELLES ---------- */
let VX = [],
  SGC = {};
const fxv = o => {
  if (VX.length < 160) VX.push(Object.assign({ x: P.x, y: P.y, l: 0.6, m: 0.6 }, o));
};
const alive = r => E.filter(e => !e.dead && !e.gh && hyp(e.x - P.x, e.y - P.y) < r);
const pickE = (n, r = 700) => {
  const a = alive(r);
  for (let i = a.length - 1; i > 0; i--) {
    const j = (R() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
};
const hitR = (x, y, r, d) => {
  for (const e of E) if (!e.dead && hyp(e.x - x, e.y - y) < r + e.r) hitE(e, d, true, e.x - x, e.y - y, true);
};
const hitL = (x1, y1, x2, y2, w, d) => {
  for (const e of E)
    if (!e.dead && sgd(e.x, e.y, x1, y1, x2, y2) < (w + e.r) ** 2) hitE(e, d, true, undefined, undefined, true);
};
const strong = (r = 800) => {
  let b = null;
  for (const e of alive(r)) if (!b || e.hp > b.hp) b = e;
  return b;
};
const pth = p => {
  ctx.beginPath();
  p.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
};
const starP = (n, r1, r2, o = 0) => {
  ctx.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const a = o + (i * Math.PI) / n,
      r = i % 2 ? r2 : r1;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
};
const zig = (x1, y1, x2, y2, n, amp) => {
  ctx.moveTo(x1, y1);
  for (let i = 1; i < n; i++) {
    const t = i / n;
    ctx.lineTo(x1 + (x2 - x1) * t + rnd(-amp, amp), y1 + (y2 - y1) * t + rnd(-amp, amp));
  }
  ctx.lineTo(x2, y2);
};
const onP = v => ctx.translate(P.x - v.x, P.y - v.y);
const fx1 = (v, f) => {
  if (v.l < 0.03 && !v.done) {
    v.done = 1;
    f(v);
  }
};
const ghostShip = (c, s) =>
  drawShip(ctx, { f: 'rgba(255,255,255,.2)', s: c, k: '#fff', sh: (SKN[runSkin] || SKN.ecarlate).sh });
const crk = (r, n, o) =>
  Array.from({ length: n }, (_, i) => {
    const a = o + (i * TAU) / n,
      p = [[0, 0]];
    let d = 0;
    while (d < r) {
      d += rnd(25, 45);
      const b = a + rnd(-0.22, 0.22);
      p.push([Math.cos(b) * d, Math.sin(b) * d]);
    }
    return p;
  });
function slam(x, y, r, d) {
  hitR(x, y, r, d);
  shake = Math.max(shake, 14);
  sfx('boom');
  debris(x, y, Math.min(14, (r / 20) | 0), r * 0.3, ['#3a2a28', '#ff2340']);
  vScorch(x, y, r * 0.6, 3, '255,35,64');
  vShock(x, y, r, '#ff2340');
  const C = crk(r, 8, R() * TAU);
  fxv({
    x,
    y,
    l: 0.9,
    m: 0.9,
    C,
    d: (v, k) => {
      ctx.strokeStyle = `rgba(255,35,64,${1 - k})`;
      ctx.lineWidth = 3;
      for (const c of v.C) {
        pth(c);
        ctx.stroke();
      }
      ctx.strokeStyle = `rgba(246,241,238,${1 - k})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, r * Math.min(1, k * 3), 0, TAU);
      ctx.stroke();
    }
  });
}
function sword(x, y, sc, d, L = 0.9) {
  fxv({
    x,
    y,
    l: L,
    m: L,
    fa: false,
    d: (v, k) => {
      const t0 = 1 - 0.35 / L;
      if (k < t0) {
        ctx.strokeStyle = `rgba(255,211,107,${((time * 16) | 0) % 2 ? 1 : 0.4})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 50 * sc, 0, TAU);
        ctx.stroke();
        return;
      }
      const t = Math.min(1, (k - t0) / 0.12),
        yy = -600 * (1 - t);
      ctx.scale(sc, sc);
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = 'rgba(255,230,170,.95)';
      pth([
        [-10, yy - 170],
        [10, yy - 170],
        [12, yy],
        [0, yy + 32],
        [-12, yy]
      ]);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(-36, yy - 160, 72, 10);
      ctx.fillStyle = 'rgba(255,35,64,.9)';
      ctx.fillRect(-4, yy - 200, 8, 30);
    },
    u: v => {
      if (v.l < 0.22 && !v.done) {
        v.done = 1;
        hitR(v.x, v.y, 90 * sc, d);
        explode(v.x, v.y, 75 * sc, d * 0.3);
        RG.push({ x: v.x, y: v.y, r: 10, v: 500 * sc, l: 0.4, m: 0.4, s: 1.6, c: '#ffd36b' });
        vColumn(v.x, v.y, 520 * sc, 26 * sc, 'rgba(255,211,107,.85)', 'rgba(255,255,240,.95)', 0.6);
        vScorch(v.x, v.y, 70 * sc, 3, '255,211,107');
        vEmbers(v.x, v.y, 8, ['#ffd36b', '#ffffff']);
        shake = Math.max(shake, 10 * sc);
      }
    }
  });
}

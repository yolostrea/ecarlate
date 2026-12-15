/* ---------- RENDU ---------- */
function toWorld() {
  const z = Z * (1 + zp);
  ctx.setTransform(DPR * z, 0, 0, DPR * z, DPR * (W / 2 - cam.x * z + shx), DPR * (H / 2 - cam.y * z + shy));
}
const DUST = Array.from({ length: 170 }, () => ({
  x: R() * 4000,
  y: R() * 4000,
  z: rnd(0.15, 0.6),
  s: rnd(0.6, 2.2),
  a: rnd(0.08, 0.35),
  w: R() < 0.25
}));
function debris(x, y, n, r, cs) {
  if (LQ) n = (n / 3) | 0;
  for (let i = 0; i < n; i++) {
    const a = R() * TAU,
      s = rnd(60, 400);
    FX.push({
      k: 'd',
      x: x + Math.cos(a) * r * 0.4,
      y: y + Math.sin(a) * r * 0.4,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s,
      l: rnd(0.4, 0.9),
      m: 0.9,
      s: rnd(2.5, 6.5),
      c: cs ? cs[(R() * 2) | 0] : R() < 0.5 ? WHITE : RED,
      dr: 2.6,
      r: R() * TAU,
      w: rnd(-14, 14)
    });
  }
}
function ngon6(x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 6 + time;
    ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.stroke();
}
function poly(pts, fill = true) {
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.closePath();
  if (fill) ctx.fill();
  ctx.stroke();
}
function ngon(n, r, fill = true) {
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const a = (i * TAU) / n;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  if (fill) ctx.fill();
  ctx.stroke();
}
const SHIP = [
  [17, 0],
  [-11, 11],
  [-6, 0],
  [-11, -11]
];
function wp(x, y) {
  let dx = 0,
    dy = 0;
  for (const r of WS) {
    const ex = x - r.x,
      ey = y - r.y,
      d = Math.sqrt(ex * ex + ey * ey) || 1,
      u = (d - r.r) / 55;
    if (u > -3 && u < 3) {
      const k = Math.exp(-u * u) * r.s * 24 * (r.l / r.m);
      dx += (ex / d) * k;
      dy += (ey / d) * k;
    }
  }
  for (const h of WH2) {
    const ex = h.x - x,
      ey = h.y - y,
      d = Math.sqrt(ex * ex + ey * ey) || 1,
      k = Math.min(d * 0.6, 120 * Math.exp(-d / 200));
    dx += (ex / d) * k;
    dy += (ey / d) * k;
  }
  if (boss) {
    const ex = boss.x - x,
      ey = boss.y - y,
      d = Math.sqrt(ex * ex + ey * ey) || 1,
      k = Math.min(d * 0.5, 95 * Math.exp(-d / 320));
    dx += (ex / d) * k;
    dy += (ey / d) * k;
  }
  return [x + dx, y + dy];
}
let WS = [],
  WH2 = [];
function grid(x0, x1, y0, y1) {
  WS = RG.filter(r => r.s >= 0.8).slice(-6);
  WH2 = HO.slice(-4);
  const g = 64;
  x0 = Math.max(0, Math.floor(x0 / g) * g);
  y0 = Math.max(0, Math.floor(y0 / g) * g);
  x1 = Math.min(WW, x1);
  y1 = Math.min(WH, y1);
  const warp = !LQ && (WS.length > 0 || boss || WH2.length),
    pm = new Path2D(),
    pM = new Path2D();
  for (let x = x0; x <= x1; x += g) {
    const q = x % 256 ? pm : pM;
    if (!warp) {
      q.moveTo(x, y0);
      q.lineTo(x, y1);
      continue;
    }
    for (let y = y0; y <= y1 + 31; y += 32) {
      const w = wp(x, Math.min(y, y1));
      y === y0 ? q.moveTo(w[0], w[1]) : q.lineTo(w[0], w[1]);
    }
  }
  for (let y = y0; y <= y1; y += g) {
    const q = y % 256 ? pm : pM;
    if (!warp) {
      q.moveTo(x0, y);
      q.lineTo(x1, y);
      continue;
    }
    for (let x = x0; x <= x1 + 31; x += 32) {
      const w = wp(Math.min(x, x1), y);
      x === x0 ? q.moveTo(w[0], w[1]) : q.lineTo(w[0], w[1]);
    }
  }
  ctx.lineWidth = 1;
  ctx.strokeStyle = `rgba(160,20,44,${0.17 + pulse * 0.18})`;
  ctx.stroke(pm);
  ctx.lineWidth = 1.7;
  ctx.strokeStyle = `rgba(210,30,60,${0.3 + pulse * 0.32})`;
  ctx.stroke(pM);
  ctx.fillStyle = `rgba(255,80,100,${0.35 + pulse * 0.4})`;
  for (let x = Math.ceil(x0 / 256) * 256; x <= x1; x += 256)
    for (let y = Math.ceil(y0 / 256) * 256; y <= y1; y += 256) {
      const w = warp ? wp(x, y) : [x, y];
      ctx.fillRect(w[0] - 2, w[1] - 2, 4, 4);
    }
}
function drawEnemy(e) {
  const fl = e.fl > 0,
    frz = e.frz > 0,
    col = fl || frz || e.slow > 0 ? '#fff' : RED,
    sc = e.sp * (1 + Math.max(0, e.fl) * 3);
  ctx.save();
  ctx.translate(e.x, e.y);
  ctx.scale(sc, sc);
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = col;
  ctx.fillStyle = fl ? '#fff' : frz ? '#3b3a44' : '#26060e';
  switch (e.type) {
    case 'dard':
      ctx.rotate(Math.atan2(e.vy, e.vx));
      poly([
        [15, 0],
        [0, 9],
        [-10, 0],
        [0, -9]
      ]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.lineTo(15, 0);
      ctx.stroke();
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(2, 0, 2.6, 0, TAU);
      ctx.fill();
      break;
    case 'coffre': {
      ctx.rotate(Math.sin(e.t * 3) * 0.2);
      ctx.fillStyle = fl ? '#fff' : '#8a6a1c';
      ctx.strokeStyle = '#ffd36b';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-14, -11, 28, 22);
      ctx.strokeRect(-14, -11, 28, 22);
      ctx.beginPath();
      ctx.moveTo(-14, -3);
      ctx.lineTo(14, -3);
      ctx.stroke();
      ctx.fillStyle = '#fff6d0';
      ctx.fillRect(-3, -6, 6, 7);
      break;
    }
    case 'larve': {
      ctx.rotate(Math.atan2(e.vy, e.vx));
      ctx.fillStyle = fl ? '#fff' : '#c9c3be';
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(-i * 6, Math.sin(e.t * 12 + i) * 2, 5 - i * 0.6, 0, TAU);
        ctx.fill();
      }
      break;
    }
    case 'garde':
      ctx.rotate(Math.atan2(e.vy, e.vx));
      poly([
        [12, 0],
        [-7, 8],
        [-3, 0],
        [-7, -8]
      ]);
      ctx.fillStyle = WHITE;
      ctx.fillRect(-1.5, -1.5, 3, 3);
      break;
    case 'ombre':
      ctx.rotate(Math.atan2(P.y - e.y, P.x - e.x));
      ctx.scale(1.3, 1.3);
      drawShip(ctx, {
        f: fl ? '#fff' : '#000',
        s: 'rgba(246,241,238,.75)',
        k: RED,
        sh: (SKN[runSkin] || SKN.ecarlate).sh
      });
      break;
    case 'essaim':
      ctx.rotate(Math.atan2(e.vy, e.vx));
      ctx.strokeStyle = '#fff';
      poly([
        [10, 0],
        [-6, 6],
        [-3, 0],
        [-6, -6]
      ]);
      ctx.fillStyle = RED;
      ctx.fillRect(-1, -1.2, 4, 2.4);
      break;
    case 'brute': {
      ctx.rotate(e.t * 0.6);
      ngon(6, e.r);
      ctx.lineWidth = 1.5;
      ctx.rotate(-e.t * 1.4);
      ngon(6, e.r * 0.6, false);
      const k = 1 - e.hp / e.mhp;
      ctx.fillStyle = `rgba(255,${(70 + 150 * k) | 0},${(90 + 130 * k) | 0},${0.55 + pulse * 0.4})`;
      ctx.beginPath();
      ctx.arc(0, 0, 5 + k * 6, 0, TAU);
      ctx.fill();
      if (k > 0.4) {
        ctx.strokeStyle = 'rgba(255,255,255,.65)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-e.r * 0.8, 2);
        ctx.lineTo(-4, -3);
        ctx.lineTo(3, 5);
        ctx.lineTo(e.r * 0.7, -4);
        ctx.stroke();
      }
      break;
    }
    case 'tireur': {
      ctx.rotate(e.t * 1.4);
      ngon(4, e.r * 1.15);
      ctx.lineWidth = 1;
      ngon(4, e.r * 0.7, false);
      const c = cl(e.cd < 0.5 ? 1 - e.cd / 0.5 : 0, 0, 1);
      ctx.fillStyle = `rgba(255,255,255,${0.25 + c * 0.75})`;
      ctx.beginPath();
      ctx.arc(0, 0, 3.5 + c * 4, 0, TAU);
      ctx.fill();
      if (c > 0) {
        ctx.strokeStyle = `rgba(255,255,255,${c})`;
        ctx.beginPath();
        ctx.arc(0, 0, e.r * 2.2 * (1 - c) + 6, 0, TAU);
        ctx.stroke();
      }
      break;
    }
    case 'lance': {
      ctx.rotate(e.st === 1 || e.st === 2 ? Math.atan2(e.ay, e.ax) : Math.atan2(e.vy, e.vx));
      if (e.st === 1) {
        const j = (1 - e.s / 0.7) * 2.5;
        ctx.translate(rnd(-j, j), rnd(-j, j));
      }
      poly([
        [19, 0],
        [-10, 11],
        [-4, 0],
        [-10, -11]
      ]);
      ctx.fillStyle = '#fff';
      ctx.fillRect(-2, -1.5, e.st === 1 ? 14 : 8, 3);
      break;
    }
    case 'kamikaze': {
      if (e.st === 1 && ((time * 20) | 0) % 2) ctx.fillStyle = '#fff';
      ctx.rotate(e.t * 4);
      ctx.beginPath();
      for (let i = 0; i < 12; i++) {
        const a = (i * TAU) / 12,
          rr = i % 2 ? e.r * 0.6 : e.r * 1.15;
        ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'spectre': {
      ctx.globalAlpha = e.gh ? 0.22 : 1;
      ctx.rotate(Math.atan2(e.vy, e.vx));
      ctx.beginPath();
      ctx.arc(4, 0, e.r * 0.8, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(-e.r, e.r * 0.6);
      ctx.lineTo(-e.r * 0.5, 0);
      ctx.lineTo(-e.r, -e.r * 0.6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.fillRect(2, -4, 3, 3);
      ctx.fillRect(2, 2, 3, 3);
      ctx.globalAlpha = 1;
      break;
    }
    case 'sentinelle':
      ctx.rotate(e.t * 2);
      ctx.beginPath();
      ctx.arc(0, 0, e.r * 0.7, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-e.r * 1.35, 0);
      ctx.lineTo(-e.r * 0.7, 0);
      ctx.moveTo(e.r * 0.7, 0);
      ctx.lineTo(e.r * 1.35, 0);
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, TAU);
      ctx.fill();
      break;
    case 'gardien':
      ctx.rotate(Math.atan2(P.y - e.y, P.x - e.x));
      ngon(4, e.r * 0.9);
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#fff';
      ctx.beginPath();
      ctx.arc(0, 0, e.r * 1.25, -0.9, 0.9);
      ctx.stroke();
      break;
    case 'nid': {
      const q = 1 + Math.sin(e.t * 3) * 0.06;
      ctx.scale(q, q);
      ctx.beginPath();
      for (let i = 0; i < 9; i++) {
        const a = (i * TAU) / 9,
          rr = e.r * (0.85 + Math.sin(i * 2.3 + e.t) * 0.15);
        ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = RED;
      for (let i = 0; i < 3; i++) {
        const a = (i * TAU) / 3 + e.t;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * e.r * 0.4, Math.sin(a) * e.r * 0.4, 3.5, 0, TAU);
        ctx.fill();
      }
      break;
    }
    case 'sniper':
      ctx.rotate(e.st === 1 ? Math.atan2(e.ay, e.ax) : Math.atan2(e.vy, e.vx));
      poly([
        [20, 0],
        [-8, 7],
        [-12, 0],
        [-8, -7]
      ]);
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(10, 0, 2.5, 0, TAU);
      ctx.fill();
      break;
    case 'boss': {
      if (e.bk && e.bk !== 'mono') {
        drawBossK(e, fl);
        break;
      }
      const rage = e.hp < e.mhp * 0.5;
      ctx.save();
      ctx.rotate(-e.a * 0.5);
      ctx.setLineDash([14, 18]);
      ctx.lineWidth = 2;
      ctx.strokeStyle = rage ? RED : 'rgba(246,241,238,.5)';
      ctx.beginPath();
      ctx.arc(0, 0, e.r + 34 + pulse * 6, 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      ctx.save();
      ctx.lineWidth = 4;
      ctx.fillStyle = fl ? '#fff' : '#16030a';
      ctx.rotate(e.a);
      ngon(8, e.r);
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8 + TAU / 16;
        ctx.moveTo(Math.cos(a) * e.r * 0.95, Math.sin(a) * e.r * 0.95);
        ctx.lineTo(
          Math.cos(a) * (e.r + 16 + (rage ? pulse * 8 : 0)),
          Math.sin(a) * (e.r + 16 + (rage ? pulse * 8 : 0))
        );
      }
      ctx.stroke();
      ctx.rotate(-e.a * 2.4);
      ctx.strokeStyle = WHITE;
      ctx.lineWidth = 2;
      ngon(3, e.r * 0.58, false);
      ctx.rotate(e.a * 1.4);
      ngon(3, e.r * 0.42, false);
      ctx.restore();
      const ex = P.x - e.x,
        ey = P.y - e.y,
        ed = hyp(ex, ey) || 1;
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, TAU);
      ctx.fill();
      ctx.fillStyle = rage ? RED : WHITE;
      ctx.beginPath();
      ctx.arc((ex / ed) * 7, (ey / ed) * 7, Math.max(1, 7 + pulse * 5 + (rage ? Math.sin(e.t * 20) * 2 : 0)), 0, TAU);
      ctx.fill();
      break;
    }
  }
  ctx.restore();
  if (e.gd > 0) {
    ctx.strokeStyle = 'rgba(255,255,255,.65)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r + 5, 0, TAU);
    ctx.stroke();
  }
  if (e.el) {
    ctx.save();
    ctx.setLineDash([4, 5]);
    ctx.lineDashOffset = time * 30;
    ctx.strokeStyle =
      { rap: '#9fd3ff', bli: '#c9c3be', exp: '#ffb020', inv: '#8fe01f' }[e.af] || 'rgba(255,255,255,.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r * e.sp + 7, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }
  if (e.mk > 0) {
    ctx.strokeStyle = 'rgba(255,255,255,.75)';
    ctx.lineWidth = 1;
    ctx.strokeRect(e.x - 3, e.y - e.r - 18, 6, 6);
  }
  if (e.psn > 0) {
    ctx.fillStyle = 'rgba(246,241,238,.8)';
    for (let i = 0; i < Math.min(e.psn, 5); i++) ctx.fillRect(e.x - e.r + i * 5, e.y + e.r + 5, 3, 3);
  }
  if (e.type !== 'boss' && e.type !== 'essaim' && e.hp < e.mhp) {
    ctx.fillStyle = 'rgba(246,241,238,.15)';
    ctx.fillRect(e.x - e.r, e.y - e.r - 9, e.r * 2, 2.5);
    ctx.fillStyle = RED;
    ctx.fillRect(e.x - e.r, e.y - e.r - 9, e.r * 2 * Math.max(0, e.hp / e.mhp), 2.5);
  }
}
function render() {
  const shk = shake * (PF.opt.shake ? 1 : 0);
  shx = (R() - 0.5) * shk;
  shy = (R() - 0.5) * shk;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#07040a';
  ctx.fillRect(0, 0, cv.width, cv.height);
  for (let di = 0; di < DUST.length; di += LQ ? 3 : 1) {
    const d = DUST[di];
    const x = ((((d.x - cam.x * d.z * Z) % W) + W) % W) * DPR,
      y = ((((d.y - cam.y * d.z * Z) % H) + H) % H) * DPR,
      sz = d.s * DPR * (d.w ? 1 + pulse * 0.8 : 1);
    ctx.fillStyle = d.w ? `rgba(246,241,238,${d.a + pulse * 0.2})` : `rgba(255,35,64,${d.a})`;
    ctx.fillRect(x, y, sz, sz);
  }
  toWorld();
  const vw = W / 2 / Z + 80,
    vh = H / 2 / Z + 80;
  if (!LQ) {
    const lg = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, 560);
    lg.addColorStop(0, `rgba(150,16,40,${0.13 + pulse * 0.08})`);
    lg.addColorStop(1, 'rgba(150,16,40,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(P.x - 560, P.y - 560, 1120, 1120);
  }
  grid(cam.x - vw, cam.x + vw, cam.y - vh, cam.y + vh);
  if (SANC) {
    const a = Math.min(1, SANC.l, (SANC.m - SANC.l) * 3);
    ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(143,224,31,.08)';
    ctx.beginPath();
    ctx.arc(SANC.x, SANC.y, 110, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(200,255,61,.8)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([8, 8]);
    ctx.lineDashOffset = -time * 30;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(246,241,238,.85)';
    ctx.fillRect(SANC.x - 4, SANC.y - 16, 8, 32);
    ctx.fillRect(SANC.x - 16, SANC.y - 4, 32, 8);
    ctx.globalAlpha = 1;
  }
  if (FG) {
    ctx.beginPath();
    ctx.rect(cam.x - vw - 60, cam.y - vh - 60, (vw + 60) * 2, (vh + 60) * 2);
    ctx.arc(FG.x, FG.y, FG.r, 0, TAU, true);
    ctx.fillStyle = 'rgba(0,0,0,.6)';
    ctx.fill();
    ctx.strokeStyle = `rgba(255,35,64,${0.7 + pulse * 0.3})`;
    ctx.lineWidth = 3 + pulse * 3;
    ctx.beginPath();
    ctx.arc(FG.x, FG.y, FG.r, 0, TAU);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 48; i++) {
      const a = (i * TAU) / 48 + FG.t * 0.15;
      ctx.moveTo(FG.x + Math.cos(a) * FG.r, FG.y + Math.sin(a) * FG.r);
      ctx.lineTo(FG.x + Math.cos(a) * (FG.r + (i % 4 ? 10 : 22)), FG.y + Math.sin(a) * (FG.r + (i % 4 ? 10 : 22)));
    }
    ctx.stroke();
    ctx.setLineDash([4, 14]);
    ctx.lineDashOffset = FG.t * 40;
    ctx.strokeStyle = 'rgba(246,241,238,.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(FG.x, FG.y, FG.r - 10, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.globalCompositeOperation = 'lighter';
  if (!LQ)
    for (let i = 0; i < 4; i++) {
      const ox = i & 1 ? WW : 0,
        oy = i & 2 ? WH : 0,
        a = Math.atan2(WH / 2 - oy, WW / 2 - ox) + Math.sin(time * 0.33 + i * 1.7) * 0.55;
      ctx.strokeStyle = `rgba(255,35,64,${0.05 + pulse * 0.09 + musicI * 0.012})`;
      ctx.lineWidth = 3 + pulse * 5;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + Math.cos(a) * 3400, oy + Math.sin(a) * 3400);
      ctx.stroke();
    }
  ctx.globalCompositeOperation = 'source-over';
  ctx.lineWidth = 3;
  ctx.strokeStyle = `rgba(255,35,64,${0.5 + pulse * 0.5})`;
  ctx.strokeRect(0, 0, WW, WH);
  ctx.lineWidth = 1;
  ctx.strokeStyle = `rgba(255,35,64,${0.2 + pulse * 0.25})`;
  ctx.strokeRect(-10, -10, WW + 20, WH + 20);
  // télégraphes
  ctx.lineCap = 'round';
  for (const m of MK) {
    const k = m.t / m.m,
      big = m.type === 'boss',
      r = (big ? 70 : 13) * (1 + k * 2);
    ctx.strokeStyle = `rgba(255,35,64,${0.95 - k * 0.6})`;
    ctx.lineWidth = big ? 3 : 2;
    ctx.beginPath();
    ctx.arc(m.x, m.y, r, 0, TAU);
    ctx.stroke();
    const c = big ? 24 : 6;
    ctx.beginPath();
    ctx.moveTo(m.x - c, m.y - c);
    ctx.lineTo(m.x + c, m.y + c);
    ctx.moveTo(m.x + c, m.y - c);
    ctx.lineTo(m.x - c, m.y + c);
    ctx.stroke();
  }
  for (const e of E) {
    if (e.type === 'lance' && e.st === 1) {
      ctx.setLineDash([10, 10]);
      ctx.strokeStyle = `rgba(255,35,64,${((time * 16) | 0) % 2 ? 0.9 : 0.35})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(e.x, e.y);
      ctx.lineTo(e.x + e.ax * 420, e.y + e.ay * 420);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (
      e.type === 'boss' &&
      (((!e.bk || e.bk === 'mono' || e.bk === 'hydre') && e.st === 4) || (e.bk === 'reine' && e.st === 5)) &&
      e.s < 0.9
    ) {
      ctx.strokeStyle = `rgba(255,35,64,${0.15 + (e.s / 0.9) * 0.35})`;
      ctx.lineWidth = e.r * 2;
      ctx.beginPath();
      ctx.moveTo(e.x, e.y);
      ctx.lineTo(e.x + e.ax * 600, e.y + e.ay * 600);
      ctx.stroke();
    }
  }
  // éclats d'xp
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = WHITE;
  ctx.beginPath();
  for (const s of SH) {
    const b = 4 + Math.sin(s.t * 7) * 1.2 + (s.v > 1 ? 2 : 0),
      ca = Math.cos(s.t * 2.5),
      sa = Math.sin(s.t * 2.5),
      w = b * 0.6;
    ctx.moveTo(s.x + sa * b, s.y - ca * b);
    ctx.lineTo(s.x + ca * w, s.y + sa * w);
    ctx.lineTo(s.x - sa * b, s.y + ca * b);
    ctx.lineTo(s.x - ca * w, s.y - sa * w);
    ctx.closePath();
  }
  ctx.fill();
  ctx.strokeStyle = 'rgba(246,241,238,.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (const s of SH)
    if (s.vx * s.vx + s.vy * s.vy > 40000) {
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * 0.04, s.y - s.vy * 0.04);
    }
  ctx.stroke();
  ctx.beginPath();
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  if (st !== 'title' && !P.dead && S.aura) {
    const r = auraR(),
      ag = ctx.createRadialGradient(P.x, P.y, r * 0.2, P.x, P.y, r);
    ag.addColorStop(0, 'rgba(255,35,64,0)');
    ag.addColorStop(1, `rgba(255,35,64,${0.1 + pulse * 0.08})`);
    ctx.fillStyle = ag;
    ctx.beginPath();
    ctx.arc(P.x, P.y, r, 0, TAU);
    ctx.fill();
    ctx.setLineDash([6, 10]);
    ctx.lineDashOffset = -time * 40;
    ctx.strokeStyle = 'rgba(255,35,64,.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);
  }
  for (const h of HO) {
    const k = h.perm ? 1.5 : Math.min(1, (h.m - h.l) * 4, h.l * 3);
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(h.x, h.y, Math.max(0, 34 * k + Math.sin(time * 9) * 2 * k), 0, TAU);
    ctx.fill();
    ctx.strokeStyle = RED;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(h.x, h.y, (50 + i * 28) * k, time * (3 - i * 0.5) + i, time * (3 - i * 0.5) + i + 2);
      ctx.stroke();
    }
  }
  drawScorch();
  for (const z of ZN) {
    const a = Math.max(0, Math.min(1, (z.l / z.m) * 2, (z.m - z.l) * 6)),
      r = z.r * S.area;
    ctx.fillStyle = z.c === 'fire' ? `rgba(255,35,64,${0.2 * a})` : `rgba(246,241,238,${0.08 * a})`;
    ctx.beginPath();
    ctx.arc(z.x, z.y, r, 0, TAU);
    ctx.fill();
    if (z.c === 'poison') {
      ctx.setLineDash([5, 7]);
      ctx.strokeStyle = `rgba(246,241,238,${0.35 * a})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  if (S.frostf && !P.dead && st !== 'title') {
    ctx.setLineDash([3, 9]);
    ctx.lineDashOffset = time * 20;
    ctx.strokeStyle = 'rgba(246,241,238,.3)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(P.x, P.y, frR(), 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  for (const k of DEC) {
    const a = 0.4 + Math.abs(Math.sin(time * 8)) * 0.5;
    ctx.save();
    ctx.translate(k.x, k.y);
    ctx.rotate(time * 2);
    ctx.strokeStyle = `rgba(246,241,238,${a})`;
    ctx.lineWidth = 2;
    ctx.fillStyle = 'rgba(255,35,64,.15)';
    poly(SHIP);
    ctx.restore();
    ctx.strokeStyle = RED;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(k.x, k.y, 26, -Math.PI / 2, -Math.PI / 2 + (TAU * k.l) / k.m);
    ctx.stroke();
  }
  for (const t of TU) {
    ctx.fillStyle = '#26060e';
    ctx.strokeStyle = WHITE;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.rect(t.x - 9, t.y - 9, 18, 18);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = RED;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(t.x, t.y);
    ctx.lineTo(t.x + Math.cos(t.a) * 16, t.y + Math.sin(t.a) * 16);
    ctx.stroke();
  }
  for (const a of AR) {
    const k = a.t / a.m,
      r = a.r * S.area;
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = `rgba(255,35,64,${0.9 - k * 0.5})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(a.x, a.y, r * (0.3 + k * 0.7), 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
    if (a.big) {
      ctx.strokeStyle = 'rgba(255,255,255,.9)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(a.x + k * 260, a.y - k * 520);
      ctx.lineTo(a.x + k * 260 + 40, a.y - k * 520 - 80);
      ctx.stroke();
    }
  }
  for (const h of HZ) {
    if (h.t > 0) {
      ctx.setLineDash([8, 8]);
      ctx.strokeStyle = `rgba(255,35,64,${((time * 12) | 0) % 2 ? 0.85 : 0.35})`;
      ctx.lineWidth = 2;
    } else {
      ctx.setLineDash([]);
      ctx.strokeStyle = `rgba(255,35,64,${Math.min(1, h.l)})`;
      ctx.lineWidth = 8;
    }
    ctx.beginPath();
    ctx.moveTo(h.x1, h.y1);
    ctx.lineTo(h.x2, h.y2);
    ctx.stroke();
    if (h.t <= 0) {
      ctx.strokeStyle = `rgba(255,255,255,${Math.min(1, h.l)})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  ctx.setLineDash([]);
  for (const e of E)
    if (e.bk === 'reflet' && e.st === 8 && e.k === 0) {
      const fl = ((time * 14) | 0) % 2;
      ctx.setLineDash([10, 8]);
      ctx.strokeStyle = fl ? '#fff' : 'rgba(255,35,64,.8)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(e.x, e.y);
      ctx.lineTo(P.x, P.y);
      ctx.stroke();
      ctx.setLineDash([]);
      for (const [x, y] of [
        [e.x, e.y],
        [P.x, P.y]
      ]) {
        ctx.beginPath();
        ctx.arc(x, y, 34 + Math.sin(time * 20) * 4, 0, TAU);
        ctx.stroke();
      }
    }
  for (const e of E) {
    if (e.bms) {
      for (const a of e.bms) {
        const x2 = e.x + Math.cos(a) * 760,
          y2 = e.y + Math.sin(a) * 760;
        if (!e.bmOn) {
          ctx.setLineDash([12, 10]);
          ctx.strokeStyle = `rgba(255,35,64,${((time * 12) | 0) % 2 ? 0.9 : 0.4})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(e.x, e.y);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          ctx.strokeStyle = RED;
          ctx.lineWidth = 14 + pulse * 6;
          ctx.beginPath();
          ctx.moveTo(e.x, e.y);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 3;
          ctx.stroke();
        }
      }
    }
    if (e.vul > 0) {
      ctx.setLineDash([6, 6]);
      ctx.lineDashOffset = -time * 60;
      ctx.strokeStyle = `rgba(255,255,255,${((time * 8) | 0) % 2 ? 0.95 : 0.5})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r * 1.5, 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (e.bk === 'archange' && e.st === 9 && e.lx !== undefined) {
      const c = e.s % 1.15,
        lk = c >= 0.75;
      ctx.strokeStyle = `rgba(255,35,64,${lk ? (((time * 20) | 0) % 2 ? 1 : 0.4) : 0.6})`;
      ctx.lineWidth = lk ? 4 : 2;
      ctx.beginPath();
      ctx.arc(e.lx, e.ly, 140, 0, TAU);
      ctx.stroke();
      ctx.fillStyle = `rgba(255,35,64,${lk ? 0.2 : 0.08})`;
      ctx.fill();
    }
  }
  for (const e of E)
    if (e.bk === 'archange' && e.st === 3 && e.s > 0.5 && e.k === 0) {
      const lk = e.s >= 1.2;
      ctx.strokeStyle = `rgba(255,35,64,${lk ? (((time * 20) | 0) % 2 ? 1 : 0.4) : 0.6})`;
      ctx.lineWidth = lk ? 4 : 2;
      ctx.beginPath();
      ctx.arc(e.lx, e.ly, 140, 0, TAU);
      ctx.stroke();
      ctx.fillStyle = `rgba(255,35,64,${lk ? 0.18 : 0.08})`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(e.lx, e.ly, 140 * Math.min(1, (e.s - 0.5) / 1.1), 0, TAU);
      ctx.strokeStyle = 'rgba(246,241,238,.6)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  for (const e of E)
    if (e.type === 'sniper' && e.st === 1) {
      ctx.strokeStyle = e.s < 0.3 ? 'rgba(255,255,255,.9)' : 'rgba(255,35,64,.55)';
      ctx.lineWidth = e.s < 0.3 ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(e.x, e.y);
      ctx.lineTo(e.x + e.ax * 1300, e.y + e.ay * 1300);
      ctx.stroke();
    }
  for (const e of E)
    if (e.type === 'gardien') {
      ctx.setLineDash([4, 8]);
      ctx.strokeStyle = 'rgba(246,241,238,.22)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(e.x, e.y, 170, 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  for (const e of E) drawEnemy(e);
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (const b of EB)
    if (b.eg) {
      const r = 12 + Math.sin(time * 20) * 2;
      ctx.moveTo(b.x + r, b.y);
      ctx.arc(b.x, b.y, r, 0, TAU);
    }
  ctx.stroke();
  // balles joueur
  const BC = bCol();
  ctx.strokeStyle = BC;
  ctx.lineWidth = 6 + S.big * 1.6;
  ctx.beginPath();
  for (const b of B) {
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x - b.vx * 0.028, b.y - b.vy * 0.028);
  }
  ctx.stroke();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2.2 + S.big * 0.6 + (EV.e_mini ? 1.2 : 0);
  ctx.beginPath();
  for (const b of B) {
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x - b.vx * 0.022, b.y - b.vy * 0.022);
  }
  ctx.stroke();
  if (DB.info && !P.dead) {
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255,255,255,.7)';
    ctx.beginPath();
    for (const e of E) {
      ctx.moveTo(e.x + e.r, e.y);
      ctx.arc(e.x, e.y, e.r, 0, TAU);
    }
    for (const b of EB) {
      ctx.moveTo(b.x + 4, b.y);
      ctx.arc(b.x, b.y, 4, 0, TAU);
    }
    ctx.stroke();
    ctx.strokeStyle = RED;
    ctx.beginPath();
    ctx.arc(P.x, P.y, P.r, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([4, 6]);
    ctx.strokeStyle = 'rgba(246,241,238,.35)';
    ctx.beginPath();
    ctx.arc(P.x, P.y, S.mag, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // particules
  const FXA = PF.opt.fxa || 1;
  for (const p of FX) {
    const a = Math.max(0, p.l / p.m) * FXA;
    ctx.globalAlpha = a;
    if (p.k === 'd') {
      ctx.fillStyle = p.c;
      ctx.beginPath();
      for (let q = 0; q < 3; q++) {
        const a = p.r + q * 2.2 + (q === 2 ? 0.4 : 0);
        ctx.lineTo(p.x + Math.cos(a) * p.s, p.y + Math.sin(a) * p.s);
      }
      ctx.fill();
      continue;
    }
    if (p.k === 'f') {
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.s * (1.6 - a * 0.6), 0, TAU);
      ctx.fill();
      continue;
    }
    if (p.k === 'g') {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.a);
      ctx.strokeStyle = RED;
      ctx.lineWidth = 2;
      ctx.fillStyle = 'rgba(255,35,64,.25)';
      poly(SHIP);
      ctx.restore();
      continue;
    }
    ctx.strokeStyle = p.c;
    ctx.lineWidth = p.s;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x - p.vx * 0.035 - 0.5, p.y - p.vy * 0.035);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  for (const r of RG) {
    ctx.globalAlpha = Math.max(0, r.l / r.m) * FXA;
    ctx.strokeStyle = r.c;
    ctx.lineWidth = 1 + r.s * 4 * (r.l / r.m);
    ctx.beginPath();
    ctx.arc(r.x, r.y, r.r, 0, TAU);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  for (const b of BO) {
    const a = b.l / b.m;
    for (const [c, w] of [
      [RED, 5],
      ['#fff', 1.6]
    ]) {
      ctx.strokeStyle = c;
      ctx.lineWidth = w;
      ctx.globalAlpha = a;
      ctx.beginPath();
      for (let i = 0; i < b.p.length; i++) {
        const [x, y] = b.p[i];
        if (!i) {
          ctx.moveTo(x, y);
          continue;
        }
        const [px, py] = b.p[i - 1];
        for (let s = 1; s <= 4; s++) {
          const t = s / 4;
          ctx.lineTo(px + (x - px) * t + (s < 4 ? rnd(-12, 12) : 0), py + (y - py) * t + (s < 4 ? rnd(-12, 12) : 0));
        }
      }
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  for (const v of VX) {
    ctx.save();
    ctx.translate(v.x, v.y);
    ctx.globalAlpha = (v.fa === false ? 1 : Math.min(1, (v.l / v.m) * 2.5)) * (PF.opt.fxa || 1);
    if (v.mg && !v.nog && !LQ) {
      ctx.shadowBlur = 12;
      ctx.shadowColor = mcol(v.mg)[0];
    }
    try {
      v.d(v, 1 - v.l / v.m);
    } catch (err) {}
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  // pouvoirs
  ctx.globalCompositeOperation = 'lighter';
  for (const q of SL) {
    const a = q.l / q.m;
    ctx.strokeStyle = `rgba(255,255,255,${a})`;
    ctx.lineWidth = 10 * a + 2;
    ctx.beginPath();
    if (q.full) ctx.arc(P.x, P.y, q.r * 0.8, 0, TAU);
    else ctx.arc(P.x, P.y, q.r * 0.8, q.a - 1.1, q.a + 1.1);
    ctx.stroke();
  }
  for (const b of BM) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(time * 22);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = b.r > 14 ? 6 : 4;
    ctx.beginPath();
    ctx.moveTo(-b.r, 0);
    ctx.lineTo(b.r, 0);
    ctx.moveTo(0, -b.r);
    ctx.lineTo(0, b.r);
    ctx.stroke();
    ctx.restore();
  }
  for (const b of B) {
    if (b.wb) {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(time * 25);
      if (b.r > 14) ctx.scale(b.r / 10, b.r / 10);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8;
        ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12);
        ctx.lineTo(Math.cos(a + 0.4) * 7, Math.sin(a + 0.4) * 7);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    } else if (b.jv) {
      const v = hyp(b.vx, b.vy) || 1;
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x - (b.vx / v) * 42, b.y - (b.vy / v) * 42);
      ctx.stroke();
    }
  }
  if (S.moon && !P.dead && st !== 'title') {
    const n = S.moon * (EV.e_eclipse ? 3 : 1);
    for (let i = 0; i < n; i++) {
      const a = (P.ma || 0) + (i * TAU) / n,
        ox = P.x + Math.cos(a) * 150,
        oy = P.y + Math.sin(a) * 150;
      ctx.fillStyle = 'rgba(246,241,238,.9)';
      ctx.beginPath();
      ctx.arc(ox, oy, 15, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = RED;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }
  ctx.globalCompositeOperation = 'source-over';
  for (const n of MN) {
    ctx.strokeStyle = RED;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(n.x, n.y, 7, 0, TAU);
    ctx.stroke();
    if (n.arm <= 0 && ((time * 6) | 0) % 2) {
      ctx.fillStyle = '#fff';
      ctx.fillRect(n.x - 2, n.y - 2, 4, 4);
    }
  }
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (const m of MS) {
    const v = hyp(m.vx, m.vy) || 1;
    ctx.moveTo(m.x, m.y);
    ctx.lineTo(m.x - (m.vx / v) * 12, m.y - (m.vy / v) * 12);
  }
  ctx.stroke();
  if (!P.dead)
    for (const z of LZ) {
      const a = z.perm ? 1 : z.l / z.m,
        an = z.rot ? z.a0 + (z.grid ? time * 1.2 : (z.m - z.l) * 2.5) + z.off : P.a,
        ex = P.x + Math.cos(an) * 1500,
        ey = P.y + Math.sin(an) * 1500;
      for (const [c, w] of [
        [RED, z.w * a],
        ['#fff', z.w * 0.3 * a]
      ]) {
        ctx.strokeStyle = c;
        ctx.lineWidth = w;
        ctx.beginPath();
        ctx.moveTo(P.x, P.y);
        ctx.lineTo(ex, ey);
        ctx.stroke();
      }
    }
  if (S.drone && !P.dead && st !== 'title') {
    ctx.fillStyle = '#fff';
    for (let i = 0; i < S.drone; i++) {
      const [x, y] = droneXY(i);
      ctx.beginPath();
      ctx.moveTo(x, y - 6);
      ctx.lineTo(x + 5, y);
      ctx.lineTo(x, y + 6);
      ctx.lineTo(x - 5, y);
      ctx.fill();
    }
  }
  if (P.sh && !P.dead) {
    ctx.strokeStyle = `rgba(246,241,238,${0.45 + pulse * 0.4})`;
    ctx.lineWidth = 2;
    ngon6(P.x, P.y, 25);
  }
  // satellites
  if (S.orb && !P.dead && st !== 'title') {
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    for (let i = 0; i < S.orb; i++) {
      const a = P.oa + (i * TAU) / S.orb,
        ox = P.x + Math.cos(a) * ORB(),
        oy = P.y + Math.sin(a) * ORB();
      ctx.beginPath();
      ctx.moveTo(ox - Math.sin(a) * 9, oy + Math.cos(a) * 9);
      ctx.lineTo(ox + Math.sin(a) * 9, oy - Math.cos(a) * 9);
      ctx.stroke();
    }
  }
  // balles ennemies : toujours au premier plan, contour sombre
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(255,35,64,.5)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  for (const b of EB)
    if (!(b.fz > 0)) {
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x - b.vx * 0.06, b.y - b.vy * 0.06);
    }
  ctx.stroke();
  ctx.fillStyle = '#07040a';
  ctx.beginPath();
  for (const b of EB)
    if (!(b.fz > 0)) {
      ctx.moveTo(b.x + 10, b.y);
      ctx.arc(b.x, b.y, 10, 0, TAU);
    }
  ctx.fill();
  ctx.fillStyle = RED;
  ctx.beginPath();
  for (const b of EB)
    if (!(b.fz > 0)) {
      ctx.moveTo(b.x + 7.5, b.y);
      ctx.arc(b.x, b.y, 7.5, 0, TAU);
    }
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  for (const b of EB)
    if (!(b.fz > 0)) {
      ctx.moveTo(b.x + 3.5, b.y);
      ctx.arc(b.x, b.y, 3.5, 0, TAU);
    }
  ctx.fill();
  ctx.strokeStyle = 'rgba(246,241,238,.55)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  for (const b of EB)
    if (b.fz > 0) {
      ctx.moveTo(b.x + 7, b.y);
      ctx.arc(b.x, b.y, 7, 0, TAU);
    }
  ctx.stroke();
  ctx.setLineDash([]);
  // joueur
  if (!P.dead && st !== 'title') {
    let nm = 0;
    for (const m of MEGA) if (EV[m.id]) nm++;
    if (nm) {
      const c = mcol(MEGA.find(m => EV[m.id]).id);
      ctx.save();
      ctx.translate(P.x, P.y);
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = `rgba(255,35,64,${0.35 + pulse * 0.3})`;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 7]);
      ctx.lineDashOffset = time * 20;
      ctx.beginPath();
      ctx.arc(0, 0, 44, 0, TAU);
      ctx.stroke();
      ctx.lineDashOffset = -time * 30;
      ctx.beginPath();
      ctx.arc(0, 0, 54, 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);
      const k = Math.min(nm, 8);
      ctx.fillStyle = c[0];
      for (let i = 0; i < k; i++) {
        const a = time * 1.2 + (i * TAU) / k;
        ctx.save();
        ctx.translate(Math.cos(a) * 54, Math.sin(a) * 54);
        ctx.rotate(a);
        ctx.beginPath();
        ctx.moveTo(5, 0);
        ctx.lineTo(0, 3);
        ctx.lineTo(-5, 0);
        ctx.lineTo(0, -3);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
  }
  if (!P.dead) {
    if (st !== 'title' && P.dcd > 0) {
      ctx.strokeStyle = 'rgba(246,241,238,.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(P.x, P.y, 24, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - P.dcd / S.dashCd));
      ctx.stroke();
    }
    const blink = P.inv > 0 && P.dt <= 0 && ((time * 22) | 0) % 2;
    ctx.strokeStyle = `rgba(255,35,64,${0.18 + pulse * 0.45})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(P.x, P.y, 30 + pulse * 7, 0, TAU);
    ctx.stroke();
    if (!blink) {
      const fl = 8 + hyp(P.vx, P.vy) / 26 + R() * 7;
      ctx.save();
      ctx.translate(P.x, P.y);
      ctx.rotate(P.a);
      ctx.fillStyle = bCol();
      ctx.beginPath();
      ctx.moveTo(-6, -5);
      ctx.lineTo(-6 - fl, 0);
      ctx.lineTo(-6, 5);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.moveTo(-6, -2.2);
      ctx.lineTo(-6 - fl * 0.55, 0);
      ctx.lineTo(-6, 2.2);
      ctx.fill();
      if (P.mf > 0) {
        ctx.fillStyle = `rgba(255,255,255,${Math.min(1, P.mf * 16)})`;
        ctx.beginPath();
        ctx.moveTo(17, -4);
        ctx.lineTo(30 + R() * 10, 0);
        ctx.lineTo(17, 4);
        ctx.fill();
      }
      ctx.restore();
    }
    if (!blink) {
      ctx.globalCompositeOperation = 'source-over';
      ctx.save();
      ctx.translate(P.x, P.y);
      ctx.rotate(P.a);
      drawShip(ctx, SKN[runSkin] || SKN.ecarlate);
      ctx.restore();
    }
  }
  ctx.globalCompositeOperation = 'source-over';
  ctx.font = '700 15px "Chakra Petch",sans-serif';
  ctx.textAlign = 'center';
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#07040a';
  for (const t of TX) {
    const q = t.l / t.m;
    ctx.globalAlpha = Math.min(1, q * 1.6);
    ctx.font = `700 ${(15 + (q > 0.8 ? (q - 0.8) * 40 : 0)) | 0}px "Chakra Petch",sans-serif`;
    ctx.strokeText(t.t, t.x, t.y);
    ctx.fillStyle = '#fff';
    ctx.fillText(t.t, t.x, t.y);
  }
  ctx.globalAlpha = 1;
  // bloom
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (DB.bloom && !LQ) {
    gx.globalCompositeOperation = 'copy';
    gx.drawImage(cv, 0, 0, gc.width, gc.height);
    gx2.globalCompositeOperation = 'copy';
    gx2.drawImage(gc, 0, 0, gc2.width, gc2.height);
    ctx.imageSmoothingEnabled = true;
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.42;
    ctx.drawImage(gc, 0, 0, cv.width, cv.height);
    ctx.globalAlpha = 0.42;
    ctx.drawImage(gc2, 0, 0, cv.width, cv.height);
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  if (flash > 0) {
    ctx.fillStyle = `rgba(255,20,50,${flash * 0.32})`;
    ctx.fillRect(0, 0, cv.width, cv.height);
  }
  // indicateurs hors champ
  if (st !== 'title') {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    let n = 0;
    for (const e of E) {
      const sx = (e.x - cam.x) * Z + W / 2,
        sy = (e.y - cam.y) * Z + H / 2;
      if (sx > -10 && sx < W + 10 && sy > -10 && sy < H + 10) continue;
      const big = e.type === 'boss';
      if (!big && (n++ > 40 || hyp(e.x - P.x, e.y - P.y) > 1100)) continue;
      const ix = cl(sx, 22, W - 22),
        iy = cl(sy, 22, H - 22),
        a = Math.atan2(sy - H / 2, sx - W / 2),
        s = big ? 14 : 6;
      ctx.fillStyle = big ? RED : 'rgba(255,35,64,.7)';
      ctx.beginPath();
      ctx.moveTo(ix + Math.cos(a) * s, iy + Math.sin(a) * s);
      ctx.lineTo(ix + Math.cos(a + 2.4) * s, iy + Math.sin(a + 2.4) * s);
      ctx.lineTo(ix + Math.cos(a - 2.4) * s, iy + Math.sin(a - 2.4) * s);
      ctx.fill();
    }
    if (joy.id !== null) {
      ctx.strokeStyle = 'rgba(246,241,238,.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(joy.ox, joy.oy, 55, 0, TAU);
      ctx.stroke();
      const dx = joy.x - joy.ox,
        dy = joy.y - joy.oy,
        d = hyp(dx, dy),
        m = Math.min(d, 55) / (d || 1);
      ctx.fillStyle = 'rgba(255,35,64,.6)';
      ctx.beginPath();
      ctx.arc(joy.ox + dx * m, joy.oy + dy * m, 22, 0, TAU);
      ctx.fill();
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }
  if (flash > 0.25 && !LQ) {
    cx2.globalCompositeOperation = 'copy';
    cx2.drawImage(cv, 0, 0);
    const o = flash * 10 * DPR;
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = flash * 0.3;
    ctx.drawImage(cc, o, 0);
    ctx.drawImage(cc, -o, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 3; i++) {
      const y = (R() * cv.height) | 0,
        h = Math.min(cv.height - y, ((R() * 40 + 6) * DPR) | 0);
      if (h > 0) ctx.drawImage(cc, 0, y, cv.width, h, (R() - 0.5) * 70 * flash * DPR, y, cv.width, h);
    }
  }
  ctx.drawImage(vig, 0, 0);
  if (MC && st === 'play') {
    const k = 1 - MC.t / MC.m,
      s0 = Math.min(W * 0.075, 64),
      ix = k < 0.12 ? (1 - k / 0.12) * W * 0.35 : 0,
      y = H * 0.74,
      N = MC.n.toUpperCase();
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.globalAlpha = Math.min(1, MC.t * 2.5);
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,35,64,.85)';
    const w = W * 0.6 * Math.min(1, k * 6);
    ctx.fillRect(W / 2 - w / 2 - ix * 0.4, y - s0 * 0.95, w, 3);
    ctx.fillRect(W / 2 - w / 2 + ix * 0.4, y + s0 * 0.32, w, 3);
    ctx.font = `700 ${Math.round(s0 * 0.24)}px "Chakra Petch",sans-serif`;
    ctx.fillStyle = 'rgba(246,241,238,.85)';
    ctx.fillText('M É G A - É V O L U T I O N', W / 2 + ix, y - s0 * 0.6);
    ctx.font = `900 ${Math.round(s0)}px Unbounded,sans-serif`;
    ctx.fillStyle = RED;
    ctx.fillText(N, W / 2 - ix + 4, y + 4);
    ctx.fillStyle = '#fff';
    ctx.fillText(N, W / 2 - ix, y);
    ctx.globalAlpha = 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }
  if ((st === 'play' || st === 'lvl') && !P.dead && P.hp < P.mhp * 0.3) {
    ctx.globalAlpha = 0.3 + Math.pow(Math.max(0, Math.sin(time * 7)), 8) * 0.6;
    ctx.drawImage(lowv, 0, 0);
    ctx.globalAlpha = 1;
  }
}

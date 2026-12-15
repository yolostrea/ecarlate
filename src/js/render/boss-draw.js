const lp = pts => {
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.closePath();
};
function drawBossK(e, fl) {
  const rage = e.hp < e.mhp * 0.5,
    r = e.r,
    ph = e.ph || 0,
    RD = fl ? '#fff' : RED,
    DK = fl ? '#6a1424' : '#3a0610',
    bg = fl ? '#4a0c18' : '#12030a';
  ctx.globalAlpha = e.vis === undefined ? 1 : Math.max(0.1, e.vis);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  if (e.bk === 'hydre') {
    const H = hydraHeads(e);
    for (let i = 0; i < H.length; i++) {
      const [hx, hy, , b, L, g] = H[i],
        x = hx - e.x,
        y = hy - e.y,
        bx = Math.cos(b) * r * 0.5,
        by = Math.sin(b) * r * 0.5,
        w = b + 0.7 * Math.sin(e.t * 1.9 + i),
        cx = Math.cos(w) * L * 0.62,
        cy = Math.sin(w) * L * 0.62;
      ctx.strokeStyle = DK;
      ctx.lineWidth = 12 * g + 4;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(cx, cy, x, y);
      ctx.stroke();
      ctx.strokeStyle = RD;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = WHITE;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (const t of [0.3, 0.5, 0.7]) {
        const u = 1 - t,
          px = u * u * bx + 2 * u * t * cx + t * t * x,
          py = u * u * by + 2 * u * t * cy + t * t * y,
          tx = 2 * u * (cx - bx) + 2 * t * (x - cx),
          ty = 2 * u * (cy - by) + 2 * t * (y - cy),
          tl = hyp(tx, ty) || 1,
          k = (6 * g + 2) / tl;
        ctx.moveTo(px - ty * k, py + tx * k);
        ctx.lineTo(px + ty * k, py - tx * k);
      }
      ctx.stroke();
    }
    ctx.save();
    ctx.rotate(-e.a * 0.6);
    ctx.fillStyle = bg;
    ctx.strokeStyle = RD;
    ctx.lineWidth = 4;
    ngon(6, r * 0.78);
    ctx.strokeStyle = 'rgba(246,241,238,.6)';
    ctx.lineWidth = 1.5;
    ngon(6, r * 0.52, false);
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * TAU) / 6;
      ctx.moveTo(Math.cos(a) * r * 0.52, Math.sin(a) * r * 0.52);
      ctx.lineTo(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78);
    }
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.3, 0, TAU);
    ctx.fill();
    ctx.fillStyle = rage ? RED : WHITE;
    ctx.beginPath();
    ctx.ellipse(0, 0, 3 + pulse * 2, r * 0.24, 0, 0, TAU);
    ctx.fill();
    for (let i = 0; i < H.length; i++) {
      const [hx, hy, aim, , , g] = H[i],
        o = (e.hf ? e.hf[i] : 0) * 0.45,
        s = (0.55 + 0.45 * g) * 1.2;
      ctx.save();
      ctx.translate(hx - e.x, hy - e.y);
      ctx.rotate(aim);
      ctx.scale(s, s);
      for (const sd of [-1, 1]) {
        ctx.save();
        ctx.translate(-6, 0);
        ctx.rotate(sd * o);
        ctx.translate(6, 0);
        ctx.fillStyle = bg;
        ctx.strokeStyle = RD;
        ctx.lineWidth = 2.5;
        lp([
          [28, sd * 1],
          [8, sd * 10],
          [-8, sd * 13],
          [-18, sd * 6],
          [-14, 0]
        ]);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = WHITE;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-10, sd * 12);
        ctx.lineTo(-26, sd * 21);
        ctx.moveTo(4, sd * 7);
        ctx.lineTo(12, sd * 5);
        ctx.stroke();
        ctx.restore();
      }
      if (o > 0) {
        ctx.fillStyle = RED;
        ctx.beginPath();
        ctx.arc(16, 0, (7 * o) / 0.45, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }
  } else if (e.bk === 'tisse') {
    const sp = hyp(e.vx || 0, e.vy || 0),
      ta = sp > 60 ? Math.atan2(e.vy, e.vx) : Math.atan2(P.y - e.y, P.x - e.x);
    e.fa = e.fa === undefined ? ta : e.fa + Math.atan2(Math.sin(ta - e.fa), Math.cos(ta - e.fa)) * 0.12;
    ctx.save();
    ctx.rotate(e.fa);
    const gt = e.t * (5 + Math.min(1, sp / 400) * 16);
    ctx.strokeStyle = 'rgba(246,241,238,.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-r * 1.15, 0);
    ctx.lineTo(-r * 2.4, Math.sin(e.t * 2) * r * 0.3);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const sd = i < 4 ? 1 : -1,
        j = i % 4,
        q = Math.sin(gt + j * 1.6 + (sd > 0 ? 0 : Math.PI)),
        a = sd * (0.55 + j * 0.52) + q * 0.14,
        hx = r * (0.18 - j * 0.1),
        hy = sd * r * 0.16,
        kx = hx + Math.cos(a) * r * 0.68,
        ky = hy + Math.sin(a) * r * 0.68 + sd * r * 0.32,
        fx = hx + Math.cos(a + sd * 0.12) * r * 1.55,
        fy = hy + Math.sin(a + sd * 0.12) * r * 1.55;
      ctx.strokeStyle = DK;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(kx, ky);
      ctx.stroke();
      ctx.strokeStyle = WHITE;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.strokeStyle = RD;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(kx, ky);
      ctx.lineTo(fx, fy);
      ctx.stroke();
      ctx.fillStyle = WHITE;
      ctx.fillRect(kx - 2, ky - 2, 4, 4);
    }
    ctx.fillStyle = bg;
    ctx.strokeStyle = RD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(-r * 0.6, 0, r * 0.58, r * 0.44, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = rage ? `rgba(255,35,64,${0.7 + pulse * 0.3})` : RED;
    const ax = -r * 0.6;
    lp([
      [ax - r * 0.18, -r * 0.2],
      [ax + r * 0.18, -r * 0.2],
      [ax, 0]
    ]);
    ctx.fill();
    lp([
      [ax - r * 0.18, r * 0.2],
      [ax + r * 0.18, r * 0.2],
      [ax, 0]
    ]);
    ctx.fill();
    ctx.fillStyle = bg;
    ctx.strokeStyle = RD;
    ctx.lineWidth = 3;
    lp([
      [r * 0.52, 0],
      [r * 0.12, r * 0.27],
      [-r * 0.12, 0],
      [r * 0.12, -r * 0.27]
    ]);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = WHITE;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (const sd of [-1, 1]) {
      ctx.moveTo(r * 0.46, sd * 5);
      ctx.quadraticCurveTo(r * 0.66, sd * 9, r * 0.7, sd * 1);
    }
    ctx.stroke();
    ctx.fillStyle = rage ? RED : WHITE;
    for (const [x, y] of [
      [r * 0.32, -4],
      [r * 0.32, 4],
      [r * 0.24, -9],
      [r * 0.24, 9],
      [r * 0.38, -1.5],
      [r * 0.38, 1.5]
    ]) {
      ctx.beginPath();
      ctx.arc(x, y, 1.7, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  } else if (e.bk === 'reine') {
    const fa = Math.atan2(P.y - e.y, P.x - e.x),
      wv = 0.8 + Math.abs(Math.sin(e.t * 40)) * 0.2;
    ctx.strokeStyle = 'rgba(246,241,238,.4)';
    ctx.fillStyle = 'rgba(246,241,238,.07)';
    ctx.lineWidth = 1.2;
    for (const sd of [1, -1])
      for (const k of [0.55, 1.05]) {
        ctx.save();
        ctx.rotate(fa + Math.PI + sd * k);
        ctx.scale(wv, 1);
        ctx.beginPath();
        ctx.ellipse(r * 1.05, 0, r * 0.95, r * 0.26, 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    ctx.save();
    ctx.rotate(e.a * 0.25);
    ctx.fillStyle = bg;
    ctx.strokeStyle = RD;
    ctx.lineWidth = 2;
    for (let i = 0; i < 9; i++) {
      const a = (i * TAU) / 9,
        L = i % 3 ? r * 1.02 : r * 1.22;
      lp([
        [Math.cos(a - 0.1) * r * 0.7, Math.sin(a - 0.1) * r * 0.7],
        [Math.cos(a) * L, Math.sin(a) * L],
        [Math.cos(a + 0.1) * r * 0.7, Math.sin(a + 0.1) * r * 0.7]
      ]);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = WHITE;
      ctx.fillRect(Math.cos(a) * L - 1.5, Math.sin(a) * L - 1.5, 3, 3);
      ctx.fillStyle = bg;
    }
    ctx.restore();
    if (e.gc > 0) {
      ctx.strokeStyle = `rgba(246,241,238,${0.4 + pulse * 0.4})`;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 5]);
      ctx.lineDashOffset = -e.t * 24;
      ngon(6, r * 1.42, false);
      ctx.setLineDash([]);
    }
    ctx.fillStyle = bg;
    ctx.strokeStyle = RD;
    ctx.lineWidth = 4;
    ngon(6, r * 0.76);
    const cr = r * 0.15;
    for (let i = 0; i < 7; i++) {
      const a = (i * TAU) / 6,
        d = i < 6 ? r * 0.3 : 0,
        x = Math.cos(a) * d,
        y = Math.sin(a) * d;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.PI / 6);
      ctx.fillStyle =
        i === 6
          ? rage
            ? RED
            : WHITE
          : `rgba(255,35,64,${0.12 + 0.5 * (((i + e.t * 2) | 0) % 6 <= ph + 1 ? pulse : 0)})`;
      ctx.strokeStyle = RD;
      ctx.lineWidth = 1.5;
      ngon(6, i === 6 ? cr * (1 + pulse * 0.25) : cr);
      ctx.restore();
    }
    ctx.fillStyle = WHITE;
    const nd = 4 + ph * 2;
    for (let i = 0; i < nd; i++) {
      const a = -e.a * 1.3 + (i * TAU) / nd,
        x = Math.cos(a) * (r + 30),
        y = Math.sin(a) * (r + 30);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a - Math.PI / 2);
      lp([
        [7, 0],
        [-5, 5],
        [-2, 0],
        [-5, -5]
      ]);
      ctx.fill();
      ctx.restore();
    }
  } else if (e.bk === 'chronos') {
    const arm = e.arm || 0,
      fast = e.st === 3;
    for (const [a, L, w] of e.H || [
      [e.hm || 0, 760, 1],
      [e.hh || 0, 480, 1.6]
    ]) {
      const x = Math.cos(a) * L,
        y = Math.sin(a) * L;
      if (arm < 1) {
        ctx.setLineDash([10, 10]);
        ctx.strokeStyle = `rgba(255,35,64,${0.3 + arm * 0.5})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        ctx.strokeStyle = fast && ((e.t * 16) | 0) % 2 ? '#fff' : RED;
        ctx.lineWidth = (7 + pulse * 3) * w;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2 * w;
        ctx.stroke();
      }
    }
    ctx.fillStyle = bg;
    ctx.strokeStyle = RD;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i < 60; i++) {
      const a = (i * TAU) / 60,
        l = i % 15 ? (i % 5 ? 4 : 9) : 14;
      ctx.moveTo(Math.cos(a) * (r - 4), Math.sin(a) * (r - 4));
      ctx.lineTo(Math.cos(a) * (r - 4 - l), Math.sin(a) * (r - 4 - l));
    }
    ctx.strokeStyle = WHITE;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    const gear = (cx, cy, R0, n, rot) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < n * 2; i++) {
        const a = (i * Math.PI) / n,
          rr = i % 2 ? R0 : R0 * 1.18;
        ctx.lineTo(Math.cos(a - 0.12) * rr, Math.sin(a - 0.12) * rr);
        ctx.lineTo(Math.cos(a + 0.12) * rr, Math.sin(a + 0.12) * rr);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, R0 * 0.35, 0, TAU);
      ctx.stroke();
      ctx.restore();
    };
    ctx.strokeStyle = 'rgba(246,241,238,.45)';
    ctx.lineWidth = 1.5;
    gear(0, 0, r * 0.42, 12, -e.t * 0.8);
    gear(r * 0.38, r * 0.22, r * 0.17, 8, e.t * 1.9);
    gear(-r * 0.3, -r * 0.3, r * 0.14, 7, e.t * 2.3);
    ctx.fillStyle = e.hp < e.mhp * 0.5 ? RED : WHITE;
    ctx.beginPath();
    ctx.arc(0, 0, 6 + pulse * 3, 0, TAU);
    ctx.fill();
    const sa = (e.t * TAU) / 3;
    ctx.fillStyle = RED;
    ctx.beginPath();
    ctx.arc(Math.cos(sa) * (r + 14), Math.sin(sa) * (r + 14), 4, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,35,64,.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, r + 14, sa - 1.2, sa);
    ctx.stroke();
  } else if (e.bk === 'archange') {
    const fa = e.fa === undefined ? 0 : e.fa,
      fw = Math.sin(e.t * 3) * 0.08;
    ctx.save();
    ctx.rotate(fa);
    ctx.strokeStyle = 'rgba(246,241,238,.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-r * 0.15, 0, r * 0.95, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i < 24; i++) {
      const a = (i * TAU) / 24 + e.t * 0.5;
      ctx.moveTo(-r * 0.15 + Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95);
      ctx.lineTo(-r * 0.15 + Math.cos(a) * r * 1.07, Math.sin(a) * r * 1.07);
    }
    ctx.lineWidth = 1.2;
    ctx.stroke();
    for (const sd of [1, -1])
      for (let j = 0; j < 3; j++) {
        const L = r * (1.9 - j * 0.25);
        ctx.save();
        ctx.rotate(sd * (1.75 + j * 0.42 + fw * (j + 1)));
        ctx.fillStyle = fl ? '#fff' : 'rgba(246,241,238,.92)';
        ctx.strokeStyle = RD;
        ctx.lineWidth = 2;
        lp([
          [r * 0.3, 0],
          [L * 0.55, -r * 0.16 * sd],
          [L, 0],
          [L * 0.55, r * 0.08 * sd]
        ]);
        ctx.fill();
        ctx.stroke();
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let q = 1; q < 4; q++) {
          const x = L * (0.3 + q * 0.17);
          ctx.moveTo(x, -r * 0.09 * sd);
          ctx.lineTo(x + 8, r * 0.03 * sd);
        }
        ctx.stroke();
        ctx.restore();
      }
    ctx.fillStyle = bg;
    ctx.strokeStyle = RD;
    ctx.lineWidth = 3;
    lp([
      [r * 0.75, 0],
      [0, r * 0.38],
      [-r * 0.55, 0],
      [0, -r * 0.38]
    ]);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = WHITE;
    ctx.lineWidth = 1.5;
    lp([
      [r * 0.45, 0],
      [0, r * 0.2],
      [-r * 0.3, 0],
      [0, -r * 0.2]
    ]);
    ctx.stroke();
    ctx.fillStyle = rage ? RED : WHITE;
    ctx.beginPath();
    ctx.ellipse(r * 0.12, 0, r * 0.18, 2.5 + pulse * 2, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  } else if (e.bk === 'reflet') {
    const sh = (SKN[runSkin] || SKN.ecarlate).sh,
      s = r / 15;
    ctx.save();
    ctx.rotate(e.fa || 0);
    ctx.scale(s, s);
    const ga = ctx.globalAlpha;
    ctx.globalAlpha = ga * 0.35;
    ctx.save();
    ctx.translate(Math.sin(e.t * 3) * 2.5, Math.cos(e.t * 2.3) * 2.5);
    drawShip(ctx, { f: 'rgba(0,0,0,0)', s: RED, k: RED, sh });
    ctx.restore();
    ctx.globalAlpha = ga;
    drawShip(ctx, { f: fl ? '#fff' : '#000', s: WHITE, k: rage ? RED : WHITE, sh });
    ctx.strokeStyle = 'rgba(246,241,238,.75)';
    ctx.lineWidth = 0.35;
    ctx.beginPath();
    ctx.moveTo(-6, -6);
    ctx.lineTo(2, -1);
    ctx.lineTo(-1, 4);
    ctx.lineTo(6, 6);
    ctx.moveTo(2, -1);
    ctx.lineTo(9, -3);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = 'rgba(246,241,238,.35)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 9]);
    ctx.lineDashOffset = e.t * 30;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.35, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (e.bk === 'roi') {
    ctx.save();
    ctx.rotate(e.fa || 0);
    ctx.fillStyle = fl ? '#6a1424' : '#5a0012';
    const w = Math.sin(e.t * 6) * 6;
    ctx.beginPath();
    ctx.moveTo(-r * 0.2, -r * 0.5);
    ctx.quadraticCurveTo(-r * 1.4, -r * 0.7 + w, -r * 1.6, 0);
    ctx.quadraticCurveTo(-r * 1.4, r * 0.7 - w, -r * 0.2, r * 0.5);
    ctx.fill();
    ctx.fillStyle = bg;
    ctx.strokeStyle = RD;
    ctx.lineWidth = 3;
    lp([
      [r * 0.6, 0],
      [0, r * 0.45],
      [-r * 0.45, 0],
      [0, -r * 0.45]
    ]);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffd36b';
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i * TAU) / 5 + e.t * 0.5);
      lp([
        [r * 0.12, -4],
        [r * 0.3, 0],
        [r * 0.12, 4]
      ]);
      ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(r * 0.3, r * 0.35);
    ctx.lineTo(r * 1.7, r * 0.35);
    ctx.stroke();
    ctx.strokeStyle = RED;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(r * 0.38, r * 0.15);
    ctx.lineTo(r * 0.38, r * 0.55);
    ctx.stroke();
    ctx.restore();
    if (e.par) {
      ctx.strokeStyle = `rgba(255,255,255,${0.6 + pulse * 0.4})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.35, 0, TAU);
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.55, e.t * 5, e.t * 5 + 2);
      ctx.stroke();
    }
  } else if (e.bk === 'oeil') {
    const ga = e.ga || 0,
      lid = e.lid === undefined ? 1 : e.lid,
      cw = e.cw || 0.32;
    if (lid > 0.8) {
      ctx.fillStyle = `rgba(255,35,64,${0.07 + Math.min(1, (e.gz || 0) * 2) * 0.25})`;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 950, ga - cw, ga + cw);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,35,64,.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,35,64,.55)';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 12; i++) {
      const a = (i * TAU) / 12 + Math.sin(e.t + i) * 0.05;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95);
      ctx.quadraticCurveTo(
        Math.cos(a + 0.15) * r * 1.35,
        Math.sin(a + 0.15) * r * 1.35,
        Math.cos(a - 0.1) * r * 1.7,
        Math.sin(a - 0.1) * r * 1.7
      );
      ctx.stroke();
    }
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.clip();
    ctx.fillStyle = fl ? '#ffd0d6' : '#ece5e1';
    ctx.fillRect(-r, -r, 2 * r, 2 * r);
    const ix = Math.cos(ga) * r * 0.35,
      iy = Math.sin(ga) * r * 0.35;
    ctx.fillStyle = RED;
    ctx.beginPath();
    ctx.arc(ix, iy, r * 0.46, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#8a0016';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(ix, iy, r * (0.1 + (e.st === 2 ? 0.08 : 0)), r * 0.3, ga, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.8)';
    ctx.beginPath();
    ctx.arc(ix - r * 0.12, iy - r * 0.14, r * 0.07, 0, TAU);
    ctx.fill();
    const c = (1 - lid) * r;
    ctx.fillStyle = '#12030a';
    ctx.fillRect(-r, -r, 2 * r, c);
    ctx.fillRect(-r, r - c, 2 * r, c);
    ctx.strokeStyle = RD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-r, -r + c);
    ctx.lineTo(r, -r + c);
    ctx.moveTo(-r, r - c);
    ctx.lineTo(r, r - c);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = RD;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.stroke();
  } else if (e.bk === 'jumA' || e.bk === 'jumB') {
    const A = e.bk === 'jumA',
      sis = E.find(o => o.bk === (A ? 'jumB' : 'jumA') && !o.dead);
    if (A && sis) {
      const dx = sis.x - e.x,
        dy = sis.y - e.y;
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = `rgba(255,35,64,${0.5 + pulse * 0.4})`;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(dx, dy);
      ctx.stroke();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      zig(0, 0, dx, dy, 12, 5);
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.save();
    ctx.rotate((e.fa || 0) + (A ? 0 : Math.PI) + e.t * 0.3);
    ctx.fillStyle = A ? (fl ? '#ff6a7a' : RED) : fl ? '#ffd0d6' : '#f6f1ee';
    ctx.strokeStyle = A ? '#fff' : RED;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, r, -2.2, 2.2);
    ctx.arc(r * 0.45, 0, r * 0.78, 1.95, -1.95, true);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = A ? '#fff' : RED;
    for (let i = -1; i <= 1; i++) {
      ctx.save();
      ctx.rotate(Math.PI + i * 0.7);
      lp([
        [r * 0.95, -5],
        [r * 1.35, 0],
        [r * 0.95, 5]
      ]);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
    if (e.mad) {
      ctx.strokeStyle = `rgba(255,35,64,${((time * 12) | 0) % 2 ? 1 : 0.4})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.4, 0, TAU);
      ctx.stroke();
    }
  } else if (e.bk === 'oracle') {
    const drw = (ox, oy, al) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.globalAlpha *= al;
      ctx.strokeStyle = 'rgba(246,241,238,.6)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate(e.t * (0.6 + i * 0.3) * (i % 2 ? -1 : 1));
        ctx.beginPath();
        ctx.ellipse(0, 0, r * (1.2 + i * 0.22), r * (0.45 + i * 0.1), 0, 0, TAU);
        ctx.stroke();
        for (let j = 0; j < 8; j++) {
          const a = (j * TAU) / 8;
          ctx.fillStyle = RED;
          ctx.fillRect(Math.cos(a) * r * (1.2 + i * 0.22) - 2, Math.sin(a) * r * (0.45 + i * 0.1) - 2, 4, 4);
        }
        ctx.restore();
      }
      ctx.fillStyle = bg;
      ctx.strokeStyle = RD;
      ctx.lineWidth = 3;
      lp([
        [0, -r * 0.8],
        [r * 0.65, r * 0.55],
        [-r * 0.65, r * 0.55]
      ]);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(0, r * 0.1, r * 0.32, 0, TAU);
      ctx.fill();
      ctx.fillStyle = e.hp < e.mhp * 0.5 ? RED : WHITE;
      ctx.beginPath();
      ctx.ellipse(0, r * 0.1, r * 0.18, 3 + pulse * 3, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    };
    drw(0, 0, 1);
    if (e.fk) for (const [x, y] of e.fk) drw(x - e.x + Math.sin(e.t * 20) * 2, y - e.y, 0.85);
  } else if (e.bk === 'machine') {
    ctx.save();
    ctx.rotate(e.rot || 0);
    ctx.fillStyle = bg;
    ctx.strokeStyle = RD;
    ctx.lineWidth = 4;
    ctx.fillRect(-r * 0.7, -r * 0.7, r * 1.4, r * 1.4);
    ctx.strokeRect(-r * 0.7, -r * 0.7, r * 1.4, r * 1.4);
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 2);
      ctx.fillStyle = bg;
      ctx.fillRect(r * 0.7, -r * 0.14, r * 0.45, r * 0.28);
      ctx.strokeRect(r * 0.7, -r * 0.14, r * 0.45, r * 0.28);
      ctx.fillStyle = pulse > 0.5 ? '#fff' : RED;
      ctx.fillRect(r * 1.05, -r * 0.08, r * 0.1, r * 0.16);
      ctx.restore();
    }
    ctx.rotate(-(e.rot || 0) * 2.5);
    ctx.strokeStyle = 'rgba(246,241,238,.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12,
        rr = i % 2 ? r * 0.38 : r * 0.46;
      ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
    for (let i = 0; i < 16; i++) {
      const a = (i * TAU) / 16;
      ctx.fillStyle = (e.nb || 0) % 16 === i ? '#fff' : 'rgba(255,35,64,.5)';
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r * 1.05, Math.sin(a) * r * 1.05, 3.5, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = e.hp < e.mhp * 0.5 ? RED : WHITE;
    ctx.beginPath();
    ctx.arc(0, 0, 8 + pulse * 8, 0, TAU);
    ctx.fill();
  } else if (e.bk === 'devoreur') {
    const op = 0.55 + Math.sin(e.t * 3) * 0.15 + (e.st === 9 ? 0.25 : 0);
    ctx.fillStyle = fl ? '#4a0c18' : '#1a0308';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = RD;
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(0, 0, r * op, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,35,64,.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let q = 0; q < 1; q += 0.03) {
      const a = q * 12 - e.t * 3,
        rr = q * r * op;
      ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.stroke();
    ctx.fillStyle = '#ece5e1';
    for (let i = 0; i < 18; i++) {
      ctx.save();
      ctx.rotate((i * TAU) / 18 + e.t * 0.4);
      lp([
        [r * op + 2, -6],
        [r * op - r * 0.22, 0],
        [r * op + 2, 6]
      ]);
      ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = 'rgba(246,241,238,.35)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 7]);
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.12, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    const t = e.t;
    ctx.lineWidth = 3;
    ctx.setLineDash([r * 0.35, r * 0.18]);
    ctx.lineDashOffset = -t * 90;
    const disk = (a0, a1) => {
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = i === 1 ? 'rgba(246,241,238,.6)' : `rgba(255,35,64,${0.75 - i * 0.2})`;
        ctx.lineWidth = i === 1 ? 1.5 : 3;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * (1.5 + i * 0.3), r * (0.38 + i * 0.07), -0.35, a0, a1);
        ctx.stroke();
      }
    };
    disk(Math.PI, TAU);
    ctx.setLineDash([]);
    ctx.strokeStyle = `rgba(255,35,64,${0.35 + pulse * 0.3})`;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.04, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = fl ? '#fff' : WHITE;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(246,241,238,.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.72, t * 2, t * 2 + 2.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.5, -t * 3, -t * 3 + 1.6);
    ctx.stroke();
    ctx.setLineDash([r * 0.35, r * 0.18]);
    ctx.lineDashOffset = -t * 90;
    disk(0, Math.PI);
    ctx.setLineDash([]);
    ctx.fillStyle = rage ? RED : WHITE;
    ctx.beginPath();
    ctx.arc(0, 0, 2.5 + pulse * 3, 0, TAU);
    ctx.fill();
    ctx.fillStyle = bg;
    ctx.strokeStyle = RD;
    ctx.lineWidth = 2;
    for (let i = 0; i < 3 + ph; i++) {
      const a = t * 1.4 + (i * TAU) / (3 + ph),
        x = Math.cos(a) * r * 1.9,
        y = Math.sin(a) * r * 0.5 - r * 0.1;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(t * 3 + i);
      lp([
        [8, 0],
        [-5, 6],
        [-3, -7]
      ]);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.globalAlpha = 1;
  ctx.lineCap = 'butt';
}

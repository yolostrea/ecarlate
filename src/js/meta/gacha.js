const RAR = [
    ['c', 'Commun', '#9aa3b5', 55, 20],
    ['r', 'Rare', '#4fa8e0', 28, 40],
    ['e', 'Épique', '#a970ff', 12.2, 100],
    ['l', 'Légendaire', '#ffd36b', 4, 300],
    ['m', 'Mythique', '#ff2340', 0.8, 800]
  ],
  RARM = Object.fromEntries(RAR.map(q => [q[0], q])),
  RO = r => 'crelm'.indexOf(r || 'c');
const gA = (h, a) => {
  if (h[0] !== '#') return h;
  const n = parseInt(h.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
};
function shipFx(c, k, s, co, fx, T, front) {
  c.save();
  const b = k.au || (k.b && k.b !== 'hue' ? k.b : '#ffffff');
  if (!front) {
    if (fx === 'myth' || fx === 'void') {
      const R0 = fx === 'void' ? 40 : 32 + Math.sin(T * 4) * 4,
        g = c.createRadialGradient(0, 0, 4, 0, 0, R0);
      g.addColorStop(0, fx === 'void' ? 'rgba(0,0,0,.95)' : gA(b, 0.5));
      g.addColorStop(1, fx === 'void' ? 'rgba(0,0,0,0)' : gA(b, 0));
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, R0, 0, TAU);
      c.fill();
      if (fx === 'void') {
        c.strokeStyle = 'rgba(255,255,255,.55)';
        c.lineWidth = 1;
        for (let i = 0; i < 3; i++) {
          const o = T * (2 - i * 0.5) + i * 2;
          c.beginPath();
          c.arc(0, 0, 24 + i * 6, o, o + 2.2);
          c.stroke();
        }
      }
    }
    if (/flm|myth/.test(fx)) {
      c.globalCompositeOperation = 'lighter';
      const n = fx === 'flm' ? 2 : 3;
      for (let i = n - 1; i >= 0; i--) {
        const L = 14 + i * 8 + Math.sin(T * 30 + i * 2) * 4,
          w = 3 + i * 2.5;
        c.globalAlpha = i ? 0.5 : 0.9;
        c.fillStyle = i ? b : '#fff';
        c.beginPath();
        c.moveTo(-8, -w);
        c.lineTo(-8 - L, 0);
        c.lineTo(-8, w);
        c.closePath();
        c.fill();
      }
    }
    if (fx === 'halo') {
      c.strokeStyle = s;
      c.globalAlpha = 0.5 + 0.2 * Math.sin(T * 3);
      c.lineWidth = 2;
      c.beginPath();
      c.arc(0, 0, 27, 0, TAU);
      c.stroke();
      c.globalAlpha = 0.6;
      for (let i = 0; i < 8; i++) {
        const a = T * 0.8 + (i * TAU) / 8;
        c.beginPath();
        c.moveTo(Math.cos(a) * 30, Math.sin(a) * 30);
        c.lineTo(Math.cos(a) * 36, Math.sin(a) * 36);
        c.stroke();
      }
    }
  } else {
    if (/orb|myth/.test(fx)) {
      c.fillStyle = co;
      for (let i = 0; i < 3; i++) {
        const a = T * 3 + (i * TAU) / 3;
        c.beginPath();
        c.arc(Math.cos(a) * 23, Math.sin(a) * 23, 2.6, 0, TAU);
        c.fill();
      }
    }
    if (fx === 'ring') {
      c.strokeStyle = s;
      c.globalAlpha = 0.75;
      c.lineWidth = 1.5;
      c.setLineDash([5, 5]);
      c.lineDashOffset = -T * 30;
      c.beginPath();
      c.arc(0, 0, 25, 0, TAU);
      c.stroke();
      c.setLineDash([]);
    }
    if (fx === 'star' || fx === 'void') {
      c.fillStyle = fx === 'void' ? '#fff' : co;
      for (let i = 0; i < 4; i++) {
        const a = T * 1.1 + (i * TAU) / 4,
          r = 22 + Math.sin(T * 2 + i) * 5,
          z = 1.5 + 2.5 * Math.abs(Math.sin(T * 4 + i * 1.7));
        c.save();
        c.translate(Math.cos(a) * r, Math.sin(a) * r);
        c.fillRect(-z, -0.6, z * 2, 1.2);
        c.fillRect(-0.6, -z, 1.2, z * 2);
        c.restore();
      }
    }
  }
  c.restore();
}
let GCH = null;
function gRoll(minE) {
  const g = PF.gp;
  g.n++;
  g.l++;
  let r = 'c';
  if (g.l >= 50) r = R() < 0.2 ? 'm' : 'l';
  else {
    let x = R() * 100;
    for (const q of RAR) {
      if (x < q[3]) {
        r = q[0];
        break;
      }
      x -= q[3];
    }
    if (minE && RO(r) < 2) r = 'e';
  }
  if (RO(r) >= 3) g.l = 0;
  const L = gPool().filter(x => x[2] === r),
    t = 's',
    id = (r === 'l' || r === 'e') && R() < 0.5 ? gFeat()[r] : L[(R() * L.length) | 0][1],
    dup = PF.own.skin.includes(id),
    ref = dup ? ECL[r] : 0;
  if (dup) PF.ecl = (PF.ecl || 0) + ref;
  else PF.own.skin.push(id);
  return { t, id, r, dup, ref };
}
const gPool = () =>
  Object.keys(SKN)
    .filter(id => SKN[id].c >= 0 && id !== 'ecarlate')
    .map(id => ['s', id, SKN[id].r]);
const gFeat = () => {
  const w = Math.floor(Date.now() / 6048e5),
    f = r => {
      const L = Object.keys(SKN)
        .filter(id => SKN[id].r === r && SKN[id].c >= 0)
        .sort();
      return L[w % L.length];
    };
  return { l: f('l'), e: f('e') };
};
const ECL = { c: 1, r: 2, e: 5, l: 15, m: 40 },
  ESC = { c: 6, r: 15, e: 35, l: 90, m: 220 };
function pull(n) {
  const cost = n === 10 ? 900 : 100;
  if (PF.pts < cost) return;
  PF.pts -= cost;
  PF.gp = PF.gp || { l: 0, n: 0 };
  const res = [];
  for (let i = 0; i < n; i++) res.push(gRoll(n === 10 && i === 9 && !res.some(o => RO(o.r) >= 2)));
  saveProf();
  checkAch();
  const top = res.reduce((a, o) => (RO(o.r) > RO(a) ? o.r : a), 'c');
  GCH = {
    res,
    top,
    t: 0,
    rv: 0,
    bs: 0,
    last: performance.now(),
    pp: Array.from({ length: LQ ? 40 : 90 }, () => ({ a: R() * TAU, r: rnd(200, 700), s: rnd(150, 400) }))
  };
  $('gcards').innerHTML = '';
  $('gcards').classList.remove('fast');
  $('ghint').style.opacity = 0;
  $('gch').classList.add('on');
  sfx('boss');
  requestAnimationFrame(gLoop);
}
function gLoop(now) {
  if (!GCH) return;
  const dt = Math.min(0.05, (now - GCH.last) / 1000);
  GCH.last = now;
  GCH.t += dt;
  if (GCH.t >= 1.6 && !GCH.bs) {
    GCH.bs = 1;
    sfx('boom');
  }
  if (GCH.t >= 1.9 && !GCH.rv) gReveal();
  gDraw(dt);
  requestAnimationFrame(gLoop);
}
function gReveal() {
  const G = GCH,
    one = G.res.length === 1;
  G.rv = 1;
  $('gcards').innerHTML = G.res
    .map((o, i) => {
      const q = RARM[o.r],
        k = o.t === 'c' ? CLM[o.id] : SKN[o.id];
      return `<div class="gcd r-${o.r}${one ? ' big' : ''}${o.dup ? '' : ' new'}" style="--rc:${q[2]};animation-delay:${i * 0.14}s">${o.t === 'c' ? `<div class="gic"><i class="fa-solid fa-${k.ic}"></i></div>` : `<canvas width="${one ? 320 : 168}" height="${one ? 320 : 168}" data-s="${o.id}"></canvas>`}<b>${k.n}</b><span>${q[1]} · ${o.t === 'c' ? 'Classe' : 'Skin'}</span><em>${o.dup ? 'Doublon · +' + o.ref + ' éclats' : 'NOUVEAU'}</em></div>`;
    })
    .join('');
  G.cv = [...$('gcards').querySelectorAll('canvas')];
  G.end = G.t + G.res.length * 0.14 + 0.5;
  setTimeout(
    () => {
      if (GCH === G) $('ghint').style.opacity = 1;
    },
    G.res.length * 140 + 500
  );
  if (RO(G.top) >= 3) setTimeout(() => sfx('lvl'), 350);
}
function gFast() {
  const G = GCH;
  $('gcards').classList.add('fast');
  G.end = G.t;
  $('ghint').style.opacity = 1;
}
function gClick() {
  const G = GCH;
  if (!G) return;
  if (!G.rv) {
    G.t = 2.4;
    G.bs = 1;
    gReveal();
    gFast();
    return;
  }
  if (G.t < G.end) {
    gFast();
    return;
  }
  GCH = null;
  $('gch').classList.remove('on');
  renderMenu();
  refreshTitle();
}
function gDraw(dt) {
  const G = GCH,
    c = $('gcv');
  if (c.width !== innerWidth || c.height !== innerHeight) {
    c.width = innerWidth;
    c.height = innerHeight;
  }
  const x = c.getContext('2d'),
    w = c.width,
    h = c.height,
    t = G.t,
    col = t < 1 ? '#f6f1ee' : RARM[G.top][2],
    ch = Math.min(1, t / 1.6),
    big = RO(G.top) >= 3;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
  x.fillStyle = '#040206';
  x.fillRect(0, 0, w, h);
  if (t >= 1.6) {
    x.save();
    x.translate(w / 2, h / 2);
    x.rotate(t * 0.15);
    x.globalCompositeOperation = 'lighter';
    const n = G.top === 'm' ? 16 : 12;
    for (let i = 0; i < n; i++) {
      x.rotate(TAU / n);
      x.fillStyle = G.top === 'm' && i % 2 ? 'rgba(255,255,255,.07)' : gA(col, big ? 0.16 : 0.07);
      x.beginPath();
      x.moveTo(0, 0);
      x.lineTo(1600, -110);
      x.lineTo(1600, 110);
      x.closePath();
      x.fill();
    }
    x.restore();
  }
  const sh = t < 1.6 ? (R() - 0.5) * ch * ch * 16 : 0,
    vis = t < 1.6 ? 1 : Math.max(0, 1 - (t - 1.6) * 2.5);
  x.save();
  x.translate(w / 2 + sh, h / 2 + (R() - 0.5) * sh);
  x.globalCompositeOperation = 'lighter';
  if (vis > 0) {
    x.strokeStyle = col;
    x.lineWidth = 2;
    for (const p of G.pp) {
      p.r -= p.s * dt * (1 + ch * 3);
      if (p.r < 30) {
        p.r = rnd(300, 700);
        p.a = R() * TAU;
      }
      x.globalAlpha = vis * 0.6;
      const L = p.r + 14 + ch * 24;
      x.beginPath();
      x.moveTo(Math.cos(p.a) * p.r, Math.sin(p.a) * p.r);
      x.lineTo(Math.cos(p.a) * L, Math.sin(p.a) * L);
      x.stroke();
    }
    for (let i = 0; i < 4; i++) {
      const r = (70 + i * 58) * (0.6 + 0.4 * ch);
      x.save();
      x.rotate((i % 2 ? -1 : 1) * t * (0.6 + i * 0.4) * (1 + ch * 2.5));
      x.globalAlpha = vis * (0.9 - i * 0.15);
      x.lineWidth = i ? 1.5 : 3;
      x.beginPath();
      x.arc(0, 0, r, 0, TAU);
      x.stroke();
      x.fillStyle = col;
      for (let j = 0; j < 24; j++) {
        x.rotate(TAU / 24);
        j % 3 ? x.fillRect(r - 3, -1, 6, 2) : x.fillRect(r - 8, -3, 16, 6);
      }
      x.restore();
    }
    x.save();
    x.rotate(-t * 0.8);
    x.globalAlpha = vis * 0.7;
    x.lineWidth = 2;
    const r2 = 170 * (0.6 + 0.4 * ch);
    for (const o of [0, Math.PI / 3]) {
      x.beginPath();
      for (let j = 0; j < 3; j++) {
        const a = o + (j * TAU) / 3;
        x.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
      }
      x.closePath();
      x.stroke();
    }
    x.restore();
    const cr = 40 + ch * 80,
      g = x.createRadialGradient(0, 0, 0, 0, 0, cr);
    g.addColorStop(0, '#fff');
    g.addColorStop(0.3, gA(col, 0.8));
    g.addColorStop(1, gA(col, 0));
    x.globalAlpha = vis;
    x.fillStyle = g;
    x.beginPath();
    x.arc(0, 0, cr, 0, TAU);
    x.fill();
  }
  if (t >= 1.6 && t < 2.4) {
    const k = (t - 1.6) / 0.8;
    x.globalAlpha = 1;
    x.strokeStyle = col;
    for (let j = 0; j < 3; j++) {
      x.lineWidth = Math.max(0, (30 - j * 8) * (1 - k));
      x.beginPath();
      x.arc(0, 0, k * (900 + j * 200), 0, TAU);
      x.stroke();
    }
  }
  x.restore();
  if (t >= 1.6 && t < 2.1) {
    x.fillStyle = `rgba(255,255,255,${(1 - (t - 1.6) / 0.5) * 0.85})`;
    x.fillRect(0, 0, w, h);
  }
  if (G.cv)
    for (const cv of G.cv) {
      const y = cv.getContext('2d'),
        W = cv.width;
      y.setTransform(1, 0, 0, 1, 0, 0);
      y.clearRect(0, 0, W, W);
      const z = W / (SKN[cv.dataset.s].fx ? 84 : 52);
      y.setTransform(z, 0, 0, z, W / 2, W / 2);
      y.rotate(-Math.PI / 2 + Math.sin(t * 1.5) * 0.12);
      drawShip(y, SKN[cv.dataset.s]);
    }
}

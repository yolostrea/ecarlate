const MEGA = MG.map(([id, n, req2, cd0, txt, sig], i) => {
  const b = MBUFF[i % MBUFF.length],
    cd = +(cd0 * 0.8).toFixed(1);
  return {
    id: 'mg_' + id,
    n,
    req2,
    cd,
    sig,
    sd: txt + ' · ' + b[0],
    d: `Toutes les ${cd} s : ${txt} Bonus : ${b[0]}.`,
    f: b[1]
  };
});
const MCOL = {
  ragna: ['#9fd3ff', '#ffffff'],
  trinity: ['#ffb020', '#ffffff'],
  abysse: ['#ff2340', '#ffffff'],
  meteor: ['#ff6a3d', '#ffe0b0'],
  solaire: ['#ffb020', '#ff2340'],
  glace: ['#7cc7f2', '#ffffff'],
  dragon: ['#ff2340', '#ffffff'],
  cage: ['#ff2340', '#ffffff'],
  armada: ['#ffffff', '#ff2340'],
  broyeur: ['#ffffff', '#ff2340'],
  jugement: ['#ffd36b', '#ffffff'],
  phenix: ['#ff8a3d', '#ffd36b'],
  peste: ['#8fe01f', '#c8ff3d'],
  maelstrom: ['#4fa8e0', '#ffffff'],
  bigbang: ['#ffffff', '#ff2340'],
  colosse: ['#ff2340', '#ffffff'],
  fantome: ['#c9d3ea', '#ffffff'],
  lune: ['#ff2340', '#b0122e'],
  arsenal: ['#ffdca0', '#ffffff'],
  gungnir: ['#ffd36b', '#ffffff'],
  midas: ['#ffd36b', '#fff6d0'],
  echo: ['#7cc7f2', '#ffffff'],
  etoile: ['#ff2340', '#ffffff'],
  ouragan: ['#9fd3ff', '#ffffff'],
  bastion: ['#7cc7f2', '#ffffff'],
  hyperespace: ['#9fd3ff', '#ffffff'],
  ouroboros: ['#ff2340', '#ffffff'],
  arbre: ['#8fe01f', '#ffffff'],
  tapis: ['#ff6a3d', '#ffb020'],
  prisme: ['#ffffff', '#7cc7f2']
};
const FIN = {
  cage: [4, 240, 6],
  maelstrom: [3, 320, 7],
  etoile: [4, 280, 7],
  bastion: [3, 220, 6],
  ouroboros: [2, 220, 6],
  arsenal: [1.4, 200, 6],
  dragon: [6, 260, 8],
  lune: [2.6, 220, 6],
  peste: [4, 280, 6],
  solaire: [0.15, 320, 6],
  bigbang: [0.75, 460, 10],
  glace: [1, 400, 7],
  colosse: [1.4, 320, 8],
  arbre: [1.2, 200, 5],
  abysse: [1.8, 260, 7],
  armada: [1.6, 220, 5],
  broyeur: [4, 220, 6],
  ouragan: [4, 220, 6],
  phenix: [1.2, 200, 6],
  hyperespace: [1, 180, 5],
  midas: [2, 260, 6],
  echo: [1.7, 180, 5],
  fantome: [0.7, 200, 5]
};
const mcol = id => MCOL[(id || '').slice(3)] || [RED, '#ffffff'];
const hsh = s => {
  let h = 7;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return h >>> 0;
};
const SGP = {
  nova: [RED, WHITE],
  sky: ['#9fd3ff', WHITE],
  mis: [WHITE, RED],
  souls: ['#c9d3ea', WHITE],
  ring: [RED, '#ffd36b'],
  meteor: ['#ff6a3d', RED],
  fire: ['#ff6a3d', '#ffb020'],
  poison: ['#8fe01f', '#c8ff3d'],
  ice: ['#7cc7f2', WHITE],
  boom: ['#ffb020', RED],
  blades: [WHITE, '#c9c3be'],
  tesla: ['#9fd3ff', '#e3f4ff'],
  hole: [RED, WHITE],
  heal: ['#8fe01f', WHITE],
  shield: [WHITE, '#7cc7f2'],
  laser: [RED, WHITE],
  spear: ['#ffd36b', WHITE]
};
const SGS = {
  nova: 'poly',
  sky: 'bolt',
  mis: 'burst',
  souls: 'spiral',
  ring: 'dots',
  meteor: 'burst',
  fire: 'petal',
  poison: 'petal',
  ice: 'flake',
  boom: 'star',
  blades: 'cross',
  tesla: 'bolt',
  hole: 'spiral',
  heal: 'petal',
  shield: 'poly',
  laser: 'cross',
  spear: 'cross'
};
function sigil(act, x, y, v) {
  if (VX.length > 70) return;
  const n = 3 + (v % 6),
    c = (SGP[act] || [RED])[(v >> 3) & 1],
    sp = (v & 1 ? 1 : -1) * (1 + ((v >> 4) % 3)),
    R0 = 70 * S.area,
    sty = SGS[act] || 'poly';
  fxv({
    x,
    y,
    l: 0.55,
    m: 0.55,
    d: (q, k) => {
      ctx.rotate(k * sp);
      ctx.strokeStyle = c;
      ctx.fillStyle = c;
      ctx.lineWidth = 2.5;
      const r = R0 * (0.4 + k * 0.8);
      ctx.globalCompositeOperation = 'lighter';
      switch (sty) {
        case 'poly':
          for (const [f, o] of [
            [1, 0],
            [0.6, Math.PI / n]
          ]) {
            ctx.beginPath();
            for (let i = 0; i <= n; i++) {
              const a = (i * TAU) / n + o;
              ctx.lineTo(Math.cos(a) * r * f, Math.sin(a) * r * f);
            }
            ctx.stroke();
          }
          break;
        case 'star':
          starP(n + 2, r, r * 0.4);
          ctx.stroke();
          break;
        case 'burst':
          for (let i = 0; i < n + 2; i++) {
            ctx.save();
            ctx.rotate((i * TAU) / (n + 2));
            pth([
              [r * 0.5, -5],
              [r, 0],
              [r * 0.5, 5]
            ]);
            ctx.fill();
            ctx.restore();
          }
          break;
        case 'petal':
          for (let i = 0; i < n + 1; i++) {
            ctx.save();
            ctx.rotate((i * TAU) / (n + 1));
            ctx.beginPath();
            ctx.ellipse(r * 0.55, 0, r * 0.45, r * 0.15, 0, 0, TAU);
            ctx.stroke();
            ctx.restore();
          }
          break;
        case 'flake':
          for (let i = 0; i < 6; i++) {
            ctx.save();
            ctx.rotate((i * TAU) / 6);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(r, 0);
            ctx.moveTo(r * 0.6, 0);
            ctx.lineTo(r * 0.75, -r * 0.15);
            ctx.moveTo(r * 0.6, 0);
            ctx.lineTo(r * 0.75, r * 0.15);
            ctx.stroke();
            ctx.restore();
          }
          break;
        case 'spiral': {
          const m = Math.min(n, 5);
          for (let j = 0; j < m; j++) {
            ctx.beginPath();
            for (let t = 0; t < 1; t += 0.08) {
              const a = (j * TAU) / m + t * 3;
              ctx.lineTo(Math.cos(a) * t * r, Math.sin(a) * t * r);
            }
            ctx.stroke();
          }
          break;
        }
        case 'dots':
          ctx.beginPath();
          for (let i = 0; i < n * 3; i++) {
            const a = (i * TAU) / (n * 3);
            ctx.moveTo(Math.cos(a) * r + 3, Math.sin(a) * r);
            ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 3, 0, TAU);
          }
          ctx.fill();
          break;
        case 'cross':
          ctx.beginPath();
          for (let i = 0; i < n; i++) {
            const a = (i * Math.PI) / n;
            ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            ctx.lineTo(-Math.cos(a) * r, -Math.sin(a) * r);
          }
          ctx.stroke();
          break;
        case 'bolt':
          ctx.beginPath();
          for (let i = 0; i < n; i++) {
            const a = (i * TAU) / n;
            zig(0, 0, Math.cos(a) * r, Math.sin(a) * r, 4, 8);
          }
          ctx.stroke();
          break;
      }
    }
  });
}
const PAL = {
  fire: ['rgba(255,250,232,1)', 'rgba(255,170,40,.95)', 'rgba(190,20,40,.75)'],
  ice: ['rgba(255,255,255,1)', 'rgba(190,230,255,.92)', 'rgba(50,140,225,.65)'],
  elec: ['rgba(255,255,255,1)', 'rgba(110,170,255,.9)', 'rgba(40,60,200,.6)'],
  gold: ['rgba(255,252,235,1)', 'rgba(255,211,107,.95)', 'rgba(150,100,20,.7)'],
  void: ['rgba(255,255,255,1)', 'rgba(255,35,64,.92)', 'rgba(25,0,6,.9)'],
  tox: ['rgba(245,255,215,1)', 'rgba(200,255,61,.92)', 'rgba(60,130,10,.7)']
};
const MPAL = {
  ragna: 'elec',
  trinity: 'fire',
  abysse: 'void',
  meteor: 'fire',
  solaire: 'fire',
  glace: 'ice',
  dragon: 'fire',
  cage: 'void',
  armada: 'fire',
  broyeur: 'void',
  jugement: 'gold',
  phenix: 'fire',
  peste: 'tox',
  maelstrom: 'ice',
  bigbang: 'void',
  colosse: 'fire',
  fantome: 'ice',
  lune: 'void',
  arsenal: 'gold',
  gungnir: 'gold',
  midas: 'gold',
  echo: 'elec',
  etoile: 'void',
  ouragan: 'elec',
  bastion: 'ice',
  hyperespace: 'elec',
  ouroboros: 'void',
  arbre: 'tox',
  tapis: 'fire',
  prisme: 'ice'
};
const PALC = {
  fire: ['#ffb020', '#ff2340'],
  ice: ['#7cc7f2', '#ffffff'],
  elec: ['#6ea9ff', '#ffffff'],
  gold: ['#ffd36b', '#fff6d0'],
  void: ['#ff2340', '#ffffff'],
  tox: ['#8fe01f', '#c8ff3d']
};
let MGID = '';
function boomX(x, y, r, pk) {
  if (LQ || VX.length > 140) return;
  vScorch(
    x,
    y,
    r * 0.8,
    3.5,
    {
      fire: '255,120,40',
      ice: '124,199,242',
      elec: '110,169,255',
      gold: '255,211,107',
      void: '255,35,64',
      tox: '143,224,31'
    }[pk] || '255,120,40'
  );
  const pal = PAL[pk] || PAL.fire,
    sp = Array.from({ length: 16 }, () => [R() * TAU, rnd(0.6, 1.3)]),
    sm = Array.from({ length: 7 }, (_, i) => [(i * TAU) / 7 + R(), rnd(0.7, 1.2)]);
  VX.push({
    x,
    y,
    l: 1.2,
    m: 1.2,
    nog: 1,
    fa: false,
    sp,
    sm,
    d: (v, k) => {
      ctx.fillStyle = `rgba(0,0,0,${0.4 * (1 - k)})`;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.95, 0, TAU);
      ctx.fill();
      if (k > 0.12) {
        const q = (k - 0.12) / 0.88;
        ctx.fillStyle = `rgba(28,16,20,${0.5 * (1 - q)})`;
        for (const [a, s] of v.sm) {
          const d = r * (0.25 + q * 0.8) * s;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * d, Math.sin(a) * d - q * 40, r * (0.22 + q * 0.4) * s, 0, TAU);
          ctx.fill();
        }
      }
      const f = Math.min(1, k * 6),
        fr = r * (0.35 + f * 0.8) * Math.max(0, 1 - Math.max(0, k - 0.3) * 1.4);
      if (fr > 1) {
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, fr);
        g.addColorStop(0, pal[0]);
        g.addColorStop(0.12, pal[1]);
        g.addColorStop(0.6, pal[2]);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = Math.min(0.85, (1 - k) * 1.5);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, fr, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = pal[1];
      ctx.lineWidth = 3.5 * (1 - k) + 0.5;
      ctx.beginPath();
      for (const [a, s] of v.sp) {
        const d1 = r * (0.25 + k * 1.6 * s),
          d2 = d1 + r * 0.4 * (1 - k);
        ctx.moveTo(Math.cos(a) * d1, Math.sin(a) * d1);
        ctx.lineTo(Math.cos(a) * d2, Math.sin(a) * d2);
      }
      ctx.stroke();
      for (let i = 0; i < 2; i++) {
        const q = Math.min(1, k * (2.4 - i * 0.8));
        ctx.strokeStyle = i ? pal[2] : pal[0];
        ctx.globalAlpha = (1 - q) * 0.9;
        ctx.lineWidth = (i ? 12 : 5) * (1 - q) + 1;
        ctx.beginPath();
        ctx.arc(0, 0, r * (0.3 + q * 1.7), 0, TAU);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (k < 0.12) {
        ctx.fillStyle = pal[0];
        ctx.globalAlpha = 0.8 * (1 - k / 0.12);
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.25 * (1 - k / 0.12) + 6, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
  });
  debris(x, y, 8, r * 0.25, PALC[pk] || PALC.fire);
  if (r > 100) shake = Math.max(shake, Math.min(12, r / 18));
}
let MC = null,
  mcLast = -9,
  MGX = 1,
  PHX = 0,
  GHO = 0,
  ECH = null,
  CP = {},
  BANS = [],
  BANN = 2,
  BANM = false;
function megaCast(m) {
  const c = mcol(m.id),
    h = hsh(m.id),
    n = 5 + (h % 4) * 2,
    sides = 3 + ((h >> 3) % 4);
  fxv({
    l: 1,
    m: 1,
    fa: false,
    d: (v, k) => {
      onP(v);
      const g = Math.min(1, k * 6),
        R0 = 170 * g * (1 + k * 0.25),
        al = Math.min(1, (1 - k) * 2) * 0.85;
      ctx.globalAlpha = al;
      ctx.strokeStyle = c[0];
      ctx.fillStyle = c[0];
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, R0, 0, TAU);
      ctx.stroke();
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, R0 * 0.86, 0, TAU);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, R0 * 0.32, 0, TAU);
      ctx.stroke();
      ctx.save();
      ctx.rotate(-k * 1.6);
      ctx.beginPath();
      for (let i = 0; i < 48; i++) {
        const a = (i * TAU) / 48,
          l = i % 4 ? 0.05 : 0.1;
        ctx.moveTo(Math.cos(a) * R0 * 0.87, Math.sin(a) * R0 * 0.87);
        ctx.lineTo(Math.cos(a) * R0 * (0.87 + l), Math.sin(a) * R0 * (0.87 + l));
      }
      ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.rotate(k * 2.2);
      ctx.lineWidth = 2;
      starP(n, R0 * 0.84, R0 * 0.34);
      ctx.stroke();
      ctx.fillStyle = c[1];
      for (let i = 0; i < n; i++) {
        const a = (i * TAU) / n;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * R0 * 0.84, Math.sin(a) * R0 * 0.84, 5, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
      ctx.save();
      ctx.rotate(-k * 3.4);
      ctx.strokeStyle = c[1];
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= sides; i++) {
        const a = (i * TAU) / sides;
        ctx.lineTo(Math.cos(a) * R0 * 0.5, Math.sin(a) * R0 * 0.5);
      }
      ctx.stroke();
      ctx.restore();
      if (k < 0.6) {
        const q = k / 0.6;
        for (let i = 0; i < 18; i++) {
          const a = (i * TAU) / 18 + k;
          ctx.fillStyle = i % 2 ? c[1] : c[0];
          ctx.globalAlpha = al * (1 - q) * 0.6;
          ctx.save();
          ctx.rotate(a);
          pth([
            [R0 * 0.3, -4],
            [R0 * 0.3 + 60 + q * 700, 0],
            [R0 * 0.3, 4]
          ]);
          ctx.fill();
          ctx.restore();
        }
      }
    }
  });
}
function sigTick(dt) {
  if (MC && (MC.t -= dt) <= 0) MC = null;
  const s0 = SRC;
  for (const v of VX) {
    v.l -= dt;
    if (v.u) {
      if (v.mg) {
        MGX = 1.5;
        MGID = v.mg.slice(3);
      }
      if (v.sr) SRC = v.sr;
      v.u(v, dt);
      MGX = 1;
      SRC = s0;
    }
  }
  VX = VX.filter(v => v.l > 0);
  if (P.dead) return;
  for (const id in SIGE)
    if (EV[id]) {
      SGC[id] = (SGC[id] === undefined ? R() * 2 : SGC[id]) - dt;
      if (SGC[id] <= 0) {
        SGC[id] = SIGE[id][0] * S.cdr;
        const n0 = VX.length;
        SRC = EVN[id].n;
        SIGE[id][1]();
        SRC = s0;
        for (let i = n0; i < VX.length; i++) VX[i].sr = EVN[id].n;
      }
    }
  for (const m of MEGA)
    if (EV[m.id]) {
      SGC[m.id] = (SGC[m.id] === undefined ? 1 + R() * 2 : SGC[m.id]) - dt;
      if (SGC[m.id] <= 0) {
        SGC[m.id] = m.cd * S.cdr;
        const n0 = VX.length;
        MGX = 1.5;
        MGID = m.id.slice(3);
        SRC = m.n;
        megaCast(m);
        m.sig();
        if (FIN[MGID]) {
          const [t, R2, dm] = FIN[MGID];
          fxv({
            l: t,
            m: t,
            d: () => {},
            u: v =>
              fx1(v, () => {
                explode(P.x, P.y, R2, S.dmg * dm);
                flash = Math.max(flash, 0.25);
              })
          });
        }
        MGX = 1;
        SRC = s0;
        for (let i = n0; i < VX.length; i++) {
          VX[i].mg = m.id;
          VX[i].sr = m.n;
        }
      }
    }
}

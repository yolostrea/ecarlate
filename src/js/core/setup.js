const $ = id => document.getElementById(id);
const cv = $('cv'),
  ctx = cv.getContext('2d');
{
  const oa = ctx.arc;
  ctx.arc = function (x, y, r, a0, a1, cc) {
    oa.call(this, x, y, r > 0 ? r : 0, a0, a1, cc);
  };
}
const gc = document.createElement('canvas'),
  gx = gc.getContext('2d');
const gc2 = document.createElement('canvas'),
  gx2 = gc2.getContext('2d');
const vig = document.createElement('canvas'),
  vx = vig.getContext('2d');
const cc = document.createElement('canvas'),
  cx2 = cc.getContext('2d'),
  lowv = document.createElement('canvas');
let R = Math.random;
const TAU = Math.PI * 2,
  rnd = (a, b) => a + R() * (b - a),
  cl = (v, a, b) => (v < a ? a : v > b ? b : v),
  hyp = Math.hypot;
const WW = 2400,
  WH = 1600,
  WAVE_T = 26;
const RED = '#ff2340',
  WHITE = '#f6f1ee',
  BX = '#6e0b1c';
let W = 1,
  H = 1,
  DPR = 1,
  Z = 1,
  shx = 0,
  shy = 0,
  LQ = false;
const fmt = n => Math.round(n).toLocaleString('fr-FR');
const mmss = t => `${(t / 60) | 0}:${String((t % 60) | 0).padStart(2, '0')}`;
const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem(k);
      return v == null ? d : JSON.parse(v);
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }
};

function resize() {
  DPR = Math.min(LQ ? 1 : 2, window.devicePixelRatio || 1);
  W = innerWidth;
  H = innerHeight;
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
  gc.width = Math.max(1, cv.width >> 2);
  gc.height = Math.max(1, cv.height >> 2);
  gc2.width = Math.max(1, cv.width >> 3);
  gc2.height = Math.max(1, cv.height >> 3);
  Z = cl(Math.min(W, H) / 760, 0.55, 1.1);
  cc.width = cv.width;
  cc.height = cv.height;
  lowv.width = cv.width;
  lowv.height = cv.height;
  {
    const lx = lowv.getContext('2d'),
      cx = cv.width / 2,
      cy = cv.height / 2,
      g = lx.createRadialGradient(cx, cy, Math.min(cx, cy) * 0.45, cx, cy, hyp(cx, cy));
    g.addColorStop(0, 'rgba(255,0,40,0)');
    g.addColorStop(1, 'rgba(255,0,40,.6)');
    lx.fillStyle = g;
    lx.fillRect(0, 0, cv.width, cv.height);
  }
  vig.width = cv.width;
  vig.height = cv.height;
  const cx = vig.width / 2,
    cy = vig.height / 2,
    g = vx.createRadialGradient(cx, cy, Math.min(cx, cy) * 0.5, cx, cy, hyp(cx, cy) * 1.05);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,.82)');
  vx.fillStyle = g;
  vx.fillRect(0, 0, vig.width, vig.height);
  if (!LQ) {
    vx.fillStyle = 'rgba(0,0,0,.15)';
    for (let y = 0; y < vig.height; y += 3 * DPR) vx.fillRect(0, y, vig.width, Math.max(1, DPR));
  }
}
addEventListener('resize', resize);
resize();

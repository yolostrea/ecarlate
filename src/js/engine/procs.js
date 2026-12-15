const EVN = Object.fromEntries([...EVO, ...MEGA].map(v => [v.id, v]));
let PRB = {},
  procN = 0;
function clampS() {
  S.area = Math.min(S.area, 2.4);
  S.rate = Math.max(S.rate, 0.035);
  S.multi = Math.min(S.multi, 14);
  S.cdr = Math.max(S.cdr, 0.35);
  S.mag = Math.min(S.mag, 650);
  S.crit = Math.min(S.crit, 0.85);
  S.move = Math.min(S.move, 620);
  S.spd = Math.min(S.spd, 2400);
  S.blife = Math.min(S.blife, 2.5);
}
function buildProcs() {
  clampS();
  PRB = { kill: [], hit: [], timer: [], dash: [], hurt: [], beat: [] };
  for (const v of [...EVO, ...MEGA])
    if (EV[v.id] && v.fx)
      for (const f of v.fx) {
        const T = TRT[f.tr],
          mg = f.p >= 3;
        PRB[T[0]].push({
          v: hsh(v.id),
          act: f.act,
          p: f.p,
          ch: Math.min(1, T[1] * (mg ? 1.5 : 1)),
          icd: f.tr === 't' ? (mg ? 3 : 5) : T[2] * (mg ? 0.8 : 1),
          c: f.tr === 't' ? R() * 2 : 0
        });
      }
}
function runProcs(tr, x = P.x, y = P.y) {
  const L = PRB[tr];
  if (!L || !L.length || P.dead) return;
  for (const q of L) {
    if (q.c > 0 || procN > 8) continue;
    if (R() < q.ch) {
      q.c = q.icd;
      procN++;
      const s0 = SRC;
      SRC = 'Évolutions';
      ACT2[q.act](q.p, x, y);
      SRC = s0;
      sigil(q.act, x, y, q.v || 0);
    }
  }
}
const ACT2 = {
  nova: (p, x, y) => nova(110 + 45 * p, S.dmg * (1.5 + 1.5 * p), x, y, p < 3),
  sky: p => {
    for (let i = 0; i < p; i++) {
      const e = randView();
      if (!e) break;
      BO.push({
        p: [
          [e.x + rnd(-40, 40), e.y - 600],
          [e.x + rnd(-25, 25), e.y - 300],
          [e.x, e.y]
        ],
        l: 0.25,
        m: 0.25
      });
      RG.push({ x: e.x, y: e.y, r: 8, v: 260, l: 0.3, m: 0.3, s: 0.8, c: WHITE });
      hitE(e, S.dmg * (3 + 3 * p), true, undefined, undefined, true);
    }
    sfx('zap');
  },
  mis: (p, x, y) => {
    for (let i = 0; i < 1 + p * 2; i++) {
      const a = R() * TAU;
      MS.push({ x, y, vx: Math.cos(a) * 300, vy: Math.sin(a) * 300, l: 3, tg: null });
    }
  },
  souls: (p, x, y) => {
    for (let i = 0; i < p + 1; i++) {
      const a = R() * TAU;
      MS.push({ x, y, vx: Math.cos(a) * 250, vy: Math.sin(a) * 250, l: 3, tg: null });
    }
  },
  ring: (p, x, y) => ring(x, y, 6 + 6 * p, 0.6 + 0.3 * p, S.spd * 0.6, 0.8),
  meteor: p => {
    for (let i = 0; i < p; i++) {
      const e = randView();
      if (e) AR.push({ x: e.x, y: e.y, t: 0.8, m: 0.8, r: 90 + 20 * p, d: S.dmg * (3 + 2 * p), big: true });
    }
  },
  fire: (p, x, y) => ZN.push({ x, y, r: 45 + 20 * p, l: 2.5, m: 2.5, d: S.dmg * (1 + p), k: 0, c: 'fire' }),
  poison: (p, x, y) => ZN.push({ x, y, r: 60 + 25 * p, l: 3, m: 3, d: S.dmg * (0.8 + 0.8 * p), k: 0, c: 'poison' }),
  ice: (p, x, y) => {
    const r = (120 + 40 * p) * S.area;
    for (const e of E)
      if (!e.dead && hyp(e.x - x, e.y - y) < r) {
        e.frz = Math.max(e.frz || 0, e.type === 'boss' ? 0.3 : 0.8 + 0.4 * p);
        e.slow = 2;
      }
    RG.push({ x, y, r: 10, v: r * 2.5, l: 0.4, m: 0.4, s: 1.2, c: WHITE });
  },
  boom: (p, x, y) => explode(x, y, 55 + 25 * p, S.dmg * (1.5 + 1.5 * p)),
  blades: p => {
    for (let i = 0; i < p; i++) {
      const a = R() * TAU;
      B.push({
        x: P.x,
        y: P.y,
        vx: Math.cos(a) * 650,
        vy: Math.sin(a) * 650,
        l: 2.5,
        p: 1e9,
        rc: 0,
        h: [],
        dm: 1,
        r: 10,
        wb: true,
        hc: 0
      });
    }
  },
  tesla: (p, x, y) => {
    const e = nearest(x, y, 350 + 50 * p);
    if (e) {
      BO.push({
        p: [
          [x, y],
          [e.x, e.y]
        ],
        l: 0.15,
        m: 0.15
      });
      hitE(e, S.dmg * (1 + p), true, undefined, undefined, true);
      if (!e.dead) arc(e, S.dmg * (0.5 + 0.4 * p));
      sfx('zap');
    }
  },
  hole: (p, x, y) => HO.push({ x, y, l: 1 + 0.5 * p, m: 1 + 0.5 * p, k: 0, r: 130 + 40 * p }),
  heal: p => {
    P.hp = Math.min(P.mhp, P.hp + 2 + 3 * p);
  },
  shield: () => {
    if (!P.sh) {
      P.sh = true;
      RG.push({ x: P.x, y: P.y, r: 40, v: 60, l: 0.4, m: 0.4, s: 0.8, c: WHITE });
    }
  },
  laser: p => {
    const a0 = R() * TAU;
    for (let i = 0; i < 4; i++)
      LZ.push({ l: 0.4 + 0.15 * p, m: 0.4 + 0.15 * p, w: 10 + 4 * p, k: 0, rot: true, a0, off: (i * TAU) / 4 });
  },
  spear: p => {
    for (let i = 0; i < p; i++) {
      const a = P.a + rnd(-0.2, 0.2);
      B.push({
        x: P.x,
        y: P.y,
        vx: Math.cos(a) * S.spd * 1.1,
        vy: Math.sin(a) * S.spd * 1.1,
        l: 1.2,
        p: 99,
        rc: 0,
        h: [],
        dm: 2 + p,
        r: 7,
        jv: true
      });
    }
  }
};

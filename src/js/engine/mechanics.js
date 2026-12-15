/* ---------- MÉCANIQUES ---------- */
function aimAngle() {
  if (!touchMode && mouseUsed) {
    const z = Z * (1 + zp);
    return Math.atan2((my - H / 2) / z + cam.y - P.y, (mx - W / 2) / z + cam.x - P.x);
  }
  let bt = null,
    bd = 800;
  for (const e of E) {
    if (e.dead) continue;
    const d = hyp(e.x - P.x, e.y - P.y) - e.r;
    if (d < bd) {
      bd = d;
      bt = e;
    }
  }
  return bt ? Math.atan2(bt.y - P.y, bt.x - P.x) : P.a;
}
function dash() {
  if (P.dead) return;
  if (P.dcd > 0) {
    if (P.chg > 0) P.chg--;
    else return;
  } else P.dcd = S.dashCd;
  RS.dashes++;
  let [x, y] = inputVec();
  if (!x && !y) {
    x = Math.cos(P.a);
    y = Math.sin(P.a);
  }
  const d = hyp(x, y);
  P.dx = (x / d) * 1350;
  P.dy = (y / d) * 1350;
  P.dt = 0.16;
  P.inv = Math.max(P.inv, 0.28 + 0.1 * S.ghost);
  dashId++;
  if (CP.dash) CP.dash(x / d, y / d);
  RG.push({ x: P.x, y: P.y, r: 8, v: 420, l: 0.3, m: 0.3, s: 0.5, c: WHITE });
  shake = Math.max(shake, 4);
  sfx('dash');
}
function fire() {
  const n = S.multi,
    sp = n > 1 ? Math.min(0.55, 0.12 * (n - 1)) : 0;
  for (let i = 0; i < n; i++) {
    const a = P.a + (n > 1 ? -sp / 2 + (sp * i) / (n - 1) : 0) + rnd(-0.025, 0.025);
    B.push({
      x: P.x + Math.cos(a) * 16,
      y: P.y + Math.sin(a) * 16,
      vx: Math.cos(a) * S.spd,
      vy: Math.sin(a) * S.spd,
      l: S.blife,
      p: S.pierce,
      rc: S.ric,
      h: [],
      dm: 1,
      r: 4 + S.big * 4
    });
  }
  if (S.mirror)
    for (const o of S.mirror > 1 ? [Math.PI, Math.PI / 2, -Math.PI / 2] : [Math.PI]) {
      const a = P.a + o;
      B.push({
        x: P.x,
        y: P.y,
        vx: Math.cos(a) * S.spd,
        vy: Math.sin(a) * S.spd,
        l: S.blife,
        p: S.pierce,
        rc: 0,
        h: [],
        dm: 0.6,
        r: 4 + S.big * 4
      });
    }
  if (GHO > 0)
    for (let g = 0; g < 4; g++) {
      const ga = time * 1.5 + (g * TAU) / 4;
      B.push({
        x: P.x + Math.cos(ga) * 80,
        y: P.y + Math.sin(ga) * 80,
        vx: Math.cos(P.a) * S.spd,
        vy: Math.sin(P.a) * S.spd,
        l: S.blife,
        p: S.pierce,
        rc: 0,
        h: [],
        dm: 0.55,
        r: 3 + S.big * 4
      });
    }
  FX.push({
    x: P.x + Math.cos(P.a) * 18,
    y: P.y + Math.sin(P.a) * 18,
    vx: Math.cos(P.a) * 200,
    vy: Math.sin(P.a) * 200,
    l: 0.06,
    m: 0.06,
    s: 5,
    c: WHITE
  });
  P.mf = 0.06;
  sfx('shoot');
}
function spawnPos() {
  const rad = hyp(W, H) / 2 / Z + 30;
  for (let k = 0; k < 8; k++) {
    const a = R() * TAU,
      x = cl(P.x + Math.cos(a) * rad, 40, WW - 40),
      y = cl(P.y + Math.sin(a) * rad, 40, WH - 40);
    if (hyp(x - P.x, y - P.y) > 280) return [x, y];
  }
  return [P.x < WW / 2 ? WW - 60 : 60, P.y < WH / 2 ? WH - 60 : 60];
}
function pickType() {
  const hk = 1 + HI() * 0.1,
    w = [
      ['dard', 5],
      ['essaim', wave >= 2 ? 3 : 0],
      ['tireur', wave >= 2 ? 1.6 * hk : 0],
      ['brute', wave >= 3 ? 1.2 * hk : 0],
      ['lance', wave >= 4 ? 1.4 * hk : 0],
      ['kamikaze', wave >= 3 ? 1.1 : 0],
      ['spectre', wave >= 5 ? 1 * hk : 0],
      ['sentinelle', wave >= 6 ? 0.9 * hk : 0],
      ['nid', wave >= 7 ? 0.45 * hk : 0],
      ['gardien', wave >= 9 ? 0.55 * hk : 0],
      ['sniper', wave >= 11 ? 0.7 * hk : 0]
    ];
  let t = R() * w.reduce((s, x) => s + x[1], 0);
  for (const [k, v] of w) {
    t -= v;
    if (t < 0) return k;
  }
  return 'dard';
}
function spawnE(type, x, y, bk, fe) {
  const T = ET[type],
    hm = (type === 'boss' ? 1 + (wave / 4 - 1) * 0.75 : 1 + (wave - 1) * 0.15) * Math.pow(1.12, HI());
  const e = {
    id: ++eid,
    type,
    x,
    y,
    vx: 0,
    vy: 0,
    r: T.r,
    hp: T.hp * hm,
    mhp: T.hp * hm,
    spd: T.spd * (1 + Math.min(wave, 30) * 0.02) * rnd(0.9, 1.1),
    fl: 0,
    t: R() * 9,
    cd: rnd(1.2, 2.6),
    s: 0,
    k: 0,
    st: 0,
    sp: 0,
    a: R() * TAU,
    ax: 1,
    ay: 0,
    dh: -1,
    oc: 0,
    tx: 0,
    ty: 0,
    steer: 2,
    dead: false
  };
  if (type !== 'boss' && (fe || (MOD.eli && R() < 0.22) || (wave >= 8 && R() < Math.min(0.35, (wave - 7) * 0.025)))) {
    e.el = true;
    e.hp *= 3;
    e.mhp *= 3;
    e.r *= 1.3;
    e.spd *= 1.15;
    e.af = ['rap', 'bli', 'exp', 'inv'][(R() * 4) | 0];
    if (e.af === 'rap') e.spd *= 1.5;
    if (e.af === 'bli') {
      e.hp *= 1.8;
      e.mhp *= 1.8;
    }
  }
  if (type === 'boss') {
    const K = BOSSK[bk || 'mono'];
    e.bk = bk || 'mono';
    e.hp *= K.hp;
    e.mhp *= K.hp;
    e.r = K.r;
    if (DEF) {
      const D = DEFS.find(d => d.id === DEF.id);
      e.hp = e.mhp = D.hp;
    }
  }
  if (MOD.pv) {
    e.hp *= 1.4;
    e.mhp *= 1.4;
  }
  if (MOD.rage && type === 'boss') e.enr = 1;
  E.push(e);
  if (type === 'boss') {
    boss = e;
    e.cd = 2;
  }
  return e;
}
const auraR = () => (70 + S.aura * 22) * (EV.e_sun ? 2 : 1);
const healMul = () => (wave > 15 ? Math.max(0.3, 1 - 0.03 * (wave - 15)) : 1);
function dmgMul() {
  let m = 1;
  if (S.fury && (EV.e_berserk || P.hp < P.mhp * 0.4)) m *= 1 + 0.3 * S.fury;
  if (EV.e_berserk) m *= 1 + Math.min(combo, 100) * 0.004;
  if (S.fever) m *= 1 + Math.min(combo, 100) * 0.003 * S.fever;
  return m * (DB.dm || 1) * MGX * (1 + 0.02 * Math.max(0, lvl - 1));
}
function nearest(x, y, max) {
  let bt = null,
    bd = max;
  for (const e of E) {
    if (e.dead) continue;
    const d = hyp(e.x - x, e.y - y);
    if (d < bd) {
      bd = d;
      bt = e;
    }
  }
  return bt;
}
function droneXY(i) {
  const a = P.da + (i * TAU) / S.drone;
  return [P.x + Math.cos(a) * 44, P.y + Math.sin(a) * 44];
}
function nova(r, d, x = P.x, y = P.y, q) {
  r *= S.area;
  for (const o of E)
    if (!o.dead && hyp(o.x - x, o.y - y) < r + o.r) {
      const dd = hyp(o.x - x, o.y - y) || 1;
      if (o.type !== 'boss') {
        o.vx += ((o.x - x) / dd) * 520;
        o.vy += ((o.y - y) / dd) * 520;
      }
      if (EV.e_zero) o.frz = o.type === 'boss' ? 0.6 : 1.8;
      hitE(o, d, true);
    }
  for (const b of EB) if (hyp(b.x - x, b.y - y) < r) b.l = 0;
  RG.push({ x, y, r: 20, v: r * 2.6, l: 0.45, m: 0.45, s: q ? 0.7 : 1.6, c: WHITE });
  if (!q) {
    shake = Math.max(shake, 7);
    sfx('pulse');
  }
}
function ring(x, y, n, dm, sp, l) {
  const o = R() * TAU;
  for (let i = 0; i < n; i++) {
    const a = o + (i * TAU) / n;
    B.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, l, p: 0, rc: 0, h: [], dm, r: 4 });
  }
}
const frR = () => (110 + 30 * S.frostf) * S.area * (EV.e_glacier ? 2 : 1);
function randView() {
  const vw = W / 2 / Z,
    vh = H / 2 / Z,
    c = E.filter(e => !e.dead && Math.abs(e.x - cam.x) < vw && Math.abs(e.y - cam.y) < vh);
  return c.length ? c[(R() * c.length) | 0] : null;
}
function powers(dt) {
  dt /= S.cdr;
  const T = P.tm;
  if (S.mis && (T.mis -= dt) <= 0) {
    T.mis = 1.4 - S.mis * 0.15;
    if (E.length)
      for (let i = 0; i <= S.mis * (EV.e_nuke ? 2 : 1); i++) {
        const a = P.a + Math.PI + rnd(-1.4, 1.4);
        MS.push({ x: P.x, y: P.y, vx: Math.cos(a) * 320, vy: Math.sin(a) * 320, l: 3, tg: null });
      }
  }
  {
    const T = P.tm,
      tk = (k, c) => {
        T[k] = (T[k] || 0) - dt;
        if (T[k] <= 0) {
          T[k] = c;
          return true;
        }
        return false;
      };
    if (S.ring && tk('ring', EV.e_vortex ? 1 : 3.2 - S.ring * 0.3))
      ring(P.x, P.y, 8 + 4 * S.ring, 0.8, S.spd * 0.6, 0.9);
    if (S.shot && tk('shot', 1.6)) {
      const n = (6 + 2 * S.shot) * (EV.e_arsenal ? 2 : 1);
      for (const o of EV.e_arsenal ? [0, Math.PI / 2, Math.PI, -Math.PI / 2] : [0])
        for (let i = 0; i < n; i++) {
          const a = P.a + o + rnd(-0.35, 0.35),
            v = S.spd * rnd(0.7, 1.1);
          B.push({
            x: P.x,
            y: P.y,
            vx: Math.cos(a) * v,
            vy: Math.sin(a) * v,
            l: 0.32,
            p: 0,
            rc: 0,
            h: [],
            dm: 0.75,
            r: 4
          });
        }
      sfx('kill');
      shake = Math.max(shake, 3);
    }
    if (S.boom2 && tk('bm', 1.8))
      for (let i = 0; i < S.boom2; i++) {
        const a = P.a + (i - (S.boom2 - 1) / 2) * 0.45;
        BM.push({
          x: P.x,
          y: P.y,
          vx: Math.cos(a) * 820,
          vy: Math.sin(a) * 820,
          t: 0,
          h: [],
          hc: 0,
          r: EV.e_return ? 26 : 14
        });
      }
    if (S.spiral) {
      P.spa = (P.spa || 0) + dt * 6;
      if (tk('sp', 0.09)) {
        const n = S.spiral * (EV.e_vortex ? 2 : 1);
        for (let i = 0; i < n; i++) {
          const a = P.spa + (i * TAU) / n;
          B.push({
            x: P.x,
            y: P.y,
            vx: Math.cos(a) * S.spd * 0.55,
            vy: Math.sin(a) * S.spd * 0.55,
            l: 0.8,
            p: 0,
            rc: 0,
            h: [],
            dm: 0.5,
            r: 4
          });
        }
      }
    }
    if (S.art && tk('art', 2.2))
      for (let i = 0; i < S.art; i++) {
        const e = randView();
        if (e)
          AR.push({ x: e.x + rnd(-20, 20), y: e.y + rnd(-20, 20), t: 0.7, m: 0.7, r: 70, d: S.dmg * (2.5 + S.art) });
      }
    if (S.meteor && tk('met', EV.e_comet ? 0.45 : 3)) {
      const vw = W / 2 / Z,
        vh = H / 2 / Z;
      for (let i = 0; i < (EV.e_comet ? 2 : 2 * S.meteor); i++)
        AR.push({
          x: cl(cam.x + rnd(-vw, vw), 30, WW - 30),
          y: cl(cam.y + rnd(-vh, vh), 30, WH - 30),
          t: 1,
          m: 1,
          r: 110,
          d: S.dmg * (4 + S.meteor),
          big: true
        });
    }
    if (S.turret && tk('tu', EV.e_fortress ? 3 : 8)) {
      TU.push({ x: P.x, y: P.y, l: EV.e_fortress ? 1e9 : 10, k: 0, a: P.a });
      const cap = EV.e_fortress ? 6 : S.turret;
      while (TU.length > cap) TU.shift();
    }
    if (S.fire && hyp(P.vx, P.vy) > 60 && tk('fz', 0.12))
      ZN.push({
        x: P.x,
        y: P.y,
        r: 28,
        l: 1.6 + S.fire * 0.5,
        m: 1.6 + S.fire * 0.5,
        d: S.dmg * (0.6 + 0.4 * S.fire) * (EV.e_inferno ? 3 : 1),
        k: 0,
        c: 'fire'
      });
    if (S.poisonc && tk('pc', 4)) {
      const e = nearest(P.x, P.y, 650);
      if (e)
        ZN.push({
          x: e.x,
          y: e.y,
          r: (90 + 20 * S.poisonc) * (EV.e_plague ? 2 : 1),
          l: 3.5,
          m: 3.5,
          d: S.dmg * (0.8 + 0.5 * S.poisonc),
          k: 0,
          c: 'poison'
        });
    }
    if (S.whip && tk('wh', EV.e_whirl ? 0.5 : 1.25 - S.whip * 0.1)) {
      const rr = (150 + 15 * S.whip) * S.area,
        full = !!EV.e_whirl;
      P.ws = -(P.ws || 1);
      SL.push({ a: P.a, l: 0.18, m: 0.18, r: rr, full, s: P.ws });
      for (const e of E) {
        if (e.dead) continue;
        const dx = e.x - P.x,
          dy = e.y - P.y,
          dd = hyp(dx, dy);
        if (dd > rr + e.r) continue;
        let da = Math.atan2(dy, dx) - P.a;
        da = Math.atan2(Math.sin(da), Math.cos(da));
        if (full || Math.abs(da) < 1.1) hitE(e, S.dmg * (1.5 + 0.8 * S.whip), false, dx, dy);
      }
      sfx('dash');
    }
    if (S.moon) P.ma = (P.ma || 0) + dt * (EV.e_eclipse ? 2.4 : 1.2);
    if (S.beam4 && !EV.e_grid && tk('b4', 5))
      for (let i = 0; i < 4; i++) LZ.push({ l: 0.8, m: 0.8, w: 14, k: 0, rot: true, a0: P.a, off: (i * TAU) / 4 });
    if (EV.e_grid && !LZ.some(z => z.grid))
      for (let i = 0; i < 8; i++)
        LZ.push({ grid: true, perm: true, l: 1, m: 1, w: 12, k: 0, rot: true, a0: 0, off: (i * TAU) / 8 });
    if (S.spear && tk('jv', 1.1)) {
      const n = EV.e_javelin ? 3 : 1;
      for (let i = 0; i < n; i++) {
        const a = P.a + (i - (n - 1) / 2) * 0.15;
        B.push({
          x: P.x,
          y: P.y,
          vx: Math.cos(a) * S.spd * 1.1,
          vy: Math.sin(a) * S.spd * 1.1,
          l: 1.3,
          p: 99,
          rc: 0,
          h: [],
          dm: 2.5 + 0.6 * S.spear,
          r: 7,
          jv: true,
          jx: !!EV.e_javelin
        });
      }
    }
    if (S.decoy && tk('dc', EV.e_holo ? 4 : 10 - S.decoy)) DEC.push({ x: P.x, y: P.y, l: 4, m: 4 });
    if (S.tesla && tk('ts', EV.e_thunder ? 0.18 : 0.75 - S.tesla * 0.08)) {
      const e = nearest(P.x, P.y, (240 + 20 * S.tesla) * (EV.e_thunder ? 2 : 1));
      if (e) {
        BO.push({
          p: [
            [P.x, P.y],
            [e.x, e.y]
          ],
          l: 0.15,
          m: 0.15
        });
        hitE(e, S.dmg * (1 + 0.5 * S.tesla), true, undefined, undefined, true);
        if (!e.dead) arc(e, S.dmg * 0.6);
        sfx('zap');
      }
    }
    if (S.blades && tk('bl', EV.e_buzz ? 2 : 4.5)) {
      for (let i = 0; i < S.blades * (EV.e_buzz ? 3 : 1); i++) {
        const a = R() * TAU;
        B.push({
          x: P.x,
          y: P.y,
          vx: Math.cos(a) * 650,
          vy: Math.sin(a) * 650,
          l: EV.e_buzz ? 1e9 : 3.5,
          p: 1e9,
          rc: 0,
          h: [],
          dm: 1.2,
          r: 10,
          wb: true,
          hc: 0
        });
      }
      if (EV.e_buzz) {
        let c = 0;
        for (let i = B.length - 1; i >= 0; i--) if (B[i].wb && ++c > 27) B[i].l = 0;
      }
    }
    if (S.grav && tk('gv', EV.e_horizon ? 2 : 6 - S.grav)) {
      const r = (300 + 40 * S.grav) * (EV.e_horizon ? 2 : 1) * S.area;
      for (const e of E) {
        if (e.dead || e.type === 'boss') continue;
        const dx = P.x - e.x,
          dy = P.y - e.y,
          d = hyp(dx, dy);
        if (d < r && d > 50) {
          e.x += dx * 0.6;
          e.y += dy * 0.6;
        }
      }
      RG.push({ x: P.x, y: P.y, r, v: -r * 1.6, l: 0.35, m: 0.35, s: 1.5, c: WHITE });
      nova(160, S.dmg * (2 + S.grav));
    }
    if (S.beat && beatQ)
      nova(
        EV.e_supernova ? 260 : 80 + 30 * S.beat,
        S.dmg * (0.8 + 0.5 * S.beat) * (EV.e_supernova ? 3 : 1),
        P.x,
        P.y,
        !EV.e_supernova
      );
    if (beatQ) runProcs('beat');
    beatQ = false;
    for (const k in PRB) for (const q of PRB[k]) q.c -= dt;
    runProcs('timer');
  }
  if (EV.e_anni && !LZ.some(z => z.perm && !z.grid)) LZ.push({ perm: true, l: 1, m: 1, w: 46, k: 0 });
  if (EV.e_sing && !HO.some(h => h.perm)) HO.push({ perm: true, x: P.x, y: P.y, l: 1, m: 1, k: 0, r: 320 });
  if (EV.e_immo && P.rev && (P.revT += dt) > 45) {
    P.rev = false;
    P.revT = 0;
    banner('PHÉNIX RECHARGÉ', '');
  }
  if (S.las && (T.las -= dt) <= 0) {
    T.las = 3.4 - S.las * 0.55;
    LZ.push({ l: 0.5, m: 0.5, w: 12 + S.las * 7, k: 0 });
    sfx('lance');
  }
  if (S.mine && (T.mine -= dt) <= 0 && (EV.e_carpet || hyp(P.vx, P.vy) > 60)) {
    T.mine = EV.e_carpet ? 0.16 : 0.95 - S.mine * 0.2;
    MN.push({ x: P.x, y: P.y, l: 12, arm: 0.35 });
    if (MN.length > 60) MN.shift();
  }
  if (S.aura && (T.aura -= dt) <= 0) {
    T.aura = 0.25;
    const r = auraR();
    for (const e of E)
      if (!e.dead && hyp(e.x - P.x, e.y - P.y) < r + e.r)
        hitE(e, S.dmg * (0.3 + S.aura * 0.18) * (EV.e_sun ? 3 : 1), true);
  }
  if (S.nova && (T.nova -= dt) <= 0) {
    T.nova = EV.e_zero ? 2.4 : 4.6 - S.nova * 0.9;
    nova(170 + S.nova * 55, S.dmg * (1.5 + S.nova));
  }
  if (S.sky && (T.sky -= dt) <= 0) {
    T.sky = EV.e_storm ? 0.4 : 2.7 - S.sky * 0.45;
    const vw = W / 2 / Z,
      vh = H / 2 / Z,
      c = E.filter(e => !e.dead && Math.abs(e.x - cam.x) < vw && Math.abs(e.y - cam.y) < vh);
    for (let i = 0; i < Math.min(c.length, 1 + (S.sky >> 1)); i++) {
      const e = c[(R() * c.length) | 0],
        pts = [];
      for (let k = 0; k <= 6; k++) pts.push([e.x + (k < 6 ? rnd(-30, 30) : 0), e.y - 600 + k * 100]);
      BO.push({ p: pts, l: 0.3, m: 0.3 });
      RG.push({ x: e.x, y: e.y, r: 8, v: 260, l: 0.3, m: 0.3, s: 0.8, c: WHITE });
      hitE(e, S.dmg * (3 + S.sky * 1.5), true);
      shake = Math.max(shake, 5);
      sfx('zap');
    }
  }
  if (S.hole && (T.hole -= dt) <= 0) {
    T.hole = 8.5 - S.hole * 1.6;
    const l = 2.6 + S.hole * 0.6;
    HO.push({
      x: cl(P.x + Math.cos(P.a) * 280, 40, WW - 40),
      y: cl(P.y + Math.sin(P.a) * 280, 40, WH - 40),
      l,
      m: l,
      k: 0,
      r: 180 + S.hole * 40
    });
    sfx('pulse');
  }
  if (S.drone) {
    P.da += dt * 1.3;
    if ((T.dr -= dt) <= 0) {
      T.dr = EV.e_legion ? 0.3 : 0.42;
      for (let i = 0; i < S.drone; i++) {
        const [dx, dy] = droneXY(i),
          e = nearest(dx, dy, 650);
        if (e) {
          const a0 = Math.atan2(e.y - dy, e.x - dx);
          for (const o of EV.e_legion ? [-0.12, 0, 0.12] : [0]) {
            const a = a0 + o;
            B.push({
              x: dx,
              y: dy,
              vx: Math.cos(a) * S.spd,
              vy: Math.sin(a) * S.spd,
              l: 0.9,
              p: 0,
              rc: 0,
              h: [],
              dm: 0.7,
              r: 4
            });
          }
        }
      }
    }
  }
  if (S.shield && !P.sh) {
    P.tsh += dt;
    if (P.tsh >= (EV.e_immo ? 2.5 : 10 - S.shield * 2.2)) {
      P.sh = true;
      P.tsh = 0;
      RG.push({ x: P.x, y: P.y, r: 40, v: 60, l: 0.4, m: 0.4, s: 0.8, c: WHITE });
    }
  }
}
function powStep(dt) {
  for (const m of MS) {
    m.l -= dt;
    if ((!m.tg || m.tg.dead) && R() < 0.35) m.tg = nearest(m.x, m.y, 900);
    if (m.tg) {
      const dx = m.tg.x - m.x,
        dy = m.tg.y - m.y,
        d = hyp(dx, dy) || 1,
        k = Math.min(1, dt * 6);
      m.vx += ((dx / d) * 650 - m.vx) * k;
      m.vy += ((dy / d) * 650 - m.vy) * k;
      if (d < m.tg.r + 8) {
        m.l = 0;
        explode(m.x, m.y, (55 + S.mis * 8) * (EV.e_nuke ? 2 : 1), S.dmg * (1.6 + S.mis * 0.4) * (EV.e_nuke ? 1.5 : 1));
        sfx('kill');
      }
    }
    m.x += m.vx * dt;
    m.y += m.vy * dt;
    if (R() < 0.8)
      FX.push({ x: m.x, y: m.y, vx: -m.vx * 0.1, vy: -m.vy * 0.1, l: 0.25, m: 0.25, s: 2, c: R() < 0.5 ? WHITE : RED });
  }
  MS = MS.filter(m => m.l > 0);
  for (const z of LZ) {
    if (!z.perm) z.l -= dt;
    z.k -= dt;
    if (z.k > 0 || P.dead) continue;
    z.k = 0.08;
    const an = z.rot ? z.a0 + (z.grid ? time * 1.2 : (z.m - z.l) * 2.5) + z.off : P.a,
      c = Math.cos(an),
      s = Math.sin(an);
    for (const e of E) {
      if (e.dead) continue;
      const ex = e.x - P.x,
        ey = e.y - P.y,
        t = ex * c + ey * s;
      if (t < 0 || t > 1500) continue;
      if (Math.abs(ex * s - ey * c) < e.r + z.w / 2) hitE(e, S.dmg * (0.5 + S.las * 0.3), true);
    }
  }
  LZ = LZ.filter(z => z.l > 0);
  for (const n of MN) {
    n.l -= dt;
    n.arm -= dt;
    if (n.arm > 0) continue;
    for (const e of E)
      if (!e.dead && hyp(e.x - n.x, e.y - n.y) < e.r + 16) {
        n.l = 0;
        explode(n.x, n.y, (70 + S.mine * 18) * (EV.e_carpet ? 1.5 : 1), S.dmg * (2 + S.mine * 1.2));
        sfx('kill');
        shake = Math.max(shake, 6);
        break;
      }
  }
  MN = MN.filter(n => n.l > 0);
  for (const h of HO) {
    if (h.perm) {
      const tx = cl(P.x + Math.cos(P.a) * 330, 40, WW - 40),
        ty = cl(P.y + Math.sin(P.a) * 330, 40, WH - 40),
        k = Math.min(1, dt * 2.5);
      h.x += (tx - h.x) * k;
      h.y += (ty - h.y) * k;
    } else h.l -= dt;
    h.k -= dt;
    const tick = h.k <= 0;
    if (tick) h.k = 0.2;
    for (const e of E) {
      if (e.dead) continue;
      const dx = h.x - e.x,
        dy = h.y - e.y,
        d = hyp(dx, dy) || 1;
      if (d > h.r) continue;
      if (e.type !== 'boss') {
        const f = Math.min((1 - d / h.r) * 900 * dt, d);
        e.x += (dx / d) * f;
        e.y += (dy / d) * f;
      }
      if (tick && d < 60 + e.r) hitE(e, S.dmg * (0.5 + S.hole * 0.35) * (h.perm ? 2 : 1), true);
    }
    if (R() < 0.9) {
      const a = R() * TAU,
        r = h.r * rnd(0.6, 1);
      FX.push({
        x: h.x + Math.cos(a) * r,
        y: h.y + Math.sin(a) * r,
        vx: -Math.cos(a) * r * 1.5 - Math.sin(a) * 120,
        vy: -Math.sin(a) * r * 1.5 + Math.cos(a) * 120,
        l: 0.5,
        m: 0.5,
        s: 1.5,
        c: R() < 0.4 ? WHITE : RED
      });
    }
    if (h.l <= 0 && !h.perm) explode(h.x, h.y, h.r * 0.7, S.dmg * (3 + S.hole));
  }
  HO = HO.filter(h => h.l > 0);
  for (const z of ZN) {
    z.l -= dt;
    z.k -= dt;
    if (z.k > 0) continue;
    z.k = 0.25;
    const r = z.r * S.area;
    for (const e of E)
      if (!e.dead && hyp(e.x - z.x, e.y - z.y) < r + e.r) {
        if (z.c === 'poison') {
          e.psn = Math.min(10, (e.psn || 0) + 1);
          e.pt = 4;
        }
        hitE(e, z.d * 0.25, true, undefined, undefined, true);
      }
  }
  ZN = ZN.filter(z => z.l > 0);
  if (ZN.length > 220) ZN.splice(0, ZN.length - 220);
  for (const a of AR) {
    a.t -= dt;
    if (a.t <= 0) {
      explode(a.x, a.y, a.r, a.d);
      if (a.big) {
        shake = Math.max(shake, 8);
        debris(a.x, a.y, 10, 20);
        sfx('boom');
      } else sfx('kill');
    }
  }
  AR = AR.filter(a => a.t > 0);
  for (const b of BM) {
    b.t += dt;
    if ((b.hc -= dt) <= 0) {
      b.hc = 0.25;
      b.h = [];
    }
    if (b.t > 0.45) {
      const dx = P.x - b.x,
        dy = P.y - b.y,
        d = hyp(dx, dy) || 1,
        k = Math.min(1, dt * 5);
      b.vx += ((dx / d) * 950 - b.vx) * k;
      b.vy += ((dy / d) * 950 - b.vy) * k;
      if (d < 22 && b.t > 0.6) b.t = 99;
    } else {
      const f = Math.exp(-dt * 2.2);
      b.vx *= f;
      b.vy *= f;
    }
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    for (const e of E)
      if (!e.dead && !b.h.includes(e.id) && hyp(e.x - b.x, e.y - b.y) < e.r + b.r) {
        b.h.push(e.id);
        hitE(e, S.dmg * (1.4 + 0.3 * S.boom2) * (EV.e_return ? 3 : 1), false, b.vx, b.vy);
      }
  }
  BM = BM.filter(b => b.t < 4);
  for (const t of TU) {
    t.l -= dt;
    if ((t.k -= dt) <= 0) {
      t.k = EV.e_fortress ? 0.25 : 0.4;
      const e = nearest(t.x, t.y, 600);
      if (e) {
        const a0 = Math.atan2(e.y - t.y, e.x - t.x);
        t.a = a0;
        for (const o of EV.e_fortress ? [-0.1, 0, 0.1] : [0]) {
          const a = a0 + o;
          B.push({
            x: t.x,
            y: t.y,
            vx: Math.cos(a) * S.spd,
            vy: Math.sin(a) * S.spd,
            l: 0.8,
            p: 0,
            rc: 0,
            h: [],
            dm: 0.8,
            r: 4
          });
        }
      }
    }
  }
  TU = TU.filter(t => t.l > 0);
  for (const k of DEC) {
    k.l -= dt;
    if (k.l <= 0) {
      explode(k.x, k.y, (150 + 30 * S.decoy) * (EV.e_holo ? 3 : 1), S.dmg * (4 + 2 * S.decoy));
      shake = Math.max(shake, 12);
      sfx('boom');
    }
  }
  DEC = DEC.filter(k => k.l > 0);
  for (const q of SL) q.l -= dt;
  SL = SL.filter(q => q.l > 0);
  if (HO.length > 8) HO = HO.filter(h => h.perm).concat(HO.filter(h => !h.perm).slice(-7));
  if (LZ.length > 20) LZ = LZ.filter(z => z.perm).concat(LZ.filter(z => !z.perm).slice(-12));
  if (MS.length > 80) MS = MS.slice(-80);
  if (AR.length > 40) AR = AR.slice(-40);
  if (ZN.length > 120) ZN = ZN.slice(-120);
  if (RG.length > 120) RG = RG.slice(-120);
  if (BO.length > 40) BO = BO.slice(-40);
  if (TX.length > 60) TX = TX.slice(-60);
  if (S.moon && !P.dead) {
    const n = S.moon * (EV.e_eclipse ? 3 : 1);
    for (let i = 0; i < n; i++) {
      const a = (P.ma || 0) + (i * TAU) / n,
        ox = P.x + Math.cos(a) * 150,
        oy = P.y + Math.sin(a) * 150;
      for (const e of E)
        if (!e.dead && !(e.oc2 > 0) && hyp(e.x - ox, e.y - oy) < e.r + 20) {
          e.oc2 = 0.5;
          hitE(e, S.dmg * (2 + S.moon), false, e.x - P.x, e.y - P.y);
        }
    }
  }
}
const HI = () => Math.max(0, wave - 10),
  HD = () => 1 + HI() * 0.08;
function shootE(x, y, a, sp) {
  sp *= (1 - 0.15 * S.chrono) * (1 + HI() * 0.02) * (MOD.vit ? 1.3 : 1);
  EB.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, l: 5 });
}
function burst(x, y, n, pow) {
  if (LQ) n = (n / 3) | 0;
  for (let i = 0; i < n; i++) {
    const a = R() * TAU,
      s = rnd(80, 520) * pow,
      c = R() < 0.35 ? WHITE : R() < 0.7 ? RED : '#b00d2a';
    FX.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: rnd(0.25, 0.7), m: 0.7, s: rnd(1.5, 3.5), c, dr: 3 });
  }
}
function sparks(x, y, n, c) {
  for (let i = 0; i < n; i++) {
    const a = R() * TAU,
      s = rnd(150, 450);
    FX.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 0.15, m: 0.15, s: 1.5, c, dr: 6 });
  }
}

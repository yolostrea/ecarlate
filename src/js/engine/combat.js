function hitE(e, d, nocrit, vx, vy, raw) {
  if (e.dead || e.gh) return;
  if (e.gd > 0) d *= 0.4;
  if (e.par) {
    if (R() < 0.3) {
      const a = Math.atan2(P.y - e.y, P.x - e.x);
      EB.push({ x: e.x, y: e.y, vx: Math.cos(a) * 320, vy: Math.sin(a) * 320, l: 3 });
    }
    if (R() < 0.3) sparks(e.x, e.y, 2, '#fff');
    return;
  }
  if (e.bk === 'oeil' && e.lid < 0.5) d *= 0.2;
  if (e.vul > 0) d *= 1.8;
  if (e.gc > 0 && e.bk === 'reine') {
    d *= 0.12;
    if (R() < 0.25) sparks(e.x, e.y, 2, WHITE);
  }
  d *= dmgMul();
  if (CP.dm) d *= CP.dm(e);
  if (e.frz > 0) d *= 2;
  if (e.mk > 0) d *= 1 + 0.08 * S.mark * (EV.e_reson ? 3 : 1);
  if (S.cryo) e.slow = Math.max(e.slow || 0, 1 + S.cryo * 0.4);
  const crit = !nocrit && R() < S.crit;
  if (crit) d *= S.cdm;
  DMG[SRC] = (DMG[SRC] || 0) + Math.min(d, Math.max(0, e.hp));
  if (ECH) ECH.set(e, (ECH.get(e) || 0) + d);
  e.hp -= d;
  e.fl = 0.07;
  if (vx !== undefined && e.type !== 'boss') {
    const s = hyp(vx, vy) || 1,
      kb = (e.type === 'brute' ? 25 : 70) * S.kb;
    e.vx += (vx / s) * kb;
    e.vy += (vy / s) * kb;
  }
  if (crit && PF.opt.dmgTxt) TX.push({ x: e.x + rnd(-8, 8), y: e.y - e.r, t: fmt(d), l: 0.7, m: 0.7 });
  if (!raw) {
    sparks(e.x, e.y, crit ? 9 : 3, crit ? WHITE : RED);
    sfx('hit');
    if (S.arc && !nocrit && R() < S.arc) arc(e, d * 0.7);
    if (crit && EV.e_judge) arc(e, d * 0.4);
    if (S.burn) {
      e.burn = 2;
      e.bd = Math.max(e.bd || 0, S.dmg * 0.4 * S.burn);
    }
    if (S.poison) {
      e.psn = Math.min(10, (e.psn || 0) + 1);
      e.pt = 4;
    }
    if (crit && S.bleed) {
      e.bl = 3;
      e.bld = S.dmg * 0.8 * S.bleed;
    }
    if (S.mark) e.mk = 3;
    if (S.stun && R() < 0.06 * S.stun) e.frz = Math.max(e.frz || 0, e.type === 'boss' ? 0.25 : 1);
    if (S.leech && !P.dead) P.hp = Math.min(P.mhp, P.hp + Math.min(d * 0.006 * S.leech, 0.5 + S.leech * 0.1));
    if (S.echo && R() < (EV.e_reson ? 0.5 : 0.1 * S.echo)) {
      sparks(e.x, e.y, 5, WHITE);
      hitE(e, d * 0.8, true, vx, vy, true);
    }
    runProcs('hit', e.x, e.y);
    if (S.exec && e.type !== 'boss' && e.hp > 0 && e.hp < e.mhp * (EV.e_reaper ? 0.35 : 0.12 * S.exec)) {
      e.hp = 0;
      TX.push({ x: e.x, y: e.y - e.r - 8, t: 'EXÉCUTÉ', l: 0.5, m: 0.5 });
      if (EV.e_reaper) explode(e.x, e.y, 70, S.dmg * 2);
    }
  }
  if (e.hp <= 0 && !e.dead) {
    const ex = -e.hp;
    kill(e);
    if (S.overk && !raw && ex > 1) {
      const o = nearest(e.x, e.y, 260);
      if (o) hitE(o, ex * 0.5 * S.overk, true, undefined, undefined, true);
    }
  }
}
function arc(src, d) {
  let cur = src;
  const pts = [[src.x, src.y]],
    hit = [src.id];
  for (let j = 0; j < 3 + TK.arc + (EV.e_storm ? 5 : 0); j++) {
    let bt = null,
      bd = 240;
    for (const o of E) {
      if (o.dead || hit.includes(o.id)) continue;
      const dd = hyp(o.x - cur.x, o.y - cur.y);
      if (dd < bd) {
        bd = dd;
        bt = o;
      }
    }
    if (!bt) break;
    hit.push(bt.id);
    pts.push([bt.x, bt.y]);
    hitE(bt, d, true);
    cur = bt;
  }
  if (pts.length > 1) {
    BO.push({ p: pts, l: 0.2, m: 0.2 });
    sfx('zap');
  }
}
function explode(x, y, r, d, dep = 0) {
  r *= S.area;
  RG.push({ x, y, r: 6, v: r * 5, l: 0.25, m: 0.25, s: 0.9, c: MGX > 1 ? PALC[MPAL[MGID] || 'fire'][0] : RED });
  if (MGX > 1) boomX(x, y, r * 1.15, MPAL[MGID]);
  else {
    FX.push({ k: 'f', x, y, vx: 0, vy: 0, l: 0.1, m: 0.1, s: r * 0.55, c: '#f6f1ee' });
    if (r >= 70) {
      vScorch(x, y, r * 0.75, 2.5);
      vEmbers(x, y, r > 120 ? 6 : 3);
      FX.push({ k: 'f', x, y, vx: 0, vy: 0, l: 0.22, m: 0.22, s: r * 0.9, c: 'rgba(255,120,40,.35)' });
    }
  }
  for (const o of E) if (!o.dead && hyp(o.x - x, o.y - y) < r + o.r) hitE(o, d, true, o.x - x, o.y - y);
  const ch = EV.e_chain ? 1 : 0.2 * S.chainex;
  if (ch && dep < (EV.e_chain ? 3 : 1) && R() < ch) {
    let bt = null,
      bd = r * 3;
    for (const o of E) {
      if (o.dead) continue;
      const dd = hyp(o.x - x, o.y - y);
      if (dd > r * 0.7 && dd < bd) {
        bd = dd;
        bt = o;
      }
    }
    if (bt) explode(bt.x, bt.y, r / S.area, d * 0.8, dep + 1);
  }
}
function kill(e) {
  e.dead = true;
  kills++;
  if (CP.kill && st === 'play') CP.kill(e);
  combo++;
  RS.kills++;
  if (!boss && !FG && !DEF && !DEMO && !DB.wavelock && e.type !== 'coffre' && waveKB < 8) {
    const g = Math.min(0.12, 8 - waveKB);
    waveT += g;
    waveKB += g;
  }
  if (e.el) RS.elites++;
  if (e.af === 'exp') {
    for (let i = 0; i < 12; i++) shootE(e.x, e.y, (i * TAU) / 12, 190);
    RG.push({ x: e.x, y: e.y, r: e.r, v: 400, l: 0.35, m: 0.35, s: 1.4, c: '#ffb020' });
  }
  if (e.type === 'coffre') {
    RS.chest = (RS.chest || 0) + 1;
    for (let i = 0; i < 25; i++) {
      const a = R() * TAU,
        s2 = rnd(60, 380);
      SH.push({ x: e.x, y: e.y, vx: Math.cos(a) * s2, vy: Math.sin(a) * s2, v: 3, t: R() * 6 });
    }
    banner('COFFRE OUVERT', '+40 fragments en fin de partie');
  }
  PF.seen.en[e.type] = 1;
  if (e.type === 'kamikaze') explode(e.x, e.y, 80, S.dmg * 3);
  comboT = 2.4 + S.combo;
  maxCombo = Math.max(maxCombo, combo);
  const T = ET[e.type],
    el = e.el ? 3 : 1,
    mult = Math.min(5, 1 + Math.floor(combo / 8) * 0.25) * el,
    big = e.type === 'brute' || e.type === 'boss';
  score += Math.round(T.pts * mult * (1 + wave * 0.1) * S.scorem);
  burst(e.x, e.y, e.type === 'boss' ? 160 : big ? 40 : 16, e.type === 'boss' ? 2.4 : 1);
  debris(e.x, e.y, e.type === 'boss' ? 70 : big ? 22 : 7, e.r);
  FX.push({ k: 'f', x: e.x, y: e.y, vx: 0, vy: 0, l: 0.12, m: 0.12, s: e.r * 2.2, c: '#fff' });
  RG.push({
    x: e.x,
    y: e.y,
    r: e.r,
    v: big ? 560 : 300,
    l: big ? 0.6 : 0.35,
    m: big ? 0.6 : 0.35,
    s: big ? 1.5 : 0.6,
    c: RED
  });
  shake = Math.max(shake, big ? 12 : 4);
  if (big) hitstop = Math.max(hitstop, 0.045);
  if (S.spore) ring(e.x, e.y, 3 + S.spore, 0.5, S.spd * 0.5, 0.5);
  {
    const n = EV.e_genesis ? 2 : S.soul && R() < 0.15 * S.soul ? 1 : 0;
    for (let i = 0; i < n; i++) {
      const a = R() * TAU;
      MS.push({ x: e.x, y: e.y, vx: Math.cos(a) * 250, vy: Math.sin(a) * 250, l: 3, tg: null });
    }
  }
  if (S.shatter && (e.slow > 0 || e.frz > 0)) ring(e.x, e.y, 6 * (EV.e_glacier ? 3 : 1), 0.6, S.spd * 0.55, 0.45);
  if (EV.e_plague && e.psn > 0)
    for (const o of E)
      if (!o.dead && hyp(o.x - e.x, o.y - e.y) < 130) {
        o.psn = Math.min(10, (o.psn || 0) + e.psn);
        o.pt = 4;
      }
  if (EV.e_inferno && e.burn > 0) explode(e.x, e.y, 60, S.dmg * 1.5);
  if (S.troph && kills % 40 === 0) {
    P.mhp += 5 * S.troph;
    P.hp += 5 * S.troph;
    TX.push({ x: P.x, y: P.y - 26, t: '+' + 5 * S.troph + ' PV MAX', l: 0.9, m: 0.9 });
  }
  if (EV.e_vlord && kills % 10 === 0) {
    P.mhp++;
    P.hp++;
  }
  if (S.dashkill) P.dcd -= 0.15 * S.dashkill;
  const n = (e.type === 'boss' ? 30 : T.xp * el) + (S.luck && R() < 0.15 * S.luck ? 1 : 0);
  for (let i = 0; i < n; i++) {
    const a = R() * TAU,
      s = rnd(40, e.type === 'boss' ? 460 : 160);
    SH.push({ x: e.x, y: e.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, v: e.type === 'boss' ? 3 : 1, t: R() * 6 });
  }
  if (S.vamp && !P.dead) {
    if (EV.e_blood && P.hp >= P.mhp) P.sh = true;
    P.hp = Math.min(P.mhp, P.hp + S.vamp);
  }
  if (S.boom) explode(e.x, e.y, 55 + S.boom * 20, S.dmg * (0.5 + S.boom * 0.45));
  if (e.type === 'brute')
    for (let i = 0; i < (wave >= 14 ? 5 : 3); i++) {
      const a = R() * TAU,
        s = spawnE('essaim', e.x + Math.cos(a) * 14, e.y + Math.sin(a) * 14);
      s.sp = 0.6;
      s.vx = Math.cos(a) * 250;
      s.vy = Math.sin(a) * 250;
    }
  if (e.type === 'boss' && E.some(o => o !== e && o.type === 'boss' && !o.dead)) {
    const o = E.find(o => o !== e && o.type === 'boss' && !o.dead);
    boss = o;
    o.mad = 1;
    banner(BOSSK[o.bk].n, 'FOLLE DE RAGE');
    shake = 30;
    flash = 0.6;
    for (const b of EB) b.l = 0;
    RS.boss++;
  } else if (e.type === 'boss') {
    if (DEF) {
      DEF.win = 1;
      DEF.wt = 2.2;
    }
    if (DEMO) {
      boss = null;
      return;
    }
    boss = null;
    FG = null;
    VAC = 3;
    zp = 0.2;
    tscale = 0.1;
    hitstop = 0.15;
    shake = 34;
    flash = 0.7;
    P.hp = P.mhp;
    P.fh = 1;
    waveT = WAVE_T;
    sfx('boom');
    for (const o of EB) o.l = 0;
    for (let i = 0; i < 4; i++)
      RG.push({ x: e.x, y: e.y, r: 10, v: 500 + i * 350, l: 1.2, m: 1.2, s: 2, c: i % 2 ? WHITE : RED });
    RS.boss++;
    if (!DEF && !DEMO) {
      PF.st.bossK[e.bk] = 1;
      PF.seen.b[e.bk] = 1;
    }
    banner(BOSSK[e.bk].n + ' ABATTU', '+' + fmt(T.pts * mult * (1 + wave * 0.1)));
    saveRun();
  } else sfx('kill');
  if ([25, 50, 100, 150, 200, 300, 500].includes(combo)) banner('COMBO ×' + combo, '');
  runProcs('kill', e.x, e.y);
}
function hurt(d, src) {
  if (P.inv > 0 || PHX > 0 || st !== 'play' || P.dead || DB.god) return;
  if (CP.hurt && (d = CP.hurt(d)) <= 0) return;
  KBY = src || (boss ? BOSSK[boss.bk].n : 'Ennemis');
  runProcs('hurt');
  if (S.dodge && R() < (EV.e_spectre ? 0.5 : 0.08 * S.dodge)) {
    P.inv = 0.35;
    TX.push({ x: P.x, y: P.y - 26, t: 'ESQUIVE', l: 0.6, m: 0.6 });
    if (EV.e_spectre) nova(200, S.dmg * 3);
    return;
  }
  if (P.sh) {
    P.sh = false;
    P.tsh = 0;
    P.inv = 0.6;
    RG.push({ x: P.x, y: P.y, r: 20, v: 600, l: 0.4, m: 0.4, s: 1.2, c: WHITE });
    sfx('pulse');
    shake = Math.max(shake, 8);
    return;
  }
  d *= EV.e_jugg ? 0.5 : 1 - 0.1 * S.arm;
  P.hp -= d;
  if (DEF) DEF.hit++;
  if (PF.opt.vib && navigator.vibrate)
    try {
      navigator.vibrate(50);
    } catch (e) {}
  P.inv = 0.8 + 0.4 * S.ghost;
  shake = Math.max(shake, 15);
  flash = 0.55;
  hitstop = 0.07;
  combo = 0;
  sfx('hurt');
  burst(P.x, P.y, 18, 1.2);
  if (P.hp <= 0) {
    if (S.phoenix && !P.rev) {
      P.rev = true;
      P.hp = P.mhp * 0.5;
      P.inv = 2.2;
      EB = [];
      nova(420, S.dmg * 8);
      flash = 0.9;
      shake = 30;
      banner('PHÉNIX', 'Seconde vie');
      sfx('boom');
      return;
    }
    P.hp = 0;
    die();
  }
}
function die() {
  st = 'dying';
  deadT = 1.7;
  P.dead = true;
  joy.id = null;
  clearRun();
  burst(P.x, P.y, 140, 2.2);
  for (let i = 0; i < 3; i++)
    RG.push({ x: P.x, y: P.y, r: 10, v: 400 + i * 300, l: 1, m: 1, s: 2, c: i ? RED : WHITE });
  shake = 32;
  flash = 0.9;
  sfx('boom');
  setMuffle(true);
}
function gain(v) {
  if (DB.lvlock || DEF || DEMO) return;
  xp += v;
  sfx('pick');
  RS.shards++;
  while (xp >= need) {
    xp -= need;
    lvl++;
    if (lvl % 20 === 0) BANN++;
    if (lvl % 10 === 0) {
      RRL++;
      TX.push({ x: P.x, y: P.y - 40, t: '+1 RELANCE', l: 1.2, m: 1.2 });
    }
    need = needFor(lvl);
    pend++;
  }
}
function bossRest(e) {
  e.st = 0;
  e.steer = 2;
  e.cd =
    ((e.hp < e.mhp * 0.5 ? 0.55 : 1.05) / (1 + HI() * 0.06)) *
    ((BOSSK[e.bk] || {}).ag || 1) *
    (e.enr ? 0.6 : 1) *
    (e.mad ? 0.5 : 1);
}

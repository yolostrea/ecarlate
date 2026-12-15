function bossAI(e, dt, nx, ny) {
  e.ft = (e.ft || 0) + dt;
  if (e.ft > 100 && !e.enr) {
    e.enr = 1;
    banner(BOSSK[e.bk || 'mono'].n, 'ENRAGÉ');
    sfx('boss');
    shake = Math.max(shake, 16);
  }
  {
    const ph = e.hp < e.mhp * 0.33 ? 2 : e.hp < e.mhp * 0.66 ? 1 : 0;
    if (ph > (e.ph || 0)) {
      e.ph = ph;
      bossPhase(e);
    }
  }
  const kb = e.bk || 'mono';
  if (e.vul > 0) {
    e.vul -= dt;
    e.tx = e.ty = 0;
    e.steer = 6;
    if (kb === 'chronos') chrHands(e, dt, 0);
    return;
  }
  if (e.st === 9) {
    ULT[kb](e, dt, nx, ny);
    return;
  }
  if (e.st === 0 && e.cd <= 0 && SIG[kb] && R() < 0.25 + 0.06 * (e.ph || 0)) {
    e.st = 8;
    e.s = 0;
    e.k = 0;
    e.n = 0;
  }
  if (e.st === 8) {
    SIG[kb](e, dt, nx, ny);
    return;
  }
  if (e.bk && e.bk !== 'mono') {
    BAI[e.bk](e, dt, nx, ny, hyp(P.x - e.x, P.y - e.y));
    return;
  }
  const rage = e.hp < e.mhp * 0.5;
  e.a += dt * (rage ? 1.5 : 0.8);
  e.tx = nx * e.spd;
  e.ty = ny * e.spd;
  e.cd -= dt;
  if (e.st === 0 && e.cd <= 0) {
    e.st = 1 + ((R() * 4) | 0);
    e.s = 0;
    e.k = 0;
  }
  switch (e.st) {
    case 1:
      e.tx *= 0.3;
      e.ty *= 0.3;
      e.s += dt;
      e.k -= dt;
      if (e.k <= 0) {
        e.k = rage ? 0.05 : 0.075;
        const n = rage ? 3 : 2;
        for (let i = 0; i < n; i++) {
          const a = e.a * 2.2 + (i * TAU) / n;
          shootE(e.x + Math.cos(a) * e.r, e.y + Math.sin(a) * e.r, a, 240);
        }
      }
      if (e.s > 2.4) bossRest(e);
      break;
    case 2:
      e.tx = e.ty = 0;
      e.s += dt;
      e.k -= dt;
      if (e.k <= 0) {
        e.k = 0.55;
        const n = rage ? 28 : 20,
          o = R() * TAU;
        for (let i = 0; i < n; i++) shootE(e.x, e.y, o + (i * TAU) / n, 210);
        RG.push({ x: e.x, y: e.y, r: e.r, v: 500, l: 0.4, m: 0.4, s: 1.3, c: RED });
        sfx('pulse');
      }
      if (e.s > 1.8) bossRest(e);
      break;
    case 3:
      for (let i = 0; i < (rage ? 8 : 5); i++) {
        const a = R() * TAU;
        MK.push({
          x: cl(e.x + Math.cos(a) * 130, 40, WW - 40),
          y: cl(e.y + Math.sin(a) * 130, 40, WH - 40),
          type: R() < 0.5 ? 'essaim' : 'dard',
          t: 0.5,
          m: 0.5
        });
      }
      sfx('lance');
      bossRest(e);
      break;
    case 4:
      e.s += dt;
      if (e.s < 0.9) {
        e.tx = e.ty = 0;
        e.steer = 6;
        if (e.s < 0.6) {
          e.ax = nx;
          e.ay = ny;
        }
      } else if (e.s < 1.6) {
        e.tx = e.ax * 800;
        e.ty = e.ay * 800;
        e.steer = 14;
        if (R() < 0.6)
          FX.push({ x: e.x, y: e.y, vx: rnd(-60, 60), vy: rnd(-60, 60), l: 0.4, m: 0.4, s: 3, c: RED, dr: 2 });
      } else bossRest(e);
      break;
  }
}

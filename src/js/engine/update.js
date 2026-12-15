/* ---------- UPDATE ---------- */
function update(dt) {
  time += dt;
  tickScorch(dt);
  if (CP.tick && st === 'play' && !P.dead) CP.tick(dt);
  if (!P.dead) {
    if (DEF) {
      if (!DEF.cheat && (DB.god || DB.dm > 1 || DB.frozen || DB.speed !== 1)) {
        DEF.cheat = 1;
        banner('TRICHE ADMIN', 'Plus de récompense ni de record pour ce défi');
      }
      if (!DEF.win) DEF.t += dt;
      else if ((DEF.wt -= dt) <= 0 && st === 'play') {
        defEnd(true);
        return;
      }
    }
    if (!boss && !FG && !DEF && !DEMO && wave >= 3 && !DB.wavelock && DB.spawn > 0) {
      evT -= dt;
      if (evT <= 0) {
        evT = rnd(40, 55);
        arenaEvent();
      }
    }
    if (SANC) {
      SANC.l -= dt;
      if (SANC.l <= 0) SANC = null;
      else if (!MOD.soin && hyp(P.x - SANC.x, P.y - SANC.y) < 110) P.hp = Math.min(P.mhp, P.hp + 9 * dt);
    }
    tutTick(dt);
    if (!boss && !FG && !DEF && !DEMO && !DB.wavelock) waveT += dt;
    if (waveT >= WAVE_T && !boss && !FG && !DEF) {
      wave++;
      waveT = 0;
      waveKB = 0;
      musicI = Math.min(4, Math.floor((wave - 1) / 2));
      saveRun();
      if (wave % 4 === 0) spawnBossMark();
      else
        banner(
          'VAGUE ' + wave,
          { 10: 'Enfer : les ennemis se renforcent', 15: 'Cauchemar', 20: 'Apocalypse', 25: 'Au-delà', 30: 'Néant' }[
            wave
          ] || (wave >= 8 && wave < 10 ? 'Des élites apparaissent' : '')
        );
    }
    const [ix, iy] = inputVec();
    if (P.dt > 0) {
      P.dt -= dt;
      P.vx = P.dx;
      P.vy = P.dy;
      FX.push({ k: 'g', x: P.x, y: P.y, a: P.a, l: 0.22, m: 0.22 });
      if (S.dashDmg)
        for (const e of E)
          if (!e.dead && e.dh !== dashId && hyp(e.x - P.x, e.y - P.y) < P.r + e.r + 16) {
            e.dh = dashId;
            hitE(e, S.dashDmg, true, P.dx, P.dy);
          }
      if (S.dashfire && R() < 0.8)
        ZN.push({
          x: P.x,
          y: P.y,
          r: 26,
          l: 2 + S.dashfire,
          m: 2 + S.dashfire,
          d: S.dmg * (1 + S.dashfire),
          k: 0,
          c: 'fire'
        });
      if (P.dt <= 0) {
        P.vx *= 0.35;
        P.vy *= 0.35;
        runProcs('dash');
        if (S.dashnova || EV.e_hyper)
          nova(EV.e_hyper ? 260 : 110 + 30 * S.dashnova, S.dmg * (EV.e_hyper ? 6 : 1 + S.dashnova));
      }
    } else {
      const k = Math.min(1, dt * 14);
      const mv = S.move * (1 + Math.min(combo, 60) * 0.004 * S.combo);
      P.vx += (ix * mv - P.vx) * k;
      P.vy += (iy * mv - P.vy) * k;
    }
    P.x = cl(P.x + P.vx * dt, P.r, WW - P.r);
    P.y = cl(P.y + P.vy * dt, P.r, WH - P.r);
    if (FG) {
      FG.t += dt;
      FG.r += (FG.tr - FG.r) * Math.min(1, dt * 1.6);
      const dx = P.x - FG.x,
        dy = P.y - FG.y,
        d = hyp(dx, dy),
        m = FG.r - P.r;
      if (d > m) {
        P.x = FG.x + (dx / d) * m;
        P.y = FG.y + (dy / d) * m;
      }
    }
    P.dcd -= dt;
    if (P.dcd <= 0 && P.chg < S.dashc) {
      P.chg++;
      P.dcd = S.dashCd;
    }
    P.inv -= dt;
    if (S.regen) P.hp = Math.min(P.mhp, P.hp + S.regen * dt);
    P.a = aimAngle();
    if (MOD.soin) {
      if (P.hm === undefined || P.hp < P.hm) P.hm = P.hp;
      P.hp = Math.min(P.hp, P.hm);
    }
    const sp = hyp(P.vx, P.vy);
    if (sp > 40 && R() < 0.8) {
      const b = Math.atan2(P.vy, P.vx) + Math.PI + rnd(-0.35, 0.35),
        s = rnd(60, 170);
      FX.push({
        x: P.x - Math.cos(P.a) * 9,
        y: P.y - Math.sin(P.a) * 9,
        vx: Math.cos(b) * s,
        vy: Math.sin(b) * s,
        l: 0.32,
        m: 0.32,
        s: 2,
        c: R() < 0.3 ? WHITE : RED,
        dr: 2
      });
    }
    P.mf -= dt;
    P.fire -= dt;
    if (P.fire <= 0) {
      P.fire = Math.max(
        0,
        P.fire + S.rate * (S.fury && (EV.e_berserk || P.hp < P.mhp * 0.4) ? 1 / (1 + 0.35 * S.fury) : 1)
      );
      fire();
    }
    powers(dt);
    sigTick(dt);
    if (S.orb) {
      P.oa += dt * (EV.e_crown ? 5.8 : 3.4);
      for (let i = 0; i < S.orb; i++) {
        const a = P.oa + (i * TAU) / S.orb,
          ox = P.x + Math.cos(a) * ORB(),
          oy = P.y + Math.sin(a) * ORB();
        if (R() < 0.5) FX.push({ x: ox, y: oy, vx: 0, vy: 0, l: 0.15, m: 0.15, s: 2, c: RED });
        for (const e of E)
          if (!e.dead && e.oc <= 0 && hyp(e.x - ox, e.y - oy) < e.r + 11) {
            e.oc = 0.3;
            hitE(e, S.dmg * (EV.e_crown ? 2.6 : 1.3), true, e.x - P.x, e.y - P.y);
          }
      }
    }
    spawnAcc +=
      dt * Math.min(7.5 + HI() * 0.6, 1.1 + wave * 0.38) * (FG || DEF || DEMO ? 0 : boss ? 0.3 : 1) * DB.spawn;
    while (spawnAcc >= 1) {
      spawnAcc--;
      if (E.length + MK.length > 170 + Math.min(50, HI() * 4)) continue;
      const t = pickType(),
        p = spawnPos();
      if (t === 'essaim')
        for (let i = 0; i < 4; i++)
          MK.push({
            x: cl(p[0] + rnd(-40, 40), 20, WW - 20),
            y: cl(p[1] + rnd(-40, 40), 20, WH - 20),
            type: t,
            t: 0.6,
            m: 0.6
          });
      else MK.push({ x: p[0], y: p[1], type: t, t: 0.6, m: 0.6 });
    }
  }
  for (const m of MK) {
    m.t -= dt;
    if (m.t <= 0) {
      spawnE(m.type, m.x, m.y, m.bk, m.el);
      sparks(m.x, m.y, 5, WHITE);
      RG.push({ x: m.x, y: m.y, r: 4, v: 160, l: 0.2, m: 0.2, s: 0.4, c: WHITE });
      if (m.type === 'boss') {
        shake = 20;
        RG.push({ x: m.x, y: m.y, r: 20, v: 900, l: 0.8, m: 0.8, s: 2, c: RED });
      }
    }
  }
  MK = MK.filter(m => m.t > 0);
  // balles joueur (test segment-cercle)
  SRC = 'Tir principal';
  for (const b of B) {
    const x0 = b.x,
      y0 = b.y;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.l -= dt;
    if (b.l <= 0 && b.jx) {
      b.jx = 0;
      explode(b.x, b.y, 90, S.dmg * 4);
    }
    if (b.wb && (b.hc -= dt) <= 0) {
      b.hc = 0.3;
      b.h = [];
    }
    if (b.x < 0 || b.y < 0 || b.x > WW || b.y > WH) {
      if (b.wb) {
        if (b.x < 0 || b.x > WW) b.vx *= -1;
        if (b.y < 0 || b.y > WH) b.vy *= -1;
        b.x = cl(b.x, 0, WW);
        b.y = cl(b.y, 0, WH);
        sparks(b.x, b.y, 5, WHITE);
      } else {
        b.l = 0;
        sparks(cl(b.x, 0, WW), cl(b.y, 0, WH), 4, WHITE);
        if (b.jx) explode(cl(b.x, 0, WW), cl(b.y, 0, WH), 90, S.dmg * 4);
        continue;
      }
    }
    const sx = b.x - x0,
      sy = b.y - y0,
      ss = sx * sx + sy * sy || 1;
    for (const e of E) {
      if (e.dead || e.gh || b.h.includes(e.id)) continue;
      const rr = e.r + (b.r || 4),
        u = cl(((e.x - x0) * sx + (e.y - y0) * sy) / ss, 0, 1),
        qx = x0 + sx * u - e.x,
        qy = y0 + sy * u - e.y;
      if (qx * qx + qy * qy > rr * rr) continue;
      b.h.push(e.id);
      hitE(e, S.dmg * (b.dm || 1), false, b.vx, b.vy);
      if (S.frag && !b.sm && R() < 0.25 * S.frag)
        for (let q = 0; q < 2; q++) {
          const a = Math.atan2(b.vy, b.vx) + rnd(-1.2, 1.2);
          B.push({
            x: b.x,
            y: b.y,
            vx: Math.cos(a) * S.spd * 0.7,
            vy: Math.sin(a) * S.spd * 0.7,
            l: 0.35,
            p: 0,
            rc: 0,
            h: [e.id],
            dm: 0.45,
            r: 3,
            sm: true
          });
        }
      if (b.rc > 0) {
        let bt = null,
          bd = 420;
        for (const o of E) {
          if (o.dead || b.h.includes(o.id)) continue;
          const d = hyp(o.x - b.x, o.y - b.y);
          if (d < bd) {
            bd = d;
            bt = o;
          }
        }
        if (bt) {
          b.rc--;
          const a = Math.atan2(bt.y - b.y, bt.x - b.x);
          b.vx = Math.cos(a) * S.spd;
          b.vy = Math.sin(a) * S.spd;
          b.l = Math.max(b.l, 0.6);
          break;
        }
      }
      if (b.p > 0) {
        b.p--;
        continue;
      }
      b.l = 0;
      break;
    }
  }
  B = B.filter(b => b.l > 0);
  if (B.length > 700) {
    let k = B.length - 700;
    B = B.filter(b => b.wb || k-- <= 0);
  }
  SRC = 'Pouvoirs';
  powStep(dt);
  // ennemis
  for (const e of E) {
    if (e.dead) continue;
    e.t += dt;
    e.fl -= dt;
    e.sp = Math.min(1, e.sp + dt * 5);
    e.oc -= dt;
    e.oc2 -= dt;
    e.mk -= dt;
    e.thc -= dt;
    e.gd -= dt;
    if (e.burn > 0 || e.psn > 0 || e.bl > 0) {
      e.dk = (e.dk || 0) - dt;
      if (e.dk <= 0) {
        e.dk = 0.25;
        let q = 0;
        if (e.burn > 0) {
          q += e.bd;
          FX.push({
            x: e.x + rnd(-6, 6),
            y: e.y,
            vx: rnd(-20, 20),
            vy: -70,
            l: 0.35,
            m: 0.35,
            s: 2.2,
            c: R() < 0.5 ? RED : WHITE
          });
        }
        if (e.psn > 0) q += e.psn * S.dmg * 0.12;
        if (e.bl > 0) q += e.bld;
        hitE(e, q * 0.25, true, undefined, undefined, true);
        if (e.dead) continue;
      }
      e.burn -= dt;
      e.pt -= dt;
      if (e.pt <= 0) e.psn = 0;
      e.bl -= dt;
    }
    const dx = P.x - e.x,
      dy = P.y - e.y,
      d = hyp(dx, dy) || 1,
      nx = dx / d,
      ny = dy / d;
    let gx = nx,
      gy = ny;
    if (DEC.length) {
      const k = DEC[DEC.length - 1],
        kd = hyp(k.x - e.x, k.y - e.y);
      if (kd < 700 && kd > 1) {
        gx = (k.x - e.x) / kd;
        gy = (k.y - e.y) / kd;
      }
    }
    if (S.frostf && !P.dead && d < frR()) {
      e.slow = Math.max(e.slow || 0, 0.3);
      if (EV.e_glacier && e.type !== 'boss') e.frz = Math.max(e.frz || 0, 0.25);
    }
    if (S.thorn && !P.dead && !(e.thc > 0) && d < P.r + e.r + (EV.e_jugg ? 34 : 6)) {
      e.thc = 0.3;
      hitE(e, S.dmg * 1.5 * S.thorn * (EV.e_jugg ? 4 : 1), true, -nx, -ny, true);
    }
    if (e.af === 'inv' && !P.dead) {
      e.ic = (e.ic === undefined ? 3 : e.ic) - dt;
      if (e.ic <= 0) {
        e.ic = 4.5;
        for (let i = 0; i < 3; i++) {
          const s2 = spawnE('essaim', e.x + rnd(-20, 20), e.y + rnd(-20, 20));
          s2.sp = 0.6;
        }
      }
    }
    let tx = gx * e.spd,
      ty = gy * e.spd,
      steer = 4;
    if (P.dead) {
      tx = -nx * e.spd * 0.5;
      ty = -ny * e.spd * 0.5;
    } else if (DB.frozen) {
      tx = ty = 0;
      steer = 20;
    } else
      switch (e.type) {
        case 'coffre': {
          e.lt -= dt;
          if (e.lt <= 0) {
            e.dead = true;
            sparks(e.x, e.y, 12, '#ffd36b');
            break;
          }
          tx = -nx * e.spd;
          ty = -ny * e.spd;
          steer = 3;
          break;
        }
        case 'larve': {
          const q = e.q && !e.q.dead ? e.q : null;
          if (!q) break;
          const dx = q.x - e.x,
            dy = q.y - e.y,
            dd = hyp(dx, dy) || 1;
          tx = (dx / dd) * e.spd;
          ty = (dy / dd) * e.spd;
          steer = 6;
          if (dd < q.r + 6) {
            e.dead = true;
            q.hp = Math.min(q.mhp, q.hp + q.mhp * 0.035);
            q.sz = Math.min(1.7, (q.sz || 1) + 0.05);
            TX.push({ x: q.x, y: q.y - q.r - 10, t: '+PV', l: 0.8, m: 0.8 });
            RG.push({ x: q.x, y: q.y, r: q.r, v: 200, l: 0.3, m: 0.3, s: 1, c: RED });
          }
          break;
        }
        case 'garde': {
          const q = e.q && !e.q.dead ? e.q : null;
          if (!q) break;
          e.oa += dt * 1.4;
          if (e.ch > 0) {
            e.ch -= dt;
            tx = e.ax * 560;
            ty = e.ay * 560;
            steer = 10;
          } else {
            const ox = q.x + Math.cos(e.oa + e.oi) * (q.r + 46),
              oy = q.y + Math.sin(e.oa + e.oi) * (q.r + 46);
            tx = (ox - e.x) * 6;
            ty = (oy - e.y) * 6;
            steer = 12;
            e.cd -= dt;
            if (e.cd <= 0) {
              e.cd = rnd(3, 6);
              if (d < 520) {
                e.ch = 0.7;
                e.ax = nx;
                e.ay = ny;
              }
            }
          }
          break;
        }
        case 'ombre': {
          const q = e.q && !e.q.dead ? e.q : null;
          e.lt = (e.lt === undefined ? 12 : e.lt) - dt;
          if (e.lt <= 0 || !q) {
            e.dead = true;
            sparks(e.x, e.y, 10, WHITE);
            break;
          }
          const m = e.mm % 2,
            ox = m ? P.x : 2 * q.cx - P.x,
            oy = m ? 2 * q.cy - P.y : P.y,
            ddx = ox - e.x,
            ddy = oy - e.y,
            dd = hyp(ddx, ddy) || 1,
            sp = Math.min(e.spd * 1.6, dd * 3);
          tx = (ddx / dd) * sp;
          ty = (ddy / dd) * sp;
          steer = 6;
          e.cd -= dt;
          if (e.cd <= 0) {
            e.cd = rnd(1.4, 2.2);
            shootE(e.x, e.y, Math.atan2(dy, dx), 280);
          }
          break;
        }
        case 'tireur':
          if (d < 260) {
            tx = -nx * e.spd;
            ty = -ny * e.spd;
          } else if (d < 370) {
            tx = -ny * e.spd * 0.8;
            ty = nx * e.spd * 0.8;
          }
          e.cd -= dt;
          if (e.cd <= 0 && d < 720) {
            e.cd = rnd(1.5, 2.3);
            const a = Math.atan2(dy, dx);
            shootE(e.x, e.y, a, 300);
            if (wave >= 8) {
              shootE(e.x, e.y, a - 0.25, 300);
              shootE(e.x, e.y, a + 0.25, 300);
            }
            if (wave >= 15) {
              shootE(e.x, e.y, a - 0.5, 300);
              shootE(e.x, e.y, a + 0.5, 300);
            }
          }
          break;
        case 'lance':
          if (e.st === 0) {
            if (d < 400) {
              e.st = 1;
              e.s = 0.7;
            }
          } else if (e.st === 1) {
            tx = ty = 0;
            steer = 10;
            e.s -= dt;
            if (e.s > 0.25) {
              e.ax = nx;
              e.ay = ny;
            }
            if (e.s <= 0) {
              e.st = 2;
              e.s = 0.42;
              sfx('lance');
            }
          } else if (e.st === 2) {
            tx = e.ax * 920;
            ty = e.ay * 920;
            steer = 30;
            e.s -= dt;
            if (R() < 0.7) FX.push({ x: e.x, y: e.y, vx: 0, vy: 0, l: 0.25, m: 0.25, s: 3, c: RED });
            if (e.s <= 0) {
              e.st = 3;
              e.s = 1.1;
            }
          } else {
            tx *= 0.4;
            ty *= 0.4;
            e.s -= dt;
            if (e.s <= 0) e.st = 0;
          }
          break;
        case 'kamikaze':
          if (e.st === 0) {
            if (d < 85) {
              e.st = 1;
              e.s = 0.55;
              sfx('lance');
            }
          } else {
            tx = ty = 0;
            steer = 12;
            e.s -= dt;
            if (e.s <= 0) {
              e.dead = true;
              burst(e.x, e.y, 34, 1.4);
              debris(e.x, e.y, 10, e.r);
              RG.push({ x: e.x, y: e.y, r: 10, v: 420, l: 0.35, m: 0.35, s: 1.2, c: RED });
              shake = Math.max(shake, 8);
              sfx('kill');
              if (!P.dead && hyp(P.x - e.x, P.y - e.y) < 95) hurt(22 * HD(), 'Explosion de kamikaze');
              continue;
            }
          }
          break;
        case 'spectre':
          e.ph = (e.ph || 0) + dt;
          e.gh = e.ph % 3.3 > 2.2;
          if (e.gh) {
            tx *= 1.6;
            ty *= 1.6;
          }
          break;
        case 'sentinelle': {
          const rad = (d - 260) / 260;
          tx = (-ny * 0.9 + nx * rad * 1.5) * e.spd;
          ty = (nx * 0.9 + ny * rad * 1.5) * e.spd;
          e.cd -= dt;
          if (e.cd <= 0 && d < 700) {
            e.cd = rnd(1.6, 2.4);
            shootE(e.x, e.y, Math.atan2(dy, dx), 320);
            e.k = 0.18;
          }
          if (e.k > 0) {
            e.k -= dt;
            if (e.k <= 0) shootE(e.x, e.y, Math.atan2(dy, dx), 320);
          }
          break;
        }
        case 'gardien':
          tx *= 0.8;
          ty *= 0.8;
          for (const o of E)
            if (
              o !== e &&
              !o.dead &&
              o.type !== 'boss' &&
              o.type !== 'gardien' &&
              Math.abs(o.x - e.x) < 170 &&
              Math.abs(o.y - e.y) < 170 &&
              hyp(o.x - e.x, o.y - e.y) < 170
            )
              o.gd = 0.25;
          break;
        case 'nid':
          tx *= 0.5;
          ty *= 0.5;
          e.cd -= dt;
          if (e.cd <= 0) {
            e.cd = rnd(3, 4.2);
            for (let i = 0; i < 3; i++) {
              const a = R() * TAU;
              MK.push({
                x: cl(e.x + Math.cos(a) * 40, 20, WW - 20),
                y: cl(e.y + Math.sin(a) * 40, 20, WH - 20),
                type: 'essaim',
                t: 0.4,
                m: 0.4
              });
            }
          }
          break;
        case 'sniper':
          if (e.st === 0) {
            if (d < 380) {
              tx = -nx * e.spd;
              ty = -ny * e.spd;
            } else if (d < 520) {
              tx = -ny * e.spd * 0.6;
              ty = nx * e.spd * 0.6;
            }
            e.cd -= dt;
            if (e.cd <= 0 && d < 950) {
              e.st = 1;
              e.s = 1.1;
            }
          } else {
            tx = ty = 0;
            steer = 12;
            e.s -= dt;
            if (e.s > 0.3) {
              e.ax = nx;
              e.ay = ny;
            }
            if (e.s <= 0) {
              shootE(e.x, e.y, Math.atan2(e.ay, e.ax), 950);
              e.st = 0;
              e.cd = rnd(2.6, 3.4);
              sfx('zap');
            }
          }
          break;
        case 'boss':
          bossAI(e, dt, nx, ny);
          tx = e.tx;
          ty = e.ty;
          steer = e.steer;
          break;
      }
    if (e.frz > 0) {
      e.frz -= dt;
      tx = ty = 0;
      steer = 20;
    }
    if (e.slow > 0) {
      e.slow -= dt;
      const f = 0.8 - 0.12 * S.cryo;
      tx *= f;
      ty *= f;
    }
    const k = Math.min(1, dt * steer);
    e.vx += (tx - e.vx) * k;
    e.vy += (ty - e.vy) * k;
    e.x = cl(e.x + e.vx * dt, e.r, WW - e.r);
    e.y = cl(e.y + e.vy * dt, e.r, WH - e.r);
    if (FG) {
      const dx = e.x - FG.x,
        dy = e.y - FG.y,
        dd = hyp(dx, dy),
        m = FG.r - e.r;
      if (dd > m && dd > 0) {
        e.x = FG.x + (dx / dd) * m;
        e.y = FG.y + (dy / dd) * m;
      }
    }
    if (!P.dead && P.inv <= 0 && ET[e.type].dmg > 0 && !e.gh && d < P.r + e.r * 0.85) {
      hurt(
        ET[e.type].dmg * (1 + wave * 0.03) * HD() * (e.el ? 1.5 : 1),
        e.type === 'boss' ? BOSSK[e.bk].n : 'Contact : ' + (ENN[e.type] || [e.type])[0]
      );
      if (e.type !== 'boss') {
        e.vx = -nx * 320;
        e.vy = -ny * 320;
      }
    }
  }
  for (let i = 0; i < E.length; i++) {
    const a = E[i];
    if (a.dead) continue;
    for (let j = i + 1; j < E.length; j++) {
      const b = E[j];
      if (b.dead) continue;
      const dx = b.x - a.x,
        dy = b.y - a.y,
        rr = a.r + b.r;
      if (dx > rr || dx < -rr || dy > rr || dy < -rr) continue;
      const d = hyp(dx, dy) || 0.01;
      if (d >= rr) continue;
      const o = (rr - d) / 2,
        ux = dx / d,
        uy = dy / d;
      if (a.type === 'boss') {
        b.x += ux * o * 2;
        b.y += uy * o * 2;
      } else if (b.type === 'boss') {
        a.x -= ux * o * 2;
        a.y -= uy * o * 2;
      } else {
        a.x -= ux * o;
        a.y -= uy * o;
        b.x += ux * o;
        b.y += uy * o;
      }
    }
  }
  E = E.filter(e => !e.dead);
  for (const b of EB) {
    if (b.fz > 0) {
      b.fz -= dt;
      if (b.fz <= 0) {
        b.vx = b.fx;
        b.vy = b.fy;
      }
    }
    if (b.h > 0) {
      b.h -= dt;
      const c = Math.atan2(b.vy, b.vx),
        t = Math.atan2(P.y - b.y, P.x - b.x),
        na = c + cl(Math.atan2(Math.sin(t - c), Math.cos(t - c)), -2.4 * dt, 2.4 * dt);
      b.vx = Math.cos(na) * b.hs;
      b.vy = Math.sin(na) * b.hs;
    }
    if (b.ex > 0) {
      b.ex -= dt;
      if (b.ex <= 0) {
        b.l = 0;
        const n = b.en || 10,
          sp = b.es || 210;
        for (let i = 0; i < n; i++)
          EB.push({ x: b.x, y: b.y, vx: Math.cos((i * TAU) / n) * sp, vy: Math.sin((i * TAU) / n) * sp, l: 3 });
        RG.push({ x: b.x, y: b.y, r: 6, v: 260, l: 0.25, m: 0.25, s: 0.8, c: WHITE });
        continue;
      }
    }
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.l -= dt;
    if (b.x < 0 || b.y < 0 || b.x > WW || b.y > WH || (FG && (b.x - FG.x) ** 2 + (b.y - FG.y) ** 2 > (FG.r + 60) ** 2))
      b.l = 0;
    else if (!P.dead && P.inv <= 0 && !(b.fz > 0) && hyp(b.x - P.x, b.y - P.y) < P.r + 4) {
      b.l = 0;
      hurt((9 + wave * 0.5) * HD(), 'Balle ennemie');
    }
  }
  EB = EB.filter(b => b.l > 0);
  for (const h of HZ) {
    if (h.t > 0) {
      h.t -= dt;
      continue;
    }
    h.l -= dt;
    if (!P.dead && P.inv <= 0) {
      const sx = h.x2 - h.x1,
        sy = h.y2 - h.y1,
        ss = sx * sx + sy * sy || 1,
        u = cl(((P.x - h.x1) * sx + (P.y - h.y1) * sy) / ss, 0, 1),
        qx = h.x1 + sx * u - P.x,
        qy = h.y1 + sy * u - P.y;
      if (qx * qx + qy * qy < (P.r + 8) ** 2) hurt(16 * HD(), 'Laser');
    }
  }
  HZ = HZ.filter(h => h.t > 0 || h.l > 0);
  VAC = Math.max(0, VAC - dt);
  for (const s of SH) {
    s.t += dt;
    const dx = P.x - s.x,
      dy = P.y - s.y,
      d = hyp(dx, dy) || 1;
    if (!P.dead && (VAC > 0 || d < S.mag)) {
      const f = VAC > 0 ? Math.max(3600, (1 - d / S.mag) * 2800 + 500) : (1 - d / S.mag) * 2800 + 500;
      s.vx += (dx / d) * f * dt;
      s.vy += (dy / d) * f * dt;
    }
    const dmp = Math.exp(-dt * 3);
    s.vx *= dmp;
    s.vy *= dmp;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    if (!P.dead && d < P.r + 10) {
      s.dead = true;
      gain(s.v * S.xpm);
      if (S.mag2) P.hp = Math.min(P.mhp, P.hp + 0.25 * S.mag2);
    }
  }
  SH = SH.filter(s => !s.dead);
  comboT -= dt;
  if (comboT <= 0) combo = 0;
  if (pend > 0 && st === 'play') openLvl();
  fxStep(dt);
}
function fxStep(dt) {
  for (const p of FX) {
    p.l -= dt;
    if (p.k === 'g') continue;
    if (p.w) p.r += p.w * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.dr) {
      const d = Math.exp(-dt * p.dr);
      p.vx *= d;
      p.vy *= d;
    }
  }
  FX = FX.filter(p => p.l > 0);
  {
    const fm = LQ ? 350 : 1800;
    if (FX.length > fm) FX.splice(0, FX.length - fm);
  }
  for (const r of RG) {
    r.r += r.v * dt * (0.3 + r.l / r.m);
    r.l -= dt;
  }
  RG = RG.filter(r => r.l > 0);
  for (const t of TX) {
    t.y -= 40 * dt;
    t.l -= dt;
  }
  TX = TX.filter(t => t.l > 0);
  for (const b of BO) b.l -= dt;
  BO = BO.filter(b => b.l > 0);
}
function idle(dt) {
  time += dt;
  P.a += dt * 0.6;
  P.x = WW / 2 + Math.cos(time * 0.4) * 60;
  P.y = WH / 2 + Math.sin(time * 0.3) * 40;
  if (!LQ && R() < dt * 30) {
    const vw = W / 2 / Z,
      vh = H / 2 / Z;
    FX.push({
      x: cam.x + rnd(-vw, vw),
      y: cam.y + vh + 20,
      vx: rnd(-15, 15),
      vy: rnd(-90, -30),
      l: 6,
      m: 6,
      s: rnd(1, 2.5),
      c: R() < 0.3 ? WHITE : RED
    });
  }
  if (R() < dt * 0.4) RG.push({ x: P.x, y: P.y, r: 10, v: 500, l: 1.4, m: 1.4, s: 1, c: RED });
  fxStep(dt);
}

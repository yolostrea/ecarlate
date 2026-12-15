const BAI = {
  roi(e, dt, nx, ny, d) {
    const ph = e.ph || 0;
    e.cd -= dt;
    e.fa = Math.atan2(P.y - e.y, P.x - e.x);
    if (e.st !== 1 && e.st !== 3 && e.st !== 4) bossTx(e, nx, ny, d < 220 ? -0.8 : 1);
    e.par = e.st === 3;
    if (e.st === 0 && e.cd <= 0) {
      e.st = 1 + ((R() * 4) | 0);
      e.s = 0;
      e.k = 0;
      e.n = 0;
    }
    switch (e.st) {
      case 1:
        e.s += dt;
        e.tx = e.ty = 0;
        if (e.k === 0) {
          const a = Math.atan2(P.y - e.y, P.x - e.x),
            L = Math.min(560, d + 170);
          e.gx = e.x + Math.cos(a) * L;
          e.gy = e.y + Math.sin(a) * L;
          HZ.push({ x1: e.x, y1: e.y, x2: e.gx, y2: e.gy, t: 0.4, l: 0.12 });
          e.k = 1;
          e.s = 0;
        } else if (e.k === 1 && e.s > 0.4) {
          e.k = 2;
          const ox = e.x,
            oy = e.y;
          e.x = cl(e.gx, 60, WW - 60);
          e.y = cl(e.gy, 60, WH - 60);
          e.vx = e.vy = 0;
          fxv({
            x: ox,
            y: oy,
            l: 0.3,
            m: 0.3,
            gx: e.x,
            gy: e.y,
            d: (v, k) => {
              ctx.strokeStyle = `rgba(255,255,255,${1 - k})`;
              ctx.lineWidth = 8 * (1 - k) + 1;
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.lineTo(v.gx - v.x, v.gy - v.y);
              ctx.stroke();
            }
          });
          const b = Math.atan2(P.y - e.y, P.x - e.x);
          for (let i = -4; i <= 4; i++) shootE(e.x, e.y, b + i * 0.13, 260);
          sfx('lance');
        } else if (e.k === 2 && e.s > 0.6) {
          e.n++;
          e.k = 0;
          if (e.n >= 3 + ph) bossRest(e);
        }
        break;
      case 2:
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0) {
          if (e.n >= 4 + ph) {
            bossRest(e);
            break;
          }
          e.k = 0.42;
          e.n++;
          const b = Math.atan2(P.y - e.y, P.x - e.x);
          for (let i = 0; i < 13; i++) {
            const a = b - 0.9 + (i * 1.8) / 12;
            shootE(e.x + Math.cos(a) * 30, e.y + Math.sin(a) * 30, a, 240 + Math.abs(i - 6) * 12);
          }
          sfx('pulse');
        }
        break;
      case 3:
        e.s += dt;
        e.tx = e.ty = 0;
        if (e.s > 1.6 + ph * 0.4) bossRest(e);
        break;
      case 4:
        e.s += dt;
        e.k -= dt;
        {
          const a = Math.atan2(e.y - P.y, e.x - P.x) + dt * 2,
            gx = P.x + Math.cos(a) * 260,
            gy = P.y + Math.sin(a) * 260;
          e.tx = (gx - e.x) * 5;
          e.ty = (gy - e.y) * 5;
          e.steer = 10;
        }
        if (e.k <= 0) {
          e.k = 0.2;
          shootE(e.x, e.y, Math.atan2(P.y - e.y, P.x - e.x), 340);
        }
        if (e.s > 3) bossRest(e);
        break;
    }
  },
  oeil(e, dt, nx, ny, d) {
    const ph = e.ph || 0;
    e.cd -= dt;
    if (FG) {
      e.tx = (FG.x - e.x) * 2;
      e.ty = (FG.y - e.y) * 2;
    } else e.tx = e.ty = 0;
    e.steer = 4;
    if (e.ga === undefined) {
      e.ga = Math.atan2(P.y - e.y, P.x - e.x);
      e.lid = 1;
      e.ot = 5;
      e.cw = 0.32;
      e.gz = 0;
    }
    e.ot -= dt;
    if (e.ot <= 0) {
      e.cl = !e.cl;
      e.ot = e.cl ? 2.4 : 5.5 - ph * 0.6;
    }
    e.lid = cl(e.lid + (e.cl ? -dt * 3 : dt * 3), 0, 1);
    const ta = Math.atan2(P.y - e.y, P.x - e.x),
      df = Math.atan2(Math.sin(ta - e.ga), Math.cos(ta - e.ga)),
      tr = (0.8 + ph * 0.25) * (e.st === 9 ? 2.6 : 1);
    e.ga += cl(df, -tr * dt, tr * dt);
    if (e.lid > 0.8 && !P.dead && Math.abs(df) < e.cw && d < 950) {
      e.gz += dt;
      if (e.gz > 0.35 && P.inv <= 0) hurt(12 * HD());
    } else e.gz = Math.max(0, e.gz - dt * 2);
    if (e.st === 0 && e.cd <= 0 && !e.cl) {
      e.st = 1 + ((R() * 3) | 0);
      e.s = 0;
      e.k = 0;
      e.n = 0;
    }
    switch (e.st) {
      case 1:
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0) {
          e.k = 0.07;
          const c = FG || { x: e.x, y: e.y, r: 600 };
          EB.push({
            x: c.x + rnd(-c.r * 0.9, c.r * 0.9),
            y: c.y - c.r + 10,
            vx: rnd(-20, 20),
            vy: rnd(200, 260),
            l: 6
          });
        }
        if (e.s > 2.4) bossRest(e);
        break;
      case 2:
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0) {
          if (e.n >= 3 + ph) {
            bossRest(e);
            break;
          }
          e.k = 0.55;
          e.n++;
          const n = 24,
            g = e.ga + Math.PI;
          for (let i = 0; i < n; i++) {
            const a = g + (i * TAU) / n;
            if (Math.abs(Math.atan2(Math.sin(a - e.ga), Math.cos(a - e.ga))) < 0.35) continue;
            shootE(e.x, e.y, a, 210);
          }
          sfx('pulse');
        }
        break;
      case 3:
        e.s += dt;
        if (e.k === 0) {
          e.k = 1;
          const n = 3 + ph,
            o = R() * TAU;
          e.bms = Array.from({ length: n }, (_, i) => o + (i * TAU) / n);
          e.bmOn = false;
        }
        if (e.s > 0.8) e.bmOn = true;
        if (e.bmOn) e.bms = e.bms.map(a => a + dt * 0.7);
        beamHit(e, 700, 14);
        if (e.s > 3.6) {
          e.bms = null;
          bossRest(e);
        }
        break;
    }
  },
  jumA(e, dt, nx, ny, d) {
    const ph = e.ph || 0,
      sis = E.find(o => o.bk === 'jumB' && !o.dead);
    e.cd -= dt;
    e.fa = Math.atan2(P.y - e.y, P.x - e.x);
    if (sis && !P.dead && P.inv <= 0 && sgd(P.x, P.y, e.x, e.y, sis.x, sis.y) < (P.r + 6) ** 2) hurt(14 * HD());
    if (e.st !== 1 && e.st !== 2) bossTx(e, nx, ny, 0.8);
    if (e.st === 0 && e.cd <= 0) {
      e.st = 1 + ((R() * 3) | 0);
      e.s = 0;
      e.k = 0;
      e.n = 0;
    }
    switch (e.st) {
      case 1:
        e.s += dt;
        if (e.s < 0.55) {
          e.tx = e.ty = 0;
          e.steer = 6;
          if (e.s < 0.4) {
            e.ax = nx;
            e.ay = ny;
          }
        } else if (e.s < 1.1) {
          e.tx = e.ax * 900;
          e.ty = e.ay * 900;
          e.steer = 16;
        } else {
          const n = 14;
          for (let i = 0; i < n; i++) shootE(e.x, e.y, (i * TAU) / n, 220);
          e.n++;
          e.s = 0;
          if (e.n >= 2 + ph + (e.mad ? 2 : 0)) bossRest(e);
        }
        break;
      case 2:
        e.s += dt;
        e.k -= dt;
        {
          const a = Math.atan2(e.y - P.y, e.x - P.x) + dt * 2.6,
            gx = P.x + Math.cos(a) * 210,
            gy = P.y + Math.sin(a) * 210;
          e.tx = (gx - e.x) * 6;
          e.ty = (gy - e.y) * 6;
          e.steer = 10;
        }
        if (e.k <= 0) {
          e.k = 0.16;
          shootE(e.x, e.y, Math.atan2(P.y - e.y, P.x - e.x), 300);
        }
        if (e.s > 2.6) bossRest(e);
        break;
      case 3:
        if (sis) {
          const x = e.x,
            y = e.y;
          e.x = sis.x;
          e.y = sis.y;
          sis.x = x;
          sis.y = y;
          flash = 0.35;
          RG.push({ x: e.x, y: e.y, r: e.r, v: 500, l: 0.35, m: 0.35, s: 1.2, c: WHITE });
          RG.push({ x: sis.x, y: sis.y, r: sis.r, v: 500, l: 0.35, m: 0.35, s: 1.2, c: RED });
          sfx('boom');
        } else {
          for (let i = 0; i < 20; i++) shootE(e.x, e.y, (i * TAU) / 20, 230);
        }
        bossRest(e);
        break;
    }
  },
  jumB(e, dt, nx, ny, d) {
    const ph = e.ph || 0,
      sis = E.find(o => o.bk === 'jumA' && !o.dead);
    e.cd -= dt;
    e.fa = Math.atan2(P.y - e.y, P.x - e.x);
    if (sis) {
      const dx = P.x - sis.x,
        dy = P.y - sis.y,
        dd = hyp(dx, dy) || 1,
        gx = P.x + (dx / dd) * 360,
        gy = P.y + (dy / dd) * 360;
      e.tx = (gx - e.x) * 2.2;
      e.ty = (gy - e.y) * 2.2;
      e.steer = 4;
    } else bossTx(e, d < 320 ? -nx : nx, d < 320 ? -ny : ny, 0.8);
    if (e.st === 0 && e.cd <= 0) {
      e.st = 1 + ((R() * 3) | 0);
      e.s = 0;
      e.k = 0;
      e.n = 0;
    }
    switch (e.st) {
      case 1:
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0) {
          e.k = 0.07;
          const n = 2 + (e.mad ? 1 : 0);
          for (let i = 0; i < n; i++) shootE(e.x, e.y, e.s * 2.4 + (i * TAU) / n, 200);
        }
        if (e.s > 2.4) bossRest(e);
        break;
      case 2:
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0) {
          if (e.n >= 4 + ph) {
            bossRest(e);
            break;
          }
          e.k = 0.4;
          e.n++;
          const b = Math.atan2(P.y - e.y, P.x - e.x);
          for (let i = -3; i <= 3; i++) shootE(e.x, e.y, b + i * 0.14, 280);
        }
        break;
      case 3: {
        const n = 30 + ph * 6;
        for (let i = 0; i < n; i++) shootE(e.x, e.y, (i * TAU) / n + (i % 2) * 0.05, i % 2 ? 180 : 240);
        sfx('pulse');
        bossRest(e);
        break;
      }
    }
  },
  oracle(e, dt, nx, ny, d) {
    const ph = e.ph || 0;
    e.cd -= dt;
    const pp = t => [cl(P.x + P.vx * t, 40, WW - 40), cl(P.y + P.vy * t, 40, WH - 40)];
    if (e.st !== 3) bossTx(e, d < 320 ? -nx : nx, d < 320 ? -ny : ny, 0.6);
    if (e.st === 0 && e.cd <= 0) {
      e.st = 1 + ((R() * 4) | 0);
      e.s = 0;
      e.k = 0;
      e.n = 0;
      e.fk = null;
    }
    switch (e.st) {
      case 1:
        for (let i = 0; i < 5 + ph; i++) {
          const [x, y] = pp(0.5 + i * 0.22);
          mine(x + rnd(-20, 20), y + rnd(-20, 20), 0.85 + i * 0.08, 12, 220);
        }
        sfx('lance');
        bossRest(e);
        break;
      case 2:
        e.s += dt;
        e.k -= dt;
        e.tx = e.ty = 0;
        if (e.k <= 0) {
          if (e.n >= 3 + ph) {
            bossRest(e);
            break;
          }
          e.k = 0.5;
          e.n++;
          const [x, y] = pp(0.55),
            a = Math.atan2(y - e.y, x - e.x);
          HZ.push({ x1: e.x, y1: e.y, x2: e.x + Math.cos(a) * 1500, y2: e.y + Math.sin(a) * 1500, t: 0.55, l: 0.25 });
        }
        break;
      case 3:
        e.s += dt;
        e.tx = e.ty = 0;
        if (e.k === 0) {
          e.k = 1;
          const a = R() * TAU;
          e.fk = [0, 1, 2].map(i => [e.x + Math.cos(a + (i * TAU) / 3) * 200, e.y + Math.sin(a + (i * TAU) / 3) * 200]);
          const j = (R() * 3) | 0;
          e.x = e.fk[j][0];
          e.y = e.fk[j][1];
          e.vx = e.vy = 0;
          e.fk.splice(j, 1);
          burst(e.x, e.y, 30, 1.2);
          banner('L’ORACLE', 'Deux reflets sont faux');
        }
        e.n -= dt;
        if (e.n <= 0) {
          e.n = 0.65;
          for (const [x, y] of [[e.x, e.y], ...e.fk]) {
            const b = Math.atan2(P.y - y, P.x - x);
            for (let i = -1; i <= 1; i++) shootE(x, y, b + i * 0.18, 250);
          }
        }
        if (e.s > 4.5) {
          e.fk = null;
          bossRest(e);
        }
        break;
      case 4:
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0) {
          e.k = 0.11;
          const [x, y] = pp(hyp(P.x - e.x, P.y - e.y) / 360);
          shootE(e.x, e.y, Math.atan2(y - e.y, x - e.x), 360);
        }
        if (e.s > 2.2) bossRest(e);
        break;
    }
  },
  machine(e, dt, nx, ny) {
    const ph = e.ph || 0;
    if (FG) {
      const gx = FG.x,
        gy = FG.y - 180;
      e.tx = (gx - e.x) * 2;
      e.ty = (gy - e.y) * 2;
    } else e.tx = e.ty = 0;
    e.steer = 4;
    e.rot = (e.rot || 0) + dt * 0.6;
    const bi = 60 / 128 / (e.st === 9 ? 2 : 1);
    e.bt = (e.bt || 0) + dt;
    if (e.bt < bi) return;
    e.bt -= bi;
    e.nb = (e.nb || 0) + 1;
    const pat = e.st === 9 ? e.nb % 4 : ((e.nb / 8) | 0) % 4,
      sp = 1 + ph * 0.12;
    pulse = 1;
    if (pat === 0) {
      const n = 14 + ph * 4,
        o = e.nb % 2 ? Math.PI / n : 0;
      for (let i = 0; i < n; i++) shootE(e.x, e.y, o + (i * TAU) / n, 190 * sp);
    } else if (pat === 1) {
      e.sa = (e.sa || 0) + 0.38;
      for (let i = 0; i < 4 + ph; i++) {
        const a = e.sa + (i * TAU) / (4 + ph);
        shootE(e.x, e.y, a, 230 * sp);
        shootE(e.x, e.y, a + 0.12, 200 * sp);
      }
    } else if (pat === 2) {
      if (e.nb % 2) return;
      const a = Math.atan2(P.y - e.y, P.x - e.x),
        px = -Math.sin(a),
        py = Math.cos(a),
        g = ((R() * 14) | 0) - 7;
      for (let i = -11; i <= 11; i++) {
        if (i >= g && i < g + 3) continue;
        EB.push({
          x: e.x + px * i * 45,
          y: e.y + py * i * 45,
          vx: Math.cos(a) * 170 * sp,
          vy: Math.sin(a) * 170 * sp,
          l: 6
        });
      }
    } else {
      const o = e.nb % 2 ? Math.PI / 4 : 0;
      for (let i = 0; i < 4; i++) {
        const a = o + (i * Math.PI) / 2;
        HZ.push({
          x1: e.x,
          y1: e.y,
          x2: e.x + Math.cos(a) * 1200,
          y2: e.y + Math.sin(a) * 1200,
          t: bi * 0.95,
          l: 0.18
        });
      }
    }
  },
  devoreur(e, dt, nx, ny, d) {
    const ph = e.ph || 0;
    e.cd -= dt;
    e.sz = e.sz || 1;
    e.r = 64 * e.sz;
    if (e.st !== 1) bossTx(e, nx, ny, 0.5);
    e.lv = (e.lv === undefined ? 2 : e.lv) - dt;
    if (e.lv <= 0) {
      e.lv = 5 - ph * 0.8;
      const n = 4 + ph * 2;
      for (let i = 0; i < n; i++) {
        const [x, y] = ringPt(R() * TAU);
        const l = spawnE('larve', x, y);
        l.q = e;
      }
    }
    if (e.st === 0 && e.cd <= 0) {
      e.st = 1 + ((R() * 3) | 0);
      e.s = 0;
      e.k = 0;
      e.n = 0;
    }
    switch (e.st) {
      case 1:
        e.s += dt;
        if (e.s < 0.7) {
          e.tx = e.ty = 0;
          e.steer = 6;
          if (e.s < 0.5) {
            e.ax = nx;
            e.ay = ny;
          }
        } else if (e.s < 1.35) {
          e.tx = e.ax * 820;
          e.ty = e.ay * 820;
          e.steer = 14;
        } else bossRest(e);
        break;
      case 2:
        e.s += dt;
        e.k -= dt;
        e.tx *= 0.3;
        e.ty *= 0.3;
        if (e.k <= 0) {
          if (e.n >= 3 + ph) {
            bossRest(e);
            break;
          }
          e.k = 0.45;
          e.n++;
          const b = Math.atan2(P.y - e.y, P.x - e.x);
          for (let i = 0; i < 18; i++) {
            const a = b + rnd(-0.5, 0.5);
            EB.push({
              x: e.x + Math.cos(a) * e.r,
              y: e.y + Math.sin(a) * e.r,
              vx: Math.cos(a) * rnd(120, 260),
              vy: Math.sin(a) * rnd(120, 260),
              l: 2.6
            });
          }
          sfx('pulse');
        }
        break;
      case 3: {
        const n = 26 + ph * 6;
        for (let i = 0; i < n; i++) shootE(e.x, e.y, (i * TAU) / n, 210);
        RG.push({ x: e.x, y: e.y, r: e.r, v: 600, l: 0.4, m: 0.4, s: 1.6, c: RED });
        shake = Math.max(shake, 14);
        sfx('boom');
        bossRest(e);
        break;
      }
    }
  },
  chronos(e, dt, nx, ny) {
    const ph = e.ph || 0;
    e.cd -= dt;
    chrHands(e, dt, e.st === 3 ? 4 : 1);
    bossTx(e, nx, ny, 0.3);
    if (e.st === 0 && e.cd <= 0) {
      e.st = 1 + ((R() * 5) | 0);
      e.s = 0;
      e.k = 0;
      e.n = 0;
      if (e.st === 3) banner('CHRONOS', 'Accélération');
      if (e.st === 5) banner('CHRONOS', 'Rembobinage');
    }
    switch (e.st) {
      case 1:
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0) {
          if (e.n >= 7 + ph) {
            bossRest(e);
            break;
          }
          e.k = 0.34;
          e.n++;
          const o = e.n % 2 ? 0 : TAU / 32;
          for (let i = 0; i < 16; i++) shootE(e.x, e.y, o + (i * TAU) / 16, 225);
          sfx('pulse');
        }
        break;
      case 2:
        e.s += dt;
        if (e.k === 0) {
          e.k = 1;
          for (const [R0, fz, sp] of [
            [270, 1.2, 240],
            [390, 1.75, 260]
          ]) {
            const n = (R0 > 300 ? 36 : 28) + ph * 6;
            for (let i = 0; i < n; i++) {
              const a = ((i + (R0 > 300 ? 0.5 : 0)) * TAU) / n;
              EB.push({
                x: P.x + Math.cos(a) * R0,
                y: P.y + Math.sin(a) * R0,
                vx: 0,
                vy: 0,
                l: 6,
                fz,
                fx: -Math.cos(a) * sp,
                fy: -Math.sin(a) * sp
              });
            }
          }
          sfx('boss');
        }
        if (e.s > 2.6) bossRest(e);
        break;
      case 3:
        e.s += dt;
        e.tx = e.ty = 0;
        e.k -= dt;
        if (e.k <= 0) {
          e.k = 0.16;
          for (const [a, L] of e.H) shootE(e.x + Math.cos(a) * L, e.y + Math.sin(a) * L, a + Math.PI / 2, 200);
        }
        if (e.s > 2.4) bossRest(e);
        break;
      case 4:
        e.s += dt;
        e.k -= dt;
        e.tx = e.ty = 0;
        if (e.k <= 0) {
          e.k = 0.06;
          const n = 4 + (ph > 1 ? 1 : 0),
            b = e.s * 2.4 * (e.s < 1.4 ? 1 : -1);
          for (let i = 0; i < n; i++) shootE(e.x, e.y, b + (i * TAU) / n, 200);
        }
        if (e.s > 2.8) bossRest(e);
        break;
      case 5:
        e.s += dt;
        e.tx = e.ty = 0;
        if (e.k === 0 && e.s > 0.5) {
          e.k = 1;
          for (const b of EB) {
            b.vx = -b.vx * 1.25;
            b.vy = -b.vy * 1.25;
            b.l = Math.max(b.l, 2.5);
          }
          const n = 20 + ph * 4;
          for (let i = 0; i < n; i++) shootE(e.x, e.y, (i * TAU) / n, 170);
          RG.push({ x: e.x, y: e.y, r: e.r, v: -260, l: 0.6, m: 0.6, s: 1.6, c: WHITE });
          RG.push({ x: e.x, y: e.y, r: e.r * 4, v: -700, l: 0.4, m: 0.4, s: 1.4, c: RED });
          sfx('boom');
        }
        if (e.s > 1.4) bossRest(e);
        break;
    }
  },
  archange(e, dt, nx, ny, d) {
    const ph = e.ph || 0;
    e.cd -= dt;
    if (e.vis === undefined) e.vis = 1;
    if (e.st !== 3) {
      e.fa = Math.atan2(P.y - e.y, P.x - e.x);
      bossTx(e, nx, ny, d < 300 ? -0.6 : 0.5);
    }
    const tips = () =>
      [0, 1, 2, 3, 4, 5].map(i => {
        const a = e.fa + (i < 3 ? 1 : -1) * (1.75 + (i % 3) * 0.42);
        return [e.x + Math.cos(a) * e.r * 1.7, e.y + Math.sin(a) * e.r * 1.7];
      });
    if (e.st === 0 && e.cd <= 0) {
      e.st = 1 + ((R() * 4) | 0);
      e.s = 0;
      e.k = 0;
      e.n = 0;
    }
    switch (e.st) {
      case 1:
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0) {
          if (e.n >= 4 + ph) {
            bossRest(e);
            break;
          }
          e.k = 0.5;
          e.n++;
          for (const [x, y] of tips()) {
            const a = Math.atan2(P.y - y, P.x - x);
            for (let j = -1; j <= 1; j++) shootE(x, y, a + j * 0.14, 260);
          }
          sfx('pulse');
        }
        break;
      case 2:
        e.tx = e.ty = 0;
        e.s += dt;
        if (e.k === 0) {
          e.k = 1;
          const n = 6 + ph * 2,
            o = R() * TAU;
          for (let w = 0; w < 2; w++)
            for (let i = 0; i < n; i++) {
              const a = o + ((i + w * 0.5) * TAU) / n;
              HZ.push({
                x1: e.x,
                y1: e.y,
                x2: e.x + Math.cos(a) * 1100,
                y2: e.y + Math.sin(a) * 1100,
                t: 0.8 + w * 1.1,
                l: 0.9
              });
            }
          sfx('lance');
        }
        if (e.s > 3) bossRest(e);
        break;
      case 3:
        e.s += dt;
        e.tx = e.ty = 0;
        if (e.s < 0.5) {
          e.vis = 1 - e.s * 2;
          e.gh = true;
        } else if (e.s < 1.2) {
          e.vis = 0;
          e.lx = P.x;
          e.ly = P.y;
        } else if (e.s >= 1.6 && e.k === 0) {
          e.k = 1;
          e.x = e.lx;
          e.y = e.ly;
          e.vx = e.vy = 0;
          e.vis = 1;
          e.gh = false;
          if (!P.dead && hyp(P.x - e.x, P.y - e.y) < 140) hurt(26 * HD());
          RG.push({ x: e.x, y: e.y, r: 20, v: 900, l: 0.6, m: 0.6, s: 2, c: WHITE });
          shake = Math.max(shake, 24);
          sfx('boom');
          const n = 20 + ph * 6;
          for (let i = 0; i < n; i++) shootE(e.x, e.y, (i * TAU) / n, 240);
          bossRest(e);
        }
        break;
      case 4:
        e.s += dt;
        e.k -= dt;
        e.tx = e.ty = 0;
        if (e.k <= 0) {
          if (e.n >= 2 + ph) {
            bossRest(e);
            break;
          }
          e.k = 0.8;
          e.n++;
          const b = Math.atan2(P.y - e.y, P.x - e.x),
            m = 36,
            g = 3 + ((R() * (m - 8)) | 0);
          for (let i = 0; i < m; i++) if (i < g || i > g + 3) shootE(e.x, e.y, b - 1.1 + (i * 2.2) / m, 170);
        }
        break;
    }
  },
  reflet(e, dt, nx, ny) {
    const ph = e.ph || 0;
    e.cd -= dt;
    if (e.cx === undefined) {
      e.cx = FG ? FG.x : e.x;
      e.cy = FG ? FG.y : e.y;
    }
    if (P.dt > 0 && !e.dsh) {
      e.dsh = 1;
      const a = Math.atan2(P.y - e.y, P.x - e.x);
      for (let i = -2; i <= 2; i++) shootE(e.x, e.y, a + i * 0.18, 320);
      RG.push({ x: e.x, y: e.y, r: e.r, v: 400, l: 0.3, m: 0.3, s: 1, c: WHITE });
    } else if (P.dt <= 0) e.dsh = 0;
    const dx = 2 * e.cx - P.x - e.x,
      dy = 2 * e.cy - P.y - e.y,
      dd = hyp(dx, dy) || 1;
    e.fa = Math.atan2(P.y - e.y, P.x - e.x);
    if (e.st !== 4) {
      const sp = Math.min(e.spd * 3.2, dd * 3);
      e.tx = (dx / dd) * sp;
      e.ty = (dy / dd) * sp;
      e.steer = 6;
    }
    if (e.st === 0 && e.cd <= 0) {
      e.st = 1 + ((R() * 4) | 0);
      e.s = 0;
      e.k = 0;
      e.n = 0;
    }
    switch (e.st) {
      case 1:
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0) {
          e.k = 0.13;
          const a = e.fa + Math.sin(e.s * 6) * 0.12,
            x = e.x + Math.cos(e.fa) * e.r,
            y = e.y + Math.sin(e.fa) * e.r;
          shootE(x, y, a, 330);
          if (ph > 0) {
            shootE(x, y, a - 0.3, 330);
            shootE(x, y, a + 0.3, 330);
          }
        }
        if (e.s > 2.2) bossRest(e);
        break;
      case 2:
        for (let i = 0; i < 2 + ph; i++) {
          const o = spawnE('ombre', e.x + rnd(-30, 30), e.y + rnd(-30, 30));
          o.q = e;
          o.mm = i;
          o.sp = 0.4;
        }
        sfx('lance');
        banner('REFLET', 'Les ombres arrivent');
        bossRest(e);
        break;
      case 3: {
        const n = 18 + ph * 6;
        for (let i = 0; i < n; i++) shootE(e.x, e.y, (i * TAU) / n, 250);
        burst(e.x, e.y, 30, 1.3);
        const a = R() * TAU,
          rr = (FG ? FG.r : 500) * 0.6;
        e.x = cl(e.cx + Math.cos(a) * rr, 80, WW - 80);
        e.y = cl(e.cy + Math.sin(a) * rr, 80, WH - 80);
        e.vx = e.vy = 0;
        for (let i = 0; i < n; i++) shootE(e.x, e.y, ((i + 0.5) * TAU) / n, 220);
        sfx('boom');
        bossRest(e);
        break;
      }
      case 4:
        e.tx = e.ty = 0;
        e.steer = 10;
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0) {
          if (e.n >= 3 + ph) {
            bossRest(e);
            break;
          }
          e.k = 0.55;
          e.n++;
          const a = Math.atan2(P.y - e.y, P.x - e.x);
          HZ.push({ x1: e.x, y1: e.y, x2: e.x + Math.cos(a) * 1600, y2: e.y + Math.sin(a) * 1600, t: 0.6, l: 0.35 });
        }
        break;
    }
  },
  reine(e, dt, nx, ny, d) {
    const rage = e.hp < e.mhp * 0.5,
      ph = e.ph || 0;
    e.a += dt;
    e.cd -= dt;
    e.gc = 0;
    for (const o of E) if (o.type === 'garde' && o.q === e && !o.dead) e.gc++;
    if (e.st !== 5) {
      if (d < 340) bossTx(e, -nx, -ny, 1);
      else if (d > 460) bossTx(e, nx, ny, 1);
      else {
        e.tx = -ny * e.spd;
        e.ty = nx * e.spd;
      }
    }
    if (e.st === 0 && e.cd <= 0) {
      e.st = e.gc < 2 && !(e.gr > 0) ? 2 : 1 + ((R() * 5) | 0);
      if (e.st === 2 && e.gc >= 2) e.st = 1;
      e.s = 0;
      e.k = 0;
      e.n = 0;
    }
    e.gr = (e.gr || 0) - dt;
    switch (e.st) {
      case 1:
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0) {
          if (e.n >= 3 + ph) {
            bossRest(e);
            break;
          }
          e.k = 0.4;
          e.n++;
          const b = Math.atan2(P.y - e.y, P.x - e.x);
          for (let i = 0; i < 8 + ph * 2; i++) {
            const a = b + rnd(-1.4, 1.4),
              sp = rnd(150, 230);
            EB.push({ x: e.x, y: e.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, l: 5, h: 1.3, hs: sp });
          }
          sfx('pulse');
        }
        break;
      case 2: {
        const n = 6 + ph * 2;
        for (let i = 0; i < n; i++) {
          const a = (i * TAU) / n,
            g = spawnE('garde', e.x + Math.cos(a) * (e.r + 46), e.y + Math.sin(a) * (e.r + 46));
          g.q = e;
          g.oi = a;
          g.oa = 0;
          g.sp = 0.5;
          g.cd = rnd(2, 5);
        }
        e.gr = 6;
        RG.push({ x: e.x, y: e.y, r: e.r, v: 500, l: 0.4, m: 0.4, s: 1.4, c: WHITE });
        banner('GARDE ROYALE', 'Abats les gardes pour blesser la Reine');
        sfx('lance');
        bossRest(e);
        break;
      }
      case 3:
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0) {
          e.k = 0.45;
          const a = Math.atan2(P.y - e.y, P.x - e.x),
            w = 3 + ph;
          for (let i = -w; i <= w; i++) shootE(e.x, e.y, a + i * 0.12, 320);
        }
        if (e.s > 2) bossRest(e);
        break;
      case 4:
        mkAround(e, 1 + ph, 'nid', 200);
        mkAround(e, 6 + ph * 2, 'essaim', 140);
        sfx('lance');
        bossRest(e);
        break;
      case 5:
        e.s += dt;
        if (e.s < 0.7) {
          e.tx = e.ty = 0;
          e.steer = 6;
          if (e.s < 0.45) {
            e.ax = nx;
            e.ay = ny;
          }
        } else if (e.s < 1.5) {
          e.tx = e.ax * 780;
          e.ty = e.ay * 780;
          e.steer = 14;
          e.k -= dt;
          if (e.k <= 0) {
            e.k = 0.09;
            const s = spawnE('essaim', e.x, e.y);
            s.sp = 0.6;
          }
        } else bossRest(e);
        break;
    }
  },
  hydre(e, dt, nx, ny) {
    const rage = e.hp < e.mhp * 0.5,
      n = hydraN(e);
    if (!e.nh) {
      e.nh = 3;
      e.hg = [1, 1, 1];
      e.hk = [0.8, 1.3, 1.8];
      e.hf = [0, 0, 0];
    }
    if (n > e.nh) {
      for (let i = e.nh; i < n; i++) {
        e.hg[i] = 0;
        e.hk[i] = 1.5 + R();
        e.hf[i] = 0;
      }
      e.nh = n;
      banner('HYDRE', n + ' TÊTES');
      sfx('boss');
      shake = Math.max(shake, 12);
      RG.push({ x: e.x, y: e.y, r: e.r, v: 700, l: 0.45, m: 0.45, s: 1.6, c: RED });
      burst(e.x, e.y, 40, 1.4);
    }
    for (let i = 0; i < e.nh; i++) {
      if (e.hg[i] < 1) e.hg[i] = Math.min(1, e.hg[i] + dt * 0.8);
      e.hf[i] = Math.max(0, e.hf[i] - dt * 4);
    }
    e.a += dt * (0.45 + n * 0.07);
    bossTx(e, nx, ny, 0.6);
    e.cd -= dt;
    const H = hydraHeads(e);
    if (e.st !== 4)
      for (let i = 0; i < H.length; i++) {
        if (H[i][5] < 1) continue;
        e.hk[i] -= dt * (1 + HI() * 0.05);
        if (e.hk[i] <= 0) {
          e.hk[i] = rnd(1.6, 2.5) - n * 0.08;
          const [hx, hy, a] = H[i];
          shootE(hx, hy, a + rnd(-0.08, 0.08), 250);
          if (n >= 6) shootE(hx, hy, a + (R() < 0.5 ? -0.25 : 0.25), 250);
          e.hf[i] = 1;
        }
      }
    if (e.st === 0 && e.cd <= 0) {
      e.st = 1 + ((R() * 5) | 0);
      e.s = 0;
      e.k = 0;
      e.n = 0;
    }
    switch (e.st) {
      case 1:
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0) {
          e.k = rage ? 0.32 : 0.45;
          H.forEach(([hx, hy, a], i) => {
            shootE(hx, hy, a, 280);
            if (rage) {
              shootE(hx, hy, a - 0.18, 280);
              shootE(hx, hy, a + 0.18, 280);
            }
            e.hf[i] = 1;
          });
        }
        if (e.s > 2.4) bossRest(e);
        break;
      case 2:
        e.tx = e.ty = 0;
        e.s += dt;
        e.k -= dt;
        e.a += dt * 1.2;
        if (e.k <= 0) {
          e.k = 0.11;
          for (const h of H) shootE(h[0], h[1], h[3], 220);
        }
        if (e.s > 2) bossRest(e);
        break;
      case 3:
        mkAround(e, rage ? 5 : 3, R() < 0.5 ? 'lance' : 'dard');
        sfx('lance');
        bossRest(e);
        break;
      case 4:
        e.s += dt;
        if (e.s < 0.8) {
          e.tx = e.ty = 0;
          e.steer = 6;
          if (e.s < 0.5) {
            e.ax = nx;
            e.ay = ny;
          }
        } else if (e.s < 1.4) {
          e.tx = e.ax * 850;
          e.ty = e.ay * 850;
          e.steer = 14;
        } else bossRest(e);
        break;
      case 5:
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0 && e.n < H.length) {
          e.k = 0.18;
          const i = e.n % H.length,
            [hx, hy, a] = H[i];
          for (let j = -2; j <= 2; j++) shootE(hx, hy, a + j * 0.16, 230);
          e.hf[i] = 1;
          e.n++;
        }
        if (e.s > 0.4 + H.length * 0.18) bossRest(e);
        break;
    }
  },
  tisse(e, dt, nx, ny, d) {
    const rage = e.hp < e.mhp * 0.5,
      ph = e.ph || 0;
    e.a += dt;
    e.cd -= dt;
    bossTx(e, nx, ny, 0.75);
    if (e.st === 0 && e.cd <= 0) {
      e.st = 1 + ((R() * 5) | 0);
      e.s = 0;
      e.k = 0;
      e.n = 0;
    }
    switch (e.st) {
      case 1:
        e.tx = e.ty = 0;
        e.steer = 8;
        e.s += dt;
        if (e.k === 0) {
          const a = Math.atan2(P.y - e.y, P.x - e.x) + rnd(-0.5, 0.5),
            dd = rnd(340, 560);
          e.gx = cl(e.x + Math.cos(a) * dd, 80, WW - 80);
          e.gy = cl(e.y + Math.sin(a) * dd, 80, WH - 80);
          HZ.push({ x1: e.x, y1: e.y, x2: e.gx, y2: e.gy, t: 0.4, l: 3.6 + ph * 1.2 });
          e.k = 1;
          e.s = 0;
        } else if (e.s > 0.4) {
          const dx = e.gx - e.x,
            dy = e.gy - e.y,
            dd = hyp(dx, dy);
          e.j = (e.j || 0) - dt;
          if (e.j <= 0) {
            e.j = 0.07;
            const pa = Math.atan2(dy, dx) + Math.PI / 2;
            shootE(e.x, e.y, pa, 150);
            shootE(e.x, e.y, pa + Math.PI, 150);
          }
          if (dd < 30 || e.s > 2.2) {
            e.n++;
            e.k = 0;
            if (e.n >= 4 + ph) bossRest(e);
          } else {
            e.tx = (dx / dd) * 1150;
            e.ty = (dy / dd) * 1150;
            e.steer = 22;
          }
        }
        break;
      case 2:
        e.tx = e.ty = 0;
        e.s += dt;
        if (e.k === 0) {
          e.k = 1;
          for (let i = 0; i < 4 + ph; i++) {
            const a = R() * Math.PI,
              L = 900;
            HZ.push({
              x1: P.x - Math.cos(a) * L,
              y1: P.y - Math.sin(a) * L,
              x2: P.x + Math.cos(a) * L,
              y2: P.y + Math.sin(a) * L,
              t: 0.75 + i * 0.2,
              l: 1.6
            });
          }
          sfx('lance');
        }
        if (e.s > 1.6) bossRest(e);
        break;
      case 3:
        e.tx = e.ty = 0;
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0) {
          e.k = 0.38;
          const n = 18 + ph * 4 + (rage ? 2 : 0),
            o = R() * TAU;
          for (let i = 0; i < n; i++) shootE(e.x, e.y, o + (i * TAU) / n, 250);
          sfx('pulse');
        }
        if (e.s > 1.5) bossRest(e);
        break;
      case 4:
        e.tx = e.ty = 0;
        e.s += dt;
        if (e.k === 0) {
          e.k = 1;
          const m = 6,
            R0 = 230,
            o = R() * TAU,
            gap = (R() * m) | 0;
          for (let i = 0; i < m; i++) {
            if (i === gap) continue;
            const a1 = o + (i * TAU) / m,
              a2 = o + ((i + 1) * TAU) / m;
            HZ.push({
              x1: P.x + Math.cos(a1) * R0,
              y1: P.y + Math.sin(a1) * R0,
              x2: P.x + Math.cos(a2) * R0,
              y2: P.y + Math.sin(a2) * R0,
              t: 0.9,
              l: 2.2
            });
          }
          e.gx = P.x;
          e.gy = P.y;
          banner('TISSEUSE', 'La toile se referme');
          sfx('lance');
        } else if (e.s > 1.1 && e.k === 1) {
          const dx = e.gx - e.x,
            dy = e.gy - e.y,
            dd = hyp(dx, dy);
          if (dd < 30 || e.s > 2.6) {
            e.k = 2;
            const n = 14 + ph * 4;
            for (let i = 0; i < n; i++) shootE(e.x, e.y, (i * TAU) / n, 260);
            bossRest(e);
          } else {
            e.tx = (dx / dd) * 1100;
            e.ty = (dy / dd) * 1100;
            e.steer = 20;
          }
        }
        break;
      case 5:
        e.s += dt;
        e.k -= dt;
        bossTx(e, -nx, -ny, 0.5);
        if (e.k <= 0) {
          if (e.n >= 3 + ph) {
            bossRest(e);
            break;
          }
          e.k = 0.45;
          e.n++;
          const a = Math.atan2(P.y - e.y, P.x - e.x) + rnd(-0.35, 0.35);
          EB.push({ x: e.x, y: e.y, vx: Math.cos(a) * 190, vy: Math.sin(a) * 190, l: 4, ex: rnd(0.8, 1.2), eg: 1 });
        }
        break;
    }
  },
  neant(e, dt, nx, ny, d) {
    const rage = e.hp < e.mhp * 0.5,
      ph = e.ph || 0;
    e.a += dt * 1.2;
    e.cd -= dt;
    bossTx(e, nx, ny, 0.35);
    if (e.vis === undefined) e.vis = 1;
    e.gh = e.vis < 0.5;
    if (!P.dead && d > 40 && P.dt <= 0) {
      const f = (70 + ph * 18) * dt;
      P.x = cl(P.x - nx * f, P.r, WW - P.r);
      P.y = cl(P.y - ny * f, P.r, WH - P.r);
    }
    if (!LQ && R() < dt * 40) {
      const a = R() * TAU,
        rr = e.r * rnd(1.6, 2.4);
      FX.push({
        x: e.x + Math.cos(a) * rr,
        y: e.y + Math.sin(a) * rr,
        vx: -Math.cos(a) * rr * 1.4 - Math.sin(a) * 160,
        vy: -Math.sin(a) * rr * 1.4 + Math.cos(a) * 160,
        l: 0.6,
        m: 0.6,
        s: 1.5,
        c: R() < 0.4 ? WHITE : RED
      });
    }
    if (e.st === 0 && e.cd <= 0) {
      e.st = 1 + ((R() * 4) | 0);
      e.s = 0;
      e.k = 0;
      e.n = 0;
    }
    switch (e.st) {
      case 1:
        e.s += dt;
        e.k -= dt;
        if (e.k <= 0 && e.n < 3 + ph) {
          e.k = 0.65;
          e.n++;
          const g = R() * TAU;
          for (let i = 0; i < 40; i++) {
            const a = g + (i * TAU) / 40;
            if (Math.abs(Math.atan2(Math.sin(a - g), Math.cos(a - g))) < 0.45) continue;
            shootE(e.x, e.y, a, 200);
          }
          sfx('pulse');
        }
        if (e.s > 2.2 + ph * 0.65) bossRest(e);
        break;
      case 2:
        e.s += dt;
        e.tx = e.ty = 0;
        if (e.s < 0.5) e.vis = 1 - e.s * 2;
        else if (e.k === 0) {
          e.k = 1;
          const a = R() * TAU;
          e.x = cl(P.x + Math.cos(a) * 330, 80, WW - 80);
          e.y = cl(P.y + Math.sin(a) * 330, 80, WH - 80);
          e.vx = e.vy = 0;
        } else {
          e.vis = Math.min(1, (e.s - 0.5) * 2);
          if (e.vis >= 1) {
            const n = 24 + ph * 6;
            for (let i = 0; i < n; i++) shootE(e.x, e.y, (i * TAU) / n, 260);
            RG.push({ x: e.x, y: e.y, r: e.r, v: 600, l: 0.4, m: 0.4, s: 1.4, c: WHITE });
            bossRest(e);
          }
        }
        break;
      case 3:
        e.s += dt;
        e.k -= dt;
        e.tx = e.ty = 0;
        if (e.k <= 0) {
          e.k = 0.06;
          const n = 4 + (ph > 1 ? 2 : 0);
          for (let i = 0; i < n; i++) shootE(e.x, e.y, e.a * 2 + (i * TAU) / n, 170);
        }
        if (e.s > 2.5) bossRest(e);
        break;
      case 4:
        e.s += dt;
        if (e.k === 0) {
          e.k = 1;
          const n = 30 + ph * 8;
          for (let i = 0; i < n; i++) {
            const a = (i * TAU) / n;
            EB.push({
              x: e.x + Math.cos(a) * 460,
              y: e.y + Math.sin(a) * 460,
              vx: -Math.cos(a) * 150,
              vy: -Math.sin(a) * 150,
              l: 3
            });
          }
          sfx('boss');
        }
        if (e.s > 2) bossRest(e);
        break;
    }
  }
};
function chrHands(e, dt, acc) {
  const ph = e.ph || 0;
  if (e.hm === undefined) {
    e.hm = R() * TAU;
    e.hh = e.hm + Math.PI;
    e.hs = e.hm + 1.5;
    e.arm = 0;
  }
  e.arm = Math.min(1, e.arm + dt * 0.9);
  e.hm += dt * (0.65 + ph * 0.15) * acc;
  e.hh -= dt * (0.28 + ph * 0.08) * acc;
  e.hs += dt * 1.5 * acc;
  e.H = [
    [e.hm, 760, 1],
    [e.hh, 480, 1.6]
  ];
  if (ph >= 1) e.H.push([e.hs, 560, 0.55]);
  if (e.st === 8 && e.pa !== undefined) e.H.push([e.pa, 820, 0.8]);
  if (e.arm >= 1 && !P.dead && P.inv <= 0)
    for (const [a, L] of e.H)
      if (sgd(P.x, P.y, e.x, e.y, e.x + Math.cos(a) * L, e.y + Math.sin(a) * L) < (P.r + 7) ** 2) {
        hurt(17 * HD());
        break;
      }
}
const mine = (x, y, t, n = 10, sp = 210) =>
  EB.push({ x: cl(x, 30, WW - 30), y: cl(y, 30, WH - 30), vx: 0, vy: 0, l: t + 1, ex: t, eg: 1, en: n, es: sp });
const ringPt = a => {
  const c = FG || { x: P.x, y: P.y, r: 620 };
  return [c.x + Math.cos(a) * c.r, c.y + Math.sin(a) * c.r];
};
function ultEnd(e) {
  e.vul = 2.4;
  e.bms = null;
  bossRest(e);
  TX.push({ x: e.x, y: e.y - e.r - 24, t: 'VULNÉRABLE', l: 1.8, m: 1.8 });
  RG.push({ x: e.x, y: e.y, r: e.r, v: 300, l: 0.5, m: 0.5, s: 1.2, c: WHITE });
  sfx('pulse');
}
function beamHit(e, L, dmg) {
  if (!e.bmOn || P.dead || P.inv > 0) return;
  for (const a of e.bms)
    if (sgd(P.x, P.y, e.x, e.y, e.x + Math.cos(a) * L, e.y + Math.sin(a) * L) < (P.r + 8) ** 2) {
      hurt(dmg * HD());
      return;
    }
}
const SIG = {
  mono(e, dt) {
    e.tx = e.ty = 0;
    e.s += dt;
    if (e.k === 0) {
      e.k = 1;
      const n = 6 + (e.ph || 0) * 3;
      mine(P.x, P.y, 1);
      for (let i = 0; i < n; i++) {
        const a = R() * TAU,
          d = rnd(80, 280);
        mine(P.x + Math.cos(a) * d, P.y + Math.sin(a) * d, 1 + i * 0.08);
      }
      banner('MONOLITHE', 'Chute de pierres');
      sfx('lance');
    }
    if (e.s > 1.8) bossRest(e);
  },
  hydre(e, dt) {
    e.tx = e.ty = 0;
    e.s += dt;
    const H = hydraHeads(e);
    if (e.k === 0) {
      e.k = 1;
      let bi = 0,
        bd = 1e9;
      H.forEach((h, i) => {
        const dd = hyp(h[0] - P.x, h[1] - P.y);
        if (dd < bd) {
          bd = dd;
          bi = i;
        }
      });
      e.hb = bi;
      e.ba = H[bi][2];
    }
    const h = H[Math.min(e.hb, H.length - 1)];
    e.n -= dt;
    if (e.s > 0.5 && e.n <= 0) {
      e.n = 0.03;
      const a = e.ba + Math.sin((e.s - 0.5) * 2.6) * 0.75;
      EB.push({
        x: h[0],
        y: h[1],
        vx: Math.cos(a + rnd(-0.12, 0.12)) * rnd(330, 420),
        vy: Math.sin(a + rnd(-0.12, 0.12)) * rnd(330, 420),
        l: 1
      });
      if (e.hf) e.hf[e.hb] = 1;
    }
    if (e.s > 2.6) bossRest(e);
  },
  tisse(e, dt) {
    e.tx = e.ty = 0;
    e.s += dt;
    if (e.k === 0) {
      e.k = 1;
      const b = R() * Math.PI;
      for (let w = 0; w < 2; w++) {
        const a = b + (w * Math.PI) / 2,
          px = -Math.sin(a),
          py = Math.cos(a),
          off = rnd(0, 140);
        for (let i = -3; i <= 3; i++) {
          const o = i * 140 + off - 70,
            cx = P.x + px * o,
            cy = P.y + py * o;
          HZ.push({
            x1: cx - Math.cos(a) * 900,
            y1: cy - Math.sin(a) * 900,
            x2: cx + Math.cos(a) * 900,
            y2: cy + Math.sin(a) * 900,
            t: 0.8 + w * 0.9,
            l: 0.7
          });
        }
      }
      banner('TISSEUSE', 'Grille de soie');
      sfx('lance');
    }
    if (e.s > 2.6) bossRest(e);
  },
  reine(e, dt) {
    e.s += dt;
    e.k -= dt;
    if (e.k <= 0) {
      if (e.n >= 3) {
        bossRest(e);
        return;
      }
      e.k = 0.7;
      e.n++;
      const n = 14 + (e.ph || 0) * 4,
        o = R() * TAU;
      for (let i = 0; i < n; i++) {
        const [x, y] = ringPt(o + (i * TAU) / n),
          a = Math.atan2(P.y - y, P.x - x);
        EB.push({ x, y, vx: Math.cos(a) * 170, vy: Math.sin(a) * 170, l: 6, h: 0.9, hs: 170 });
      }
      if (e.n === 1) banner('REINE DE L’ESSAIM', 'La nuée arrive');
      sfx('pulse');
    }
  },
  chronos(e, dt) {
    chrHands(e, dt, 1);
    e.tx = e.ty = 0;
    e.s += dt;
    if (e.k === 0) {
      e.k = 1;
      e.pb = Math.atan2(P.y - e.y, P.x - e.x);
      banner('CHRONOS', 'Le pendule');
    }
    e.pa = e.pb + Math.sin(e.s * 2.4) * 1.25 * Math.min(1, e.s);
    if (e.s > 3.4) {
      e.pa = undefined;
      bossRest(e);
    }
  },
  archange(e, dt) {
    e.tx = e.ty = 0;
    e.s += dt;
    e.k -= dt;
    if (e.k <= 0) {
      if (e.n >= 5 + (e.ph || 0)) {
        bossRest(e);
        return;
      }
      e.k = 0.32;
      e.n++;
      const a = R() * TAU,
        [x, y] = ringPt(a),
        b = Math.atan2(P.y - y, P.x - x);
      HZ.push({ x1: x, y1: y, x2: x + Math.cos(b) * 1400, y2: y + Math.sin(b) * 1400, t: 0.65, l: 0.4 });
      if (e.n === 1) banner('ARCHANGE', 'Lances divines');
      sfx('lance');
    }
  },
  neant(e, dt) {
    e.tx = e.ty = 0;
    e.s += dt;
    e.k -= dt;
    if (!P.dead && P.dt <= 0) {
      const dx = e.x - P.x,
        dy = e.y - P.y,
        d = hyp(dx, dy) || 1,
        f = 120 * dt;
      P.x += (dx / d) * f;
      P.y += (dy / d) * f;
    }
    if (e.k <= 0) {
      if (e.n >= 4) {
        bossRest(e);
        return;
      }
      e.k = 0.6;
      e.n++;
      const n = 22,
        o = R() * TAU;
      for (let i = 0; i < n; i++) {
        const a = o + (i * TAU) / n,
          [x, y] = ringPt(a),
          ia = Math.atan2(e.y - y, e.x - x) + 0.45;
        EB.push({ x, y, vx: Math.cos(ia) * 150, vy: Math.sin(ia) * 150, l: 6 });
      }
      if (e.n === 1) banner('NÉANT', 'Effondrement');
      sfx('boss');
    }
  },
  reflet(e, dt) {
    e.tx = e.ty = 0;
    e.s += dt;
    if (e.k === 0 && e.s > 0.75) {
      e.k = 1;
      const px = P.x,
        py = P.y;
      P.x = e.x;
      P.y = e.y;
      e.x = px;
      e.y = py;
      e.vx = e.vy = 0;
      P.inv = Math.max(P.inv, 0.6);
      flash = 0.5;
      shake = Math.max(shake, 18);
      burst(P.x, P.y, 25, 1.2);
      const n = 16 + (e.ph || 0) * 4;
      for (let i = 0; i < n; i++) shootE(e.x, e.y, (i * TAU) / n, 230);
      banner('REFLET', 'Inversion');
      sfx('boom');
    }
    if (e.s > 1.4) bossRest(e);
  }
};
const ULT = {
  roi(e, dt) {
    e.s += dt;
    e.tx = e.ty = 0;
    e.par = false;
    if (!e.u) {
      e.u = 1;
      banner('ROI CARMIN', 'Mille lames');
      sfx('boss');
    }
    e.k -= dt;
    if (e.k <= 0) {
      if (e.n >= 8 + e.ph * 2) {
        e.u = 0;
        ultEnd(e);
        return;
      }
      e.k = 0.3;
      e.n++;
      const [x, y] = ringPt(R() * TAU),
        b = Math.atan2(P.y - y, P.x - x);
      HZ.push({ x1: x, y1: y, x2: x + Math.cos(b) * 1300, y2: y + Math.sin(b) * 1300, t: 0.45, l: 0.15 });
    }
  },
  oeil(e, dt) {
    e.s += dt;
    e.cl = false;
    e.lid = Math.min(1, e.lid + dt * 3);
    e.cw = 0.85;
    e.ga += dt * 1.6;
    if (!e.u) {
      e.u = 1;
      banner('L’ŒIL', 'Œil du cyclone');
      sfx('boss');
    }
    const ta = Math.atan2(P.y - e.y, P.x - e.x);
    if (
      !P.dead &&
      P.inv <= 0 &&
      Math.abs(Math.atan2(Math.sin(ta - e.ga), Math.cos(ta - e.ga))) < e.cw &&
      hyp(P.x - e.x, P.y - e.y) < 950
    )
      hurt(12 * HD());
    e.k -= dt;
    if (e.k <= 0) {
      e.k = 0.12;
      const c = FG || { x: e.x, y: e.y, r: 600 };
      EB.push({ x: c.x + rnd(-c.r * 0.9, c.r * 0.9), y: c.y - c.r + 10, vx: 0, vy: 240, l: 6 });
    }
    if (e.s > 4) {
      e.cw = 0.32;
      e.u = 0;
      ultEnd(e);
    }
  },
  jumA(e, dt) {
    e.s += dt;
    if (!e.u) {
      e.u = 1;
      banner('LES JUMELLES', 'Danse écarlate');
    }
    const c = e.s % 0.9;
    if (c < 0.4) {
      e.tx = e.ty = 0;
      if (c < 0.3) {
        const a = Math.atan2(P.y - e.y, P.x - e.x);
        e.ax = Math.cos(a);
        e.ay = Math.sin(a);
      }
    } else {
      e.tx = e.ax * 1100;
      e.ty = e.ay * 1100;
      e.steer = 20;
    }
    if (e.s > 3.6) {
      e.u = 0;
      ultEnd(e);
    }
  },
  jumB(e, dt) {
    e.s += dt;
    e.tx = e.ty = 0;
    if (!e.u) {
      e.u = 1;
      banner('LES JUMELLES', 'Rose blanche');
    }
    e.k -= dt;
    if (e.k <= 0) {
      e.k = 0.09;
      for (let i = 0; i < 6; i++) {
        const a = (i * TAU) / 6 + Math.sin(e.s * 1.5) * 1.2;
        shootE(e.x, e.y, a, 210);
      }
    }
    if (e.s > 3.6) {
      e.u = 0;
      ultEnd(e);
    }
  },
  oracle(e, dt) {
    e.s += dt;
    e.tx = e.ty = 0;
    if (!e.u) {
      e.u = 1;
      banner('L’ORACLE', 'Fin des temps');
      sfx('boss');
    }
    e.k -= dt;
    if (e.k <= 0) {
      if (e.n >= 3) {
        e.u = 0;
        ultEnd(e);
        return;
      }
      e.k = 1.1;
      e.n++;
      for (let i = 0; i < 10; i++) {
        const t = 0.4 + i * 0.15,
          x = cl(P.x + P.vx * t + rnd(-40, 40), 40, WW - 40),
          y = cl(P.y + P.vy * t + rnd(-40, 40), 40, WH - 40);
        mine(x, y, 0.8 + i * 0.04, 10, 220);
      }
      const n = 20;
      for (let i = 0; i < n; i++) shootE(e.x, e.y, (i * TAU) / n + e.n, 200);
    }
  },
  machine(e, dt, nx, ny) {
    if (!e.u) {
      e.u = 1;
      e.s = 0;
      banner('LA MACHINE', 'Surcharge');
      sfx('boss');
    }
    e.s += dt;
    BAI.machine(e, dt, nx, ny);
    if (e.s > 4.5) {
      e.u = 0;
      ultEnd(e);
    }
  },
  devoreur(e, dt) {
    e.s += dt;
    e.tx = e.ty = 0;
    if (!e.u) {
      e.u = 1;
      banner('LE DÉVOREUR', 'Festin');
      sfx('boss');
      for (let i = 0; i < 12; i++) {
        const [x, y] = ringPt((i * TAU) / 12);
        const l = spawnE('larve', x, y);
        l.q = e;
      }
    }
    if (!P.dead && P.dt <= 0) {
      const dx = e.x - P.x,
        dy = e.y - P.y,
        dd = hyp(dx, dy) || 1;
      P.x += (dx / dd) * 110 * dt;
      P.y += (dy / dd) * 110 * dt;
    }
    if (e.s > 3.6) {
      e.u = 0;
      ultEnd(e);
    }
  },
  mono(e, dt) {
    e.tx = e.ty = 0;
    e.s += dt;
    if (e.k === 0) {
      e.k = 1;
      const n = e.ph > 1 ? 6 : 4,
        o = Math.atan2(P.y - e.y, P.x - e.x) + Math.PI / n;
      e.bms = Array.from({ length: n }, (_, i) => o + (i * TAU) / n);
      e.bmOn = false;
      banner('MONOLITHE', 'Rotation infernale');
      sfx('boss');
    }
    if (e.s > 0.9) e.bmOn = true;
    if (e.bmOn) e.bms = e.bms.map(a => a + dt * (0.9 + e.ph * 0.2));
    beamHit(e, 760, 18);
    if (e.s > 0.9) {
      e.k -= dt;
      if (e.k <= 0) {
        e.k = 0.5;
        for (const a of e.bms) shootE(e.x, e.y, a + Math.PI / e.bms.length, 200);
      }
    }
    if (e.s > 4.4) ultEnd(e);
  },
  hydre(e, dt) {
    e.tx = e.ty = 0;
    e.s += dt;
    e.a += dt * 1.6;
    e.k -= dt;
    if (e.s < 0.1 && !e.u) {
      e.u = 1;
      banner('HYDRE', 'Rugissement');
      sfx('boss');
      shake = Math.max(shake, 20);
    }
    const H = hydraHeads(e);
    if (e.k <= 0 && e.s > 0.6) {
      e.k = 0.09;
      H.forEach((h, i) => {
        shootE(h[0], h[1], h[3], 230);
        shootE(h[0], h[1], h[3] + 0.35, 200);
        if (e.hf) e.hf[i] = 1;
      });
    }
    if (e.s > 3.6) {
      e.u = 0;
      ultEnd(e);
    }
  },
  tisse(e, dt) {
    e.s += dt;
    if (e.s > 6) {
      ultEnd(e);
      return;
    }
    if (e.k === 0) {
      e.k = 1;
      e.tx = e.ty = 0;
      for (let i = 0; i < 8; i++) {
        const a1 = R() * TAU,
          a2 = a1 + rnd(1.6, 3.2),
          [x1, y1] = ringPt(a1),
          [x2, y2] = ringPt(a2);
        HZ.push({ x1, y1, x2, y2, t: 1, l: 4.2 });
      }
      banner('TISSEUSE', 'Toile mortelle');
      sfx('lance');
    } else if (e.s > 1.1) {
      e.j = (e.j || 0) - dt;
      if (e.n < 3) {
        if (e.k === 1) {
          e.k = 2;
          const a = Math.atan2(P.y - e.y, P.x - e.x);
          e.gx = cl(P.x + Math.cos(a) * 120, 80, WW - 80);
          e.gy = cl(P.y + Math.sin(a) * 120, 80, WH - 80);
        }
        const dx = e.gx - e.x,
          dy = e.gy - e.y,
          dd = hyp(dx, dy);
        if (dd < 30) {
          e.n++;
          e.k = 1;
          const n = 14;
          for (let i = 0; i < n; i++) shootE(e.x, e.y, (i * TAU) / n, 240);
        } else {
          e.tx = (dx / dd) * 1250;
          e.ty = (dy / dd) * 1250;
          e.steer = 24;
        }
      } else ultEnd(e);
    }
  },
  reine(e, dt) {
    e.s += dt;
    e.tx = e.ty = 0;
    e.k -= dt;
    if (e.n === 0) {
      e.n = 1;
      const n = 8 + e.ph * 2;
      for (let i = 0; i < n; i++) {
        const a = (i * TAU) / n,
          g = spawnE('garde', e.x + Math.cos(a) * (e.r + 46), e.y + Math.sin(a) * (e.r + 46));
        g.q = e;
        g.oi = a;
        g.oa = 0;
        g.sp = 0.5;
        g.cd = rnd(1, 3);
      }
      banner('REINE DE L’ESSAIM', 'Essaim impérial');
      sfx('boss');
    }
    if (e.k <= 0 && e.n < 5) {
      e.k = 0.65;
      e.n++;
      const n = 16,
        o = R() * TAU;
      for (let i = 0; i < n; i++) {
        const a = o + (i * TAU) / n,
          x = P.x + Math.cos(a) * 430,
          y = P.y + Math.sin(a) * 430;
        EB.push({ x, y, vx: -Math.cos(a) * 150, vy: -Math.sin(a) * 150, l: 5, h: 0.7, hs: 150 });
      }
      sfx('pulse');
    }
    if (e.s > 3.8) ultEnd(e);
  },
  chronos(e, dt) {
    chrHands(e, dt, 0.15);
    e.tx = e.ty = 0;
    e.s += dt;
    if (e.k === 0) {
      e.k = 1;
      for (const b of EB) {
        b.fx = b.vx;
        b.fy = b.vy;
        b.vx = b.vy = 0;
        b.fz = 1.9;
        b.l += 2;
      }
      for (const [R0, n] of [
        [220, 20],
        [320, 28],
        [420, 36]
      ])
        for (let i = 0; i < n; i++) {
          const a = (i * TAU) / n + R0,
            sp = 200 + R0 * 0.15;
          EB.push({
            x: P.x + Math.cos(a) * R0,
            y: P.y + Math.sin(a) * R0,
            vx: 0,
            vy: 0,
            l: 7,
            fz: 1.9,
            fx: -Math.cos(a) * sp,
            fy: -Math.sin(a) * sp
          });
        }
      banner('CHRONOS', 'Minuit');
      flash = 0.4;
      sfx('boss');
    }
    if (e.s > 3) ultEnd(e);
  },
  archange(e, dt) {
    e.tx = e.ty = 0;
    e.s += dt;
    const c = e.s % 1.15,
      i = Math.floor(e.s / 1.15);
    if (e.s < 0.05 && !e.u) {
      e.u = 1;
      banner('ARCHANGE', 'Apocalypse');
      sfx('boss');
    }
    if (i >= 3) {
      e.vis = 1;
      e.gh = false;
      e.u = 0;
      e.lx = undefined;
      ultEnd(e);
      return;
    }
    e.gh = true;
    e.vis = Math.max(0, 1 - c * 4);
    if (c < 0.75) {
      e.lx = P.x;
      e.ly = P.y;
      e.ul = i;
    } else if (e.n <= i && c >= 1) {
      e.n = i + 1;
      e.x = e.lx;
      e.y = e.ly;
      e.vx = e.vy = 0;
      e.vis = 1;
      if (!P.dead && hyp(P.x - e.x, P.y - e.y) < 140) hurt(24 * HD());
      RG.push({ x: e.x, y: e.y, r: 20, v: 900, l: 0.5, m: 0.5, s: 2, c: WHITE });
      shake = Math.max(shake, 22);
      sfx('boom');
      for (let j = 0; j < 18; j++) shootE(e.x, e.y, (j * TAU) / 18 + i * 0.17, 240);
    }
  },
  neant(e, dt) {
    e.tx = e.ty = 0;
    e.s += dt;
    e.k -= dt;
    if (e.n === 0) {
      e.n = 1;
      if (FG) {
        FG.otr = FG.tr;
        FG.tr = 360;
      }
      banner('NÉANT', 'Horizon des événements');
      sfx('boss');
    }
    if (!P.dead && P.dt <= 0) {
      const dx = e.x - P.x,
        dy = e.y - P.y,
        d = hyp(dx, dy) || 1,
        f = 150 * dt;
      if (d > 60) {
        P.x += (dx / d) * f;
        P.y += (dy / d) * f;
      }
    }
    if (e.k <= 0) {
      e.k = 0.7;
      const n = 26,
        o = R() * TAU;
      for (let i = 0; i < n; i++) {
        const a = o + (i * TAU) / n;
        if (i % 7 === 0) continue;
        shootE(e.x, e.y, a, 200);
      }
    }
    if (e.s > 4.4) {
      if (FG && FG.otr) FG.tr = FG.otr;
      ultEnd(e);
    }
  },
  reflet(e, dt) {
    e.s += dt;
    e.tx = e.ty = 0;
    e.k -= dt;
    if (e.n === 0) {
      e.n = 1;
      for (let i = 0; i < 4; i++) {
        const o = spawnE('ombre', e.x + rnd(-40, 40), e.y + rnd(-40, 40));
        o.q = e;
        o.mm = i;
        o.sp = 0.4;
        o.lt = 8;
      }
      banner('REFLET', 'Galerie des glaces');
      sfx('boss');
    }
    if (e.k <= 0) {
      e.k = 0.08;
      for (let i = 0; i < 3; i++) shootE(e.x, e.y, e.s * 1.7 + (i * TAU) / 3, 240);
    }
    if (e.s > 3.4) ultEnd(e);
  }
};
function bossPhase(e) {
  if (FG && e.ph === 2) FG.tr = 520;
  if (e.bk !== 'hydre')
    banner(BOSSK[e.bk || 'mono'].n, 'PHASE ' + (e.ph + 1) + (FG && e.ph === 2 ? ' · L’ARÈNE SE RESSERRE' : ''));
  sfx('boss');
  shake = Math.max(shake, 14);
  RG.push({ x: e.x, y: e.y, r: e.r, v: 900, l: 0.5, m: 0.5, s: 2, c: WHITE });
  for (const b of EB) if (hyp(b.x - e.x, b.y - e.y) < 320) b.l = 0;
  e.st = 9;
  e.s = 0;
  e.k = 0;
  e.n = 0;
  e.tx = e.ty = 0;
  e.vul = 0;
  e.gh = false;
  e.vis = 1;
}

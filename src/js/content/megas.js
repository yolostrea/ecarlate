const MG = [
  [
    'ragna',
    'Ragnarök',
    ['e_storm', 'e_thunder'],
    7,
    'Huit colonnes de foudre géantes s’abattent sur les ennemis.',
    () => {
      flash = Math.max(flash, 0.3);
      fxv({
        l: 0.7,
        m: 0.7,
        nog: 1,
        d: (v, k) => {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.fillStyle = `rgba(20,40,90,${0.3 * (1 - k)})`;
          ctx.fillRect(0, 0, cv.width, cv.height);
        }
      });
      for (const e of pickE(8, 1000)) {
        hitE(e, S.dmg * 10, true);
        if (!e.dead) arc(e, S.dmg * 3);
        explode(e.x, e.y, 85, S.dmg * 3);
        vColumn(e.x, e.y, 700, 20, 'rgba(159,211,255,.8)', 'rgba(255,255,255,.95)', 0.45);
        vScorch(e.x, e.y, 70, 3, '110,169,255');
        vShock(e.x, e.y, 120, '#9fd3ff');
        vEmbers(e.x, e.y, 5, ['#9fd3ff', '#ffffff']);
        fxv({
          x: e.x,
          y: e.y,
          l: 0.5,
          m: 0.5,
          d: (v, k) => {
            ctx.globalCompositeOperation = 'lighter';
            ctx.beginPath();
            zig(rnd(-80, 80), -900, 0, 0, 9, 30);
            ctx.strokeStyle = `rgba(159,211,255,${1 - k})`;
            ctx.lineWidth = 16;
            ctx.stroke();
            ctx.strokeStyle = `rgba(255,255,255,${1 - k})`;
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.fillStyle = `rgba(159,211,255,${0.25 * (1 - k)})`;
            ctx.beginPath();
            ctx.arc(0, 0, 50 * (1 - k) + 14, 0, TAU);
            ctx.fill();
          }
        });
      }
      sfx('zap');
      shake = Math.max(shake, 14);
    }
  ],
  [
    'trinity',
    'Trinité',
    ['e_nuke', 'e_chain'],
    9,
    'Une ogive nucléaire file vers le plus gros groupe : flash blanc, boule de feu et champignon qui rase tout.',
    () => {
      const C = pickE(12, 900);
      let t = C[0] || { x: P.x + Math.cos(P.a) * 420, y: P.y + Math.sin(P.a) * 420 },
        bn = -1;
      for (const c of C) {
        let n = 0;
        for (const o of C) if (hyp(o.x - c.x, o.y - c.y) < 200) n++;
        if (n > bn) {
          bn = n;
          t = c;
        }
      }
      const tx = t.x,
        ty = t.y,
        sx = P.x,
        sy = P.y;
      sfx('boss');
      // ogive en vol + cible
      fxv({
        x: tx,
        y: ty,
        l: 1,
        m: 1,
        fa: false,
        nog: 1,
        T: [],
        d: (v, k) => {
          reticle(220, k, RED);
          ctx.strokeStyle = `rgba(255,35,64,${0.5 + 0.5 * Math.sin(time * 30)})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, 240, 0, TAU * (1 - k));
          ctx.stroke();
          ctx.translate(-v.x, -v.y);
          for (const [x, y, a] of v.T) {
            ctx.fillStyle = `rgba(200,190,190,${0.25 * a})`;
            ctx.beginPath();
            ctx.arc(x, y, 14 - 8 * a, 0, TAU);
            ctx.fill();
          }
          const q = k,
            x = sx + (tx - sx) * q,
            y = sy + (ty - sy) * q - Math.sin(q * Math.PI) * 260,
            x2 = sx + (tx - sx) * (q + 0.02),
            y2 = sy + (ty - sy) * (q + 0.02) - Math.sin((q + 0.02) * Math.PI) * 260;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(Math.atan2(y2 - y, x2 - x));
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = `rgba(255,170,60,${0.7 + 0.3 * Math.sin(time * 50)})`;
          ctx.beginPath();
          ctx.moveTo(-14, -5);
          ctx.lineTo(-40 - Math.random() * 14, 0);
          ctx.lineTo(-14, 5);
          ctx.fill();
          ctx.globalCompositeOperation = 'source-over';
          ctx.fillStyle = '#e8e2dc';
          ctx.strokeStyle = RED;
          ctx.lineWidth = 2;
          pth([
            [18, 0],
            [8, -6],
            [-14, -6],
            [-20, -12],
            [-20, 12],
            [-14, 6],
            [8, 6]
          ]);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = RED;
          ctx.fillRect(-2, -6, 4, 12);
          ctx.restore();
        },
        u: v => {
          const q = 1 - v.l / v.m,
            x = sx + (tx - sx) * q,
            y = sy + (ty - sy) * q - Math.sin(q * Math.PI) * 260;
          v.T.push([x, y, 1]);
          for (const p of v.T) p[2] -= 0.04;
          v.T = v.T.filter(p => p[2] > 0);
          fx1(v, () => {
            explode(tx, ty, 320, S.dmg * 14);
            flash = Math.max(flash, 0.7);
            shake = Math.max(shake, 30);
            sfx('boom');
            vScorch(tx, ty, 300, 7);
            vEmbers(tx, ty, 40);
            vShock(tx, ty, 800, '#ffb020');
            ZN.push({ x: tx, y: ty, r: 170, l: 4, m: 4, d: S.dmg * 2, k: 0, c: 'fire' });
            const PU = Array.from({ length: 9 }, (_, i) => [(i / 8 - 0.5) * 2, rnd(0.8, 1.2), rnd(0, TAU)]);
            fxv({
              x: tx,
              y: ty,
              l: 3.2,
              m: 3.2,
              fa: false,
              nog: 1,
              d: (w, k) => {
                const fade = Math.min(1, (1 - k) * 2.5);
                // anneau de poussière au sol
                ctx.strokeStyle = `rgba(170,140,130,${0.35 * (1 - k)})`;
                ctx.lineWidth = 50 * (1 - k) + 6;
                ctx.beginPath();
                ctx.ellipse(0, 0, 80 + k * 700, 40 + k * 300, 0, 0, TAU);
                ctx.stroke();
                ctx.globalCompositeOperation = 'lighter';
                // boule de feu
                const fr = 280 * Math.min(1, k * 8) * (1 - k * 0.55),
                  g = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(1, fr));
                g.addColorStop(0, `rgba(255,255,245,${fade})`);
                g.addColorStop(0.25, `rgba(255,230,140,${0.95 * fade})`);
                g.addColorStop(0.55, `rgba(255,120,30,${0.8 * fade})`);
                g.addColorStop(1, 'rgba(200,20,30,0)');
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(0, 0, fr, 0, TAU);
                ctx.fill();
                // flash
                if (k < 0.08) {
                  ctx.fillStyle = `rgba(255,255,255,${1 - k / 0.08})`;
                  ctx.beginPath();
                  ctx.arc(0, 0, 900, 0, TAU);
                  ctx.fill();
                }
                ctx.globalCompositeOperation = 'source-over';
                // champignon : tige + chapeau de fumée incandescente
                const rise = Math.min(1, k * 1.6),
                  top = -60 - rise * 300,
                  sw = 26 + rise * 22;
                const sg = ctx.createLinearGradient(0, 0, 0, top);
                sg.addColorStop(0, `rgba(120,30,20,${0.75 * fade})`);
                sg.addColorStop(1, `rgba(255,140,60,${0.85 * fade})`);
                ctx.fillStyle = sg;
                ctx.beginPath();
                ctx.moveTo(-sw * 1.6, 0);
                ctx.quadraticCurveTo(-sw * 0.6, top * 0.5, -sw * 0.8, top);
                ctx.lineTo(sw * 0.8, top);
                ctx.quadraticCurveTo(sw * 0.6, top * 0.5, sw * 1.6, 0);
                ctx.fill();
                for (const [ox, s, ph] of PU) {
                  const cr = (55 + rise * 45) * s,
                    cx = ox * (70 + rise * 90) + Math.sin(time * 2 + ph) * 6,
                    cy = top - Math.abs(ox) * -18 - 10;
                  const cg = ctx.createRadialGradient(cx, cy - cr * 0.3, cr * 0.1, cx, cy, cr);
                  cg.addColorStop(0, `rgba(255,210,130,${0.9 * fade})`);
                  cg.addColorStop(0.5, `rgba(230,90,40,${0.75 * fade})`);
                  cg.addColorStop(1, `rgba(70,15,15,${0.5 * fade})`);
                  ctx.fillStyle = cg;
                  ctx.beginPath();
                  ctx.arc(cx, cy, cr, 0, TAU);
                  ctx.fill();
                }
              }
            });
          });
        }
      });
    }
  ],
  [
    'abysse',
    'Abysse',
    ['e_sing', 'e_horizon'],
    8,
    'Une faille noire déchire l’écran, aspire et broie les ennemis.',
    () => {
      const a = R() * Math.PI,
        P2 = Array.from({ length: 14 }, (_, i) => [((i / 13) * 2 - 1) * 900, rnd(-25, 25)]);
      fxv({
        x: P.x + Math.cos(P.a) * 200,
        y: P.y + Math.sin(P.a) * 200,
        a,
        l: 1.8,
        m: 1.8,
        P2,
        fa: false,
        d: (v, k) => {
          ctx.rotate(v.a);
          const w = Math.min(1, k * 4) * (k > 0.8 ? (1 - k) * 5 : 1);
          ctx.fillStyle = '#000';
          ctx.beginPath();
          v.P2.forEach(([x, y]) => ctx.lineTo(x, y - 20 * w));
          for (let i = v.P2.length - 1; i >= 0; i--) ctx.lineTo(v.P2[i][0], v.P2[i][1] + 20 * w);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,35,64,.6)';
          ctx.lineWidth = 8;
          ctx.stroke();
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 36; i++) {
            const x = ((i * 61) % 1800) - 900,
              ph = (k * 3 + i * 0.37) % 1,
              yy = (i % 2 ? 1 : -1) * (240 * (1 - ph) + 20 * w);
            ctx.fillStyle = i % 3 ? `rgba(255,35,64,${ph})` : `rgba(255,255,255,${ph})`;
            ctx.fillRect(x, yy, 3, 3);
          }
          if (((time * 12) | 0) % 3 === 0) {
            ctx.strokeStyle = 'rgba(255,255,255,.7)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            zig(rnd(-800, 800), -20 * w, rnd(-800, 800), 20 * w, 5, 12);
            ctx.stroke();
          }
        },
        u: (v, dt) => {
          const c = Math.cos(v.a),
            s = Math.sin(v.a);
          for (const e of E) {
            if (e.dead || e.type === 'boss') continue;
            const rx = e.x - v.x,
              ry = e.y - v.y,
              al = rx * c + ry * s,
              pp = -rx * s + ry * c;
            if (Math.abs(al) < 900 && Math.abs(pp) < 260) {
              e.vx += s * pp * 20 * dt;
              e.vy -= c * pp * 20 * dt;
            }
          }
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 <= 0) {
            v.t2 = 0.2;
            hitL(v.x - c * 900, v.y - s * 900, v.x + c * 900, v.y + s * 900, 40, S.dmg * 3);
            const t3 = rnd(-700, 700);
            explode(v.x + c * t3, v.y + s * t3, 80, S.dmg * 2);
            vScorch(v.x + c * t3, v.y + s * t3, 50, 2.5, '255,35,64');
          }
        }
      });
    }
  ],
  [
    'meteor',
    'Pluie d’astéroïdes',
    ['e_comet', 'e_carpet'],
    8,
    'Douze astéroïdes en flammes fendent le ciel, creusent des cratères et projettent des roches brûlantes.',
    () => {
      const T = pickE(12, 900);
      for (let i = 0; i < 12; i++) {
        const e = T[i % Math.max(1, T.length)],
          L = 0.75 + i * 0.11,
          sz = rnd(18, 30),
          RP = rockPts(9);
        fxv({
          x: e ? e.x + rnd(-60, 60) : P.x + rnd(-400, 400),
          y: e ? e.y + rnd(-60, 60) : P.y + rnd(-300, 300),
          l: L,
          m: L,
          fa: false,
          nog: 1,
          RP,
          sz,
          d: (v, k) => {
            const t = Math.max(0, (k * v.m - (v.m - 0.5)) / 0.5);
            reticle(100, k, '#ff6a3d');
            ctx.fillStyle = `rgba(0,0,0,${0.45 * t})`;
            ctx.beginPath();
            ctx.ellipse(0, 0, v.sz * (0.5 + t), v.sz * 0.4 * (0.5 + t), 0, 0, TAU);
            ctx.fill();
            if (t <= 0) return;
            const sx = 320 * (1 - t),
              sy = -560 * (1 - t),
              a = Math.atan2(560, -320);
            ctx.save();
            ctx.translate(sx, sy);
            ctx.globalCompositeOperation = 'lighter';
            ctx.rotate(a + Math.PI);
            const g = ctx.createLinearGradient(0, 0, 220, 0);
            g.addColorStop(0, 'rgba(255,240,200,.95)');
            g.addColorStop(0.3, 'rgba(255,140,40,.75)');
            g.addColorStop(1, 'rgba(200,30,20,0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.moveTo(0, -v.sz * 0.9);
            ctx.quadraticCurveTo(110, -v.sz * 0.5 + Math.sin(time * 40) * 4, 220, 0);
            ctx.quadraticCurveTo(110, v.sz * 0.5, 0, v.sz * 0.9);
            ctx.fill();
            ctx.restore();
            ctx.save();
            ctx.translate(sx, sy);
            ctx.rotate(time * 4);
            ctx.fillStyle = '#3a1a10';
            ctx.strokeStyle = '#ffb020';
            ctx.lineWidth = 2.5;
            rockPath(v.RP, v.sz);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = 'rgba(255,120,40,.6)';
            rockPath(v.RP, v.sz * 0.45);
            ctx.fill();
            ctx.restore();
          },
          u: v =>
            fx1(v, v => {
              explode(v.x, v.y, 110, S.dmg * 7);
              vScorch(v.x, v.y, 95, 5);
              vShock(v.x, v.y, 160, '#ff6a3d');
              vEmbers(v.x, v.y, 10);
              debris(v.x, v.y, 10, 40, ['#5a2a18', '#ff8a3d']);
              shake = Math.max(shake, 9);
            })
        });
      }
    }
  ],
  [
    'solaire',
    'Éruption solaire',
    ['e_sun', 'e_inferno'],
    8,
    'Des boucles de feu solaire jaillissent autour de toi et embrasent tout.',
    () => {
      hitR(P.x, P.y, 300, S.dmg * 6);
      for (const e of alive(300)) {
        e.burn = Math.max(e.burn || 0, 3);
        e.bd = Math.max(e.bd || 0, S.dmg);
      }
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8;
        ZN.push({
          x: P.x + Math.cos(a) * 200,
          y: P.y + Math.sin(a) * 200,
          r: 50,
          l: 3,
          m: 3,
          d: S.dmg * 2,
          k: 0,
          c: 'fire'
        });
      }
      shake = Math.max(shake, 12);
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8,
          x = P.x + Math.cos(a) * 200,
          y = P.y + Math.sin(a) * 200;
        vColumn(x, y, 220, 26, 'rgba(255,140,40,.85)', 'rgba(255,235,170,.95)', 0.9);
        vScorch(x, y, 60, 3);
      }
      vEmbers(P.x, P.y, 24);
      vShock(P.x, P.y, 300, '#ffb020');
      fxv({
        l: 1.2,
        m: 1.2,
        nog: 1,
        fa: false,
        d: (v, k) => {
          onP(v);
          ctx.globalCompositeOperation = 'lighter';
          const r = 90 * Math.sin((Math.min(1, k * 3) * Math.PI) / 2) * (1 - k * 0.4) + 1,
            g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2);
          g.addColorStop(0, `rgba(255,250,220,${1 - k})`);
          g.addColorStop(0.35, `rgba(255,180,60,${0.8 * (1 - k)})`);
          g.addColorStop(1, 'rgba(255,60,20,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, r * 2, 0, TAU);
          ctx.fill();
        }
      });
      fxv({
        l: 1.2,
        m: 1.2,
        d: (v, k) => {
          onP(v);
          ctx.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 6; i++) {
            const a = (i * TAU) / 6 + k,
              h = Math.sin(Math.min(1, k * 2) * Math.PI) * 220;
            ctx.strokeStyle = `rgba(255,${120 + i * 20},40,${1 - k})`;
            ctx.lineWidth = 10 * (1 - k) + 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a - 0.35) * 50, Math.sin(a - 0.35) * 50);
            ctx.bezierCurveTo(
              Math.cos(a - 0.3) * h * 1.4,
              Math.sin(a - 0.3) * h * 1.4,
              Math.cos(a + 0.3) * h * 1.4,
              Math.sin(a + 0.3) * h * 1.4,
              Math.cos(a + 0.35) * 50,
              Math.sin(a + 0.35) * 50
            );
            ctx.stroke();
          }
          ctx.strokeStyle = `rgba(255,200,80,${1 - k})`;
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.arc(0, 0, 300 * k, 0, TAU);
          ctx.stroke();
        }
      });
    }
  ],
  [
    'glace',
    'Âge de glace',
    ['e_zero', 'e_glacier'],
    9,
    'Un flocon géant gèle tout l’écran, puis la glace vole en éclats.',
    () => {
      const A = alive(900);
      for (const e of A) e.frz = Math.max(e.frz || 0, e.type === 'boss' ? 0.6 : 2);
      fxv({
        l: 1.4,
        m: 1.4,
        nog: 1,
        fa: false,
        A,
        d: (v, k) => {
          ctx.translate(-v.x, -v.y);
          ctx.globalCompositeOperation = 'lighter';
          const g = Math.min(1, k * 5);
          for (const e of v.A.slice(0, 40)) {
            if (e.dead) continue;
            ctx.save();
            ctx.translate(e.x, e.y);
            for (let i = 0; i < 5; i++) {
              ctx.rotate(TAU / 5 + 0.3);
              ctx.fillStyle = i % 2 ? 'rgba(191,230,255,.55)' : 'rgba(255,255,255,.7)';
              pth([
                [0, -4],
                [(e.r + 14) * g, 0],
                [0, 4]
              ]);
              ctx.closePath();
              ctx.fill();
            }
            ctx.restore();
          }
        }
      });
      fxv({
        l: 1.4,
        m: 1.4,
        A,
        d: (v, k) => {
          onP(v);
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(200,235,255,${1 - k})`;
          ctx.lineWidth = 4;
          const R0 = 100 + k * 600;
          ctx.rotate(k * 0.6);
          for (let i = 0; i < 6; i++) {
            ctx.save();
            ctx.rotate((i * TAU) / 6);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(R0, 0);
            for (const t of [0.3, 0.55, 0.8]) {
              ctx.moveTo(R0 * t, 0);
              ctx.lineTo(R0 * t + R0 * 0.12, -R0 * 0.1);
              ctx.moveTo(R0 * t, 0);
              ctx.lineTo(R0 * t + R0 * 0.12, R0 * 0.1);
            }
            ctx.stroke();
            ctx.restore();
          }
        },
        u: v => {
          if (v.l < 0.4 && !v.done) {
            v.done = 1;
            for (const e of v.A)
              if (!e.dead) {
                hitE(e, S.dmg * 9, true);
                sparks(e.x, e.y, 6, '#bfe6ff');
                debris(e.x, e.y, 6, 18, ['#bfe6ff', '#ffffff']);
                vScorch(e.x, e.y, 50, 2.5, '124,199,242');
                if (R() < 0.4) explode(e.x, e.y, 70, S.dmg * 2);
              }
            sfx('boom');
            vShock(P.x, P.y, 700, '#bfe6ff');
            flash = Math.max(flash, 0.3);
          }
        }
      });
    }
  ],
  [
    'dragon',
    'Dragon orbital',
    ['e_crown', 'e_eclipse'],
    10,
    'Un dragon écarlate ailé s’enroule autour de toi pendant 6 s, crache du feu et dévore tout ce qu’il touche.',
    () => {
      const DP = t => {
        const o = [];
        for (let i = 0; i < 20; i++) {
          const a = t * 2.4 - i * 0.14,
            r = 180 + Math.sin(t * 3 - i * 0.4) * 28;
          o.push([Math.cos(a) * r, Math.sin(a) * r, a]);
        }
        return o;
      };
      fxv({
        l: 6,
        m: 6,
        fa: false,
        DP,
        d: (v, k) => {
          onP(v);
          const t = v.m - v.l,
            pts = v.DP(t),
            N = pts.length,
            br = t % 1.6 < 0.6,
            al = Math.min(1, k * 8, v.l * 2);
          ctx.globalAlpha = al;
          ctx.lineCap = 'round';
          const [wx, wy, wa] = pts[4],
            fl = Math.sin(t * 10);
          for (const sd of [1, -1]) {
            ctx.save();
            ctx.translate(wx, wy);
            ctx.rotate(wa + (sd > 0 ? 0 : Math.PI));
            ctx.scale(1, 1 + fl * 0.25);
            ctx.fillStyle = 'rgba(110,0,18,.75)';
            ctx.strokeStyle = RED;
            ctx.lineWidth = 2;
            lp([
              [0, 0],
              [14, 24],
              [60, 40],
              [44, 58],
              [90, 72],
              [58, 90],
              [92, 118],
              [20, 70],
              [-14, 22]
            ]);
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = 'rgba(255,180,190,.5)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            for (const [x, y] of [
              [60, 40],
              [90, 72],
              [92, 118]
            ]) {
              ctx.moveTo(0, 0);
              ctx.lineTo(x, y);
            }
            ctx.stroke();
            ctx.restore();
          }
          for (let i = N - 1; i > 0; i--) {
            const [x1, y1] = pts[i],
              [x2, y2] = pts[i - 1],
              w = 4 + (N - i) * 1.15;
            ctx.strokeStyle = i % 2 ? '#7a0014' : RED;
            ctx.lineWidth = w;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            if (i % 2 === 0 && i < N - 2) {
              const a = Math.atan2(y2 - y1, x2 - x1);
              ctx.save();
              ctx.translate(x1, y1);
              ctx.rotate(a);
              ctx.fillStyle = '#f6f1ee';
              lp([
                [-4, -w * 0.45],
                [4, -w * 0.45],
                [0, -w * 0.45 - 9]
              ]);
              ctx.fill();
              ctx.restore();
            }
          }
          const [hx, hy, ha] = pts[0],
            dir = ha + Math.PI / 2;
          ctx.save();
          ctx.translate(hx, hy);
          ctx.rotate(dir);
          if (br) {
            ctx.globalCompositeOperation = 'lighter';
            const g = ctx.createLinearGradient(20, 0, 240, 0);
            g.addColorStop(0, 'rgba(255,245,210,.95)');
            g.addColorStop(0.4, 'rgba(255,150,40,.8)');
            g.addColorStop(1, 'rgba(200,20,40,0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.moveTo(24, 0);
            ctx.lineTo(240, -60 - Math.sin(t * 30) * 10);
            ctx.quadraticCurveTo(260, 0, 240, 60 + Math.sin(t * 27) * 10);
            ctx.closePath();
            ctx.fill();
            ctx.globalCompositeOperation = 'source-over';
          }
          ctx.fillStyle = '#1a0306';
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 2;
          lp([
            [34, 0],
            [18, -10],
            [4, -16],
            [-14, -13],
            [-20, 0],
            [-14, 13],
            [4, 16],
            [18, 10]
          ]);
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = '#f6f1ee';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(-8, -13);
          ctx.quadraticCurveTo(-26, -20, -40, -34);
          ctx.moveTo(-8, 13);
          ctx.quadraticCurveTo(-26, 20, -40, 34);
          ctx.stroke();
          ctx.fillStyle = RED;
          ctx.shadowBlur = LQ ? 0 : 14;
          ctx.shadowColor = RED;
          for (const sd of [-1, 1]) {
            ctx.beginPath();
            ctx.ellipse(12, sd * 8, 5, 2.5, 0, 0, TAU);
            ctx.fill();
          }
          ctx.restore();
        },
        u: (v, dt) => {
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 > 0) return;
          v.t2 = 0.1;
          const t = v.m - v.l,
            pts = v.DP(t);
          for (let i = 0; i < 20; i += 3) hitR(P.x + pts[i][0], P.y + pts[i][1], 26, S.dmg * 2.2);
          if (t % 1.6 < 0.6) {
            const [hx, hy, ha] = pts[0],
              dir = ha + Math.PI / 2,
              x = P.x + hx,
              y = P.y + hy;
            hitL(x, y, x + Math.cos(dir) * 240, y + Math.sin(dir) * 240, 50, S.dmg * 3);
            if (R() < 0.4) vScorch(x + Math.cos(dir) * 180, y + Math.sin(dir) * 180, 40, 2.5);
            vEmbers(x + Math.cos(dir) * 150, y + Math.sin(dir) * 150, 2);
            if (R() < 0.3) explode(x + Math.cos(dir) * 200, y + Math.sin(dir) * 200, 80, S.dmg * 2);
          }
        }
      });
    }
  ],
  [
    'cage',
    'Prison de lumière',
    ['e_anni', 'e_grid'],
    9,
    'Une cage hexagonale de lasers tourne autour de toi pendant 4 s.',
    () => {
      fxv({
        l: 4,
        m: 4,
        fa: false,
        d: (v, k) => {
          onP(v);
          const t = v.m - v.l,
            R0 = 230,
            V = [0, 1, 2, 3, 4, 5].map(i => [
              Math.cos(t * 1.2 + (i * TAU) / 6) * R0,
              Math.sin(t * 1.2 + (i * TAU) / 6) * R0
            ]);
          ctx.globalCompositeOperation = 'lighter';
          pth([...V, V[0]]);
          ctx.strokeStyle = RED;
          ctx.lineWidth = 12 + pulse * 6;
          ctx.stroke();
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.fillStyle = '#fff';
          for (const [x, y] of V) {
            ctx.beginPath();
            ctx.arc(x, y, 7, 0, TAU);
            ctx.fill();
          }
          for (const [x, y] of V) {
            const rr = 30 + pulse * 10,
              g = ctx.createRadialGradient(x, y, 0, x, y, rr);
            g.addColorStop(0, 'rgba(255,255,255,.9)');
            g.addColorStop(0.4, 'rgba(255,35,64,.6)');
            g.addColorStop(1, 'rgba(255,35,64,0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(x, y, rr, 0, TAU);
            ctx.fill();
          }
          ctx.strokeStyle = 'rgba(255,35,64,.35)';
          ctx.lineWidth = 2;
          ctx.save();
          ctx.rotate(-t * 0.8);
          for (const o of [0, Math.PI / 3]) {
            ctx.beginPath();
            for (let j = 0; j < 3; j++) {
              const a = o + (j * TAU) / 3;
              ctx.lineTo(Math.cos(a) * 200, Math.sin(a) * 200);
            }
            ctx.closePath();
            ctx.stroke();
          }
          ctx.restore();
        },
        u: (v, dt) => {
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 > 0) return;
          v.t2 = 0.12;
          const t = v.m - v.l;
          for (let i = 0; i < 6; i++) {
            const a = t * 1.2 + (i * TAU) / 6,
              b = a + TAU / 6;
            hitL(
              P.x + Math.cos(a) * 230,
              P.y + Math.sin(a) * 230,
              P.x + Math.cos(b) * 230,
              P.y + Math.sin(b) * 230,
              14,
              S.dmg * 2.5
            );
          }
          if (R() < 0.7) {
            const a = t * 1.2 + (((R() * 6) | 0) * TAU) / 6,
              q = R(),
              b = a + TAU / 6;
            sparks(
              P.x + Math.cos(a) * 230 * (1 - q) + Math.cos(b) * 230 * q,
              P.y + Math.sin(a) * 230 * (1 - q) + Math.sin(b) * 230 * q,
              3,
              '#fff'
            );
          }
        }
      });
    }
  ],
  [
    'armada',
    'Armada',
    ['e_legion', 'e_fortress'],
    9,
    'Une escadrille de six chasseurs traverse l’écran en mitraillant.',
    () => {
      fxv({
        l: 1.6,
        m: 1.6,
        a: R() * TAU,
        nog: 1,
        fa: false,
        d: (v, k) => {
          onP(v);
          ctx.rotate(v.a);
          const X = -900 + k * 1800;
          for (let i = 0; i < 6; i++) {
            const ox = X - Math.abs(i - 2.5) * 40,
              oy = (i - 2.5) * 70;
            ctx.save();
            ctx.translate(ox + 50, oy + 40);
            ctx.scale(0.45, 0.45);
            ctx.fillStyle = 'rgba(0,0,0,.3)';
            bomberPath();
            ctx.fill();
            ctx.restore();
            ctx.save();
            ctx.translate(ox, oy);
            ctx.scale(0.5, 0.5);
            ctx.fillStyle = '#f6f1ee';
            ctx.strokeStyle = RED;
            ctx.lineWidth = 3;
            bomberPath();
            ctx.fill();
            ctx.stroke();
            ctx.globalCompositeOperation = 'lighter';
            ctx.fillStyle = `rgba(255,150,50,${0.7 + 0.3 * Math.sin(time * 40 + i)})`;
            ctx.beginPath();
            ctx.ellipse(-62, 0, 20, 5, 0, 0, TAU);
            ctx.fill();
            ctx.restore();
            ctx.strokeStyle = 'rgba(255,35,64,.8)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(ox - 14, oy);
            ctx.lineTo(ox - 70, oy);
            ctx.stroke();
            if (((time * 20) | 0) % 2) {
              ctx.strokeStyle = 'rgba(255,240,200,.9)';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(ox + 22, oy);
              ctx.lineTo(ox + 90, oy + rnd(-8, 8));
              ctx.stroke();
            }
          }
        },
        u: (v, dt) => {
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 > 0) return;
          v.t2 = 0.1;
          const X = -900 + (1 - v.l / v.m) * 1800,
            c = Math.cos(v.a),
            s = Math.sin(v.a);
          for (let i = 0; i < 6; i++) {
            const oy = (i - 2.5) * 70;
            hitR(P.x + c * X - s * oy, P.y + s * X + c * oy, 70, S.dmg * 2.5);
            if (R() < 0.3) {
              const ix = P.x + c * X - s * oy + rnd(-50, 50),
                iy = P.y + s * X + c * oy + rnd(-50, 50);
              vScorch(ix, iy, 26, 2);
              sparks(ix, iy, 3, '#ffd0a0');
            }
            if (R() < 0.12)
              explode(P.x + c * X - s * oy + rnd(-40, 40), P.y + s * X + c * oy + rnd(-40, 40), 75, S.dmg);
          }
        }
      });
    }
  ],
  [
    'broyeur',
    'Broyeur',
    ['e_buzz', 'e_return'],
    8,
    'Une scie géante rebondit dans tout l’écran pendant 4 s.',
    () => {
      fxv({
        l: 4,
        m: 4,
        fa: false,
        px: P.x,
        py: P.y,
        qx: Math.cos(P.a) * 750,
        qy: Math.sin(P.a) * 750,
        d: v => {
          ctx.translate(v.px - v.x, v.py - v.y);
          for (let j = 3; j > 0; j--) {
            ctx.save();
            ctx.translate(-v.qx * 0.025 * j, -v.qy * 0.025 * j);
            ctx.globalAlpha = (0.15 * (4 - j)) / 3;
            ctx.rotate(time * 20);
            starP(14, 52, 38);
            ctx.fillStyle = '#fff';
            ctx.fill();
            ctx.restore();
          }
          ctx.rotate(time * 20);
          ctx.fillStyle = '#1a0b10';
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 3;
          starP(14, 52, 38);
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = RED;
          ctx.beginPath();
          ctx.arc(0, 0, 16, 0, TAU);
          ctx.stroke();
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(255,35,64,${0.4 + pulse * 0.4})`;
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.arc(0, 0, 60, 0, TAU);
          ctx.stroke();
        },
        u: (v, dt) => {
          v.px += v.qx * dt;
          v.py += v.qy * dt;
          const vw = W / 2 / Z,
            vh = H / 2 / Z;
          if ((v.px < cam.x - vw + 50 && v.qx < 0) || (v.px > cam.x + vw - 50 && v.qx > 0)) v.qx *= -1;
          if ((v.py < cam.y - vh + 50 && v.qy < 0) || (v.py > cam.y + vh - 50 && v.qy > 0)) v.qy *= -1;
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 <= 0) {
            v.t2 = 0.08;
            hitR(v.px, v.py, 52, S.dmg * 2.5);
            if (R() < 0.12) explode(v.px, v.py, 70, S.dmg);
          }
          if (R() < 0.6) sparks(v.px, v.py, 3, R() < 0.5 ? '#fff' : '#ffd0a0');
          if (R() < 0.3) vScorch(v.px, v.py, 34, 2.5, '255,35,64');
        }
      });
    }
  ],
  [
    'jugement',
    'Jugement dernier',
    ['e_judge', 'e_reaper'],
    9,
    'Cinq épées divines géantes s’abattent sur les ennemis les plus forts.',
    () => {
      const A = alive(900)
        .sort((a, b) => b.hp - a.hp)
        .slice(0, 5);
      A.forEach((e, i) => sword(e.x, e.y, 1.8, S.dmg * 16, 0.9 + i * 0.25));
    }
  ],
  [
    'phenix',
    'Phénix',
    ['e_immo', 'e_blood'],
    9,
    'Tu deviens le Phénix 3,5 s : invulnérable, tu brûles tout autour et laisses une traînée de feu, puis tu renais dans une explosion qui soigne.',
    () => {
      PHX = 3.5;
      sfx('boss');
      fxv({
        l: 3.5,
        m: 3.5,
        fa: false,
        d: (v, k) => {
          onP(v);
          const f = Math.min(1, k * 8, v.l * 3),
            fl = Math.sin(time * 9);
          ctx.globalAlpha = f;
          ctx.globalCompositeOperation = 'lighter';
          const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 150);
          g.addColorStop(0, 'rgba(255,200,90,.55)');
          g.addColorStop(1, 'rgba(255,60,20,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, 150, 0, TAU);
          ctx.fill();
          ctx.rotate(P.a);
          for (const sd of [1, -1]) {
            ctx.save();
            ctx.scale(1, sd);
            ctx.rotate(-0.25 - fl * 0.35);
            for (let j = 0; j < 5; j++) {
              ctx.fillStyle = j % 2 ? 'rgba(255,138,61,.85)' : 'rgba(255,211,107,.9)';
              pth([
                [-6, 4],
                [-40 - j * 18, 30 + j * 22],
                [-10 - j * 14, 60 + j * 26],
                [20 - j * 10, 34 + j * 16]
              ]);
              ctx.closePath();
              ctx.fill();
            }
            ctx.restore();
          }
          ctx.fillStyle = 'rgba(255,170,60,.9)';
          pth([
            [-14, 0],
            [-120, -22],
            [-90, 0],
            [-120, 22]
          ]);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#fff6d0';
          ctx.beginPath();
          ctx.ellipse(6, 0, 26, 11, 0, 0, TAU);
          ctx.fill();
          ctx.fillStyle = 'rgba(255,211,107,.9)';
          pth([
            [24, -6],
            [40, -22],
            [34, -4]
          ]);
          ctx.closePath();
          ctx.fill();
        },
        u: (v, dt) => {
          PHX = v.l;
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 <= 0) {
            v.t2 = 0.12;
            hitR(P.x, P.y, 150, S.dmg * 2.4);
            ZN.push({ x: P.x, y: P.y, r: 46, l: 2.5, m: 2.5, d: S.dmg * 1.5, k: 0, c: 'fire' });
            if (!LQ)
              for (let i = 0; i < 4; i++) {
                const a = R() * TAU,
                  s = rnd(40, 160);
                FX.push({
                  k: 'f',
                  x: P.x + rnd(-30, 30),
                  y: P.y + rnd(-30, 30),
                  vx: Math.cos(a) * s,
                  vy: Math.sin(a) * s - 60,
                  l: 0.5,
                  m: 0.5,
                  s: rnd(6, 14),
                  c: R() < 0.5 ? '#ffb020' : '#ff6a3d'
                });
              }
          }
          fx1(v, () => {
            PHX = 0;
            P.hp = Math.min(P.mhp, P.hp + 25);
            explode(P.x, P.y, 300, S.dmg * 14);
            RG.push({ x: P.x, y: P.y, r: 20, v: 1200, l: 0.6, m: 0.6, s: 3, c: '#ffb020' });
            shake = Math.max(shake, 20);
          });
        }
      });
    }
  ],
  [
    'peste',
    'Grande peste',
    ['e_plague', 'e_genesis'],
    9,
    'Six fleurs toxiques géantes éclosent, crachent des spores et libèrent des âmes.',
    () => {
      const o = R() * TAU;
      for (let i = 0; i < 6; i++) {
        const a = o + (i * TAU) / 6,
          x = P.x + Math.cos(a) * 240,
          y = P.y + Math.sin(a) * 240;
        ZN.push({ x, y, r: 95, l: 4, m: 4, d: S.dmg * 2, k: 0, c: 'poison' });
        MS.push({ x, y, vx: 0, vy: -200, l: 3, tg: null });
        vEmbers(x, y, 8, ['#8fe01f', '#c8ff3d']);
        vScorch(x, y, 80, 4, '143,224,31');
        fxv({
          x,
          y,
          l: 4,
          m: 4,
          fa: false,
          S: Array.from({ length: 10 }, () => [R() * TAU, rnd(0.3, 1)]),
          d: (v, k) => {
            const g = Math.min(1, k * 6) * Math.min(1, v.l * 2);
            ctx.globalAlpha = g;
            ctx.fillStyle = 'rgba(90,160,20,.18)';
            ctx.beginPath();
            ctx.arc(0, 0, 95, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = `rgba(200,255,61,${0.3 + pulse * 0.4})`;
            ctx.lineWidth = 3;
            ctx.setLineDash([6, 10]);
            ctx.lineDashOffset = -time * 30;
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.save();
            ctx.rotate(k * 1.5);
            for (const [f, c, o2] of [
              [1, 'rgba(80,150,15,.8)', 0],
              [0.7, 'rgba(143,224,31,.85)', Math.PI / 6],
              [0.42, 'rgba(200,255,61,.9)', 0]
            ]) {
              ctx.fillStyle = c;
              for (let j = 0; j < 6; j++) {
                ctx.save();
                ctx.rotate((j * TAU) / 6 + o2);
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.quadraticCurveTo(26 * f, -20 * f, 58 * f, 0);
                ctx.quadraticCurveTo(26 * f, 20 * f, 0, 0);
                ctx.fill();
                ctx.restore();
              }
            }
            ctx.restore();
            ctx.fillStyle = '#2a0006';
            ctx.beginPath();
            ctx.arc(0, 0, 9, 0, TAU);
            ctx.fill();
            ctx.fillStyle = '#c8ff3d';
            for (const [a, s] of v.S) {
              const r = ((k * 4 * s) % 1) * 110;
              ctx.beginPath();
              ctx.arc(Math.cos(a) * r, Math.sin(a) * r - r * 0.3, 2.5, 0, TAU);
              ctx.fill();
            }
          }
        });
      }
    }
  ],
  [
    'maelstrom',
    'Raz-de-marée',
    ['e_vortex', 'e_whirl'],
    9,
    'Une vague géante déferle devant toi, emporte les ennemis, noie les balles et les écrase au bout de sa course.',
    () => {
      sfx('boom');
      fxv({
        l: 1.4,
        m: 1.4,
        a: P.a,
        fa: false,
        H: new Set(),
        F: Array.from({ length: 40 }, (_, i) => [((i / 39) * 2 - 1) * 720, R()]),
        d: (v, k) => {
          ctx.rotate(v.a);
          const X = 60 + k * 1200,
            cr = y => X + Math.sin(y * 0.02 + time * 6) * 14 - Math.abs(y) * 0.06;
          ctx.globalAlpha = Math.min(1, v.l * 3);
          const g = ctx.createLinearGradient(X - 260, 0, X + 10, 0);
          g.addColorStop(0, 'rgba(20,70,120,0)');
          g.addColorStop(0.7, 'rgba(40,120,190,.45)');
          g.addColorStop(1, 'rgba(160,220,255,.85)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(X - 300, -760);
          for (let y = -760; y <= 760; y += 40) ctx.lineTo(cr(y), y);
          ctx.lineTo(X - 300, 760);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,.45)';
          ctx.lineWidth = 3;
          for (let j = 1; j < 4; j++) {
            ctx.beginPath();
            for (let y = -720; y <= 720; y += 40)
              ctx.lineTo(cr(y) - j * 55 + Math.sin(y * 0.03 + time * 5 + j) * 10, y);
            ctx.stroke();
          }
          ctx.fillStyle = 'rgba(255,255,255,.9)';
          for (const [y, r] of v.F) {
            ctx.beginPath();
            ctx.arc(cr(y) + Math.sin(time * 12 + r * 9) * 6, y, 5 + r * 9, 0, TAU);
            ctx.fill();
          }
        },
        u: (v, dt) => {
          const X = 60 + (1 - v.l / v.m) * 1200,
            c = Math.cos(v.a),
            s = Math.sin(v.a);
          for (const e of E) {
            if (e.dead) continue;
            const dx = e.x - v.x,
              dy = e.y - v.y,
              al = dx * c + dy * s,
              pe = -dx * s + dy * c,
              fx = X - Math.abs(pe) * 0.06;
            if (Math.abs(pe) < 760 && al < fx + 20 && al > fx - 120) {
              if (!v.H.has(e)) {
                v.H.add(e);
                hitE(e, S.dmg * 5, true);
              }
              if (e.type !== 'boss') {
                e.x = cl(v.x + c * (fx + 10) - s * pe, 20, WW - 20);
                e.y = cl(v.y + s * (fx + 10) + c * pe, 20, WH - 20);
                e.vx = c * 300;
                e.vy = s * 300;
              }
            }
          }
          for (const b of EB) {
            const dx = b.x - v.x,
              dy = b.y - v.y,
              al = dx * c + dy * s;
            if (Math.abs(-dx * s + dy * c) < 760 && al < X + 20 && al > X - 140) b.l = 0;
          }
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 <= 0 && !LQ) {
            v.t2 = 0.05;
            for (let i = 0; i < 3; i++) {
              const pe = rnd(-700, 700),
                fx = X - Math.abs(pe) * 0.06;
              FX.push({
                k: 'f',
                x: v.x + c * fx - s * pe,
                y: v.y + s * fx + c * pe,
                vx: c * rnd(100, 300) + rnd(-60, 60),
                vy: s * rnd(100, 300) + rnd(-60, 60),
                l: 0.4,
                m: 0.4,
                s: rnd(3, 7),
                c: '#cfeaff'
              });
            }
          }
          fx1(v, v => {
            for (const e of v.H)
              if (!e.dead) {
                hitE(e, S.dmg * 9, true);
                sparks(e.x, e.y, 5, '#9fd3ff');
              }
            shake = Math.max(shake, 14);
          });
        }
      });
    }
  ],
  [
    'bigbang',
    'Big Bang',
    ['e_supernova', 'e_hyper'],
    10,
    'Tout s’effondre vers toi… puis une explosion blanche colossale.',
    () => {
      fxv({
        l: 1.4,
        m: 1.4,
        fa: false,
        d: (v, k) => {
          onP(v);
          if (k < 0.5) {
            ctx.strokeStyle = 'rgba(246,241,238,.8)';
            ctx.lineWidth = 3;
            for (let i = 0; i < 3; i++) {
              ctx.beginPath();
              ctx.arc(0, 0, (420 - k * 2 * 400) * (1 - i * 0.2), 0, TAU);
              ctx.stroke();
            }
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = 'rgba(255,255,255,.6)';
            ctx.lineWidth = 2;
            for (let i = 0; i < 28; i++) {
              const a = i * 0.7 + k * 4,
                r1 = 520 * (1 - k * 2) + 90,
                r2 = r1 + 70;
              ctx.beginPath();
              ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
              ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
              ctx.stroke();
            }
            const g0 = ctx.createRadialGradient(0, 0, 0, 0, 0, 40 + k * 80);
            g0.addColorStop(0, 'rgba(255,255,255,.95)');
            g0.addColorStop(1, 'rgba(255,35,64,0)');
            ctx.fillStyle = g0;
            ctx.beginPath();
            ctx.arc(0, 0, 40 + k * 80, 0, TAU);
            ctx.fill();
            return;
          }
          const q = (k - 0.5) * 2;
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = `rgba(255,255,255,${1 - q})`;
          ctx.beginPath();
          ctx.arc(0, 0, 420 * Math.min(1, q * 3), 0, TAU);
          ctx.fill();
          ctx.strokeStyle = `rgba(255,35,64,${1 - q})`;
          ctx.lineWidth = 12;
          ctx.beginPath();
          ctx.arc(0, 0, 420 * q + 60, 0, TAU);
          ctx.stroke();
        },
        u: (v, dt) => {
          const k = 1 - v.l / v.m;
          if (k < 0.5) {
            for (const e of alive(450))
              if (e.type !== 'boss') {
                const dx = P.x - e.x,
                  dy = P.y - e.y,
                  d = hyp(dx, dy) || 1;
                e.vx += (dx / d) * 900 * dt;
                e.vy += (dy / d) * 900 * dt;
              }
          } else if (!v.done) {
            v.done = 1;
            hitR(P.x, P.y, 420, S.dmg * 15);
            flash = Math.max(flash, 0.7);
            shake = Math.max(shake, 30);
            sfx('boom');
            vShock(P.x, P.y, 900, '#ffffff');
            vScorch(P.x, P.y, 380, 6, '255,35,64');
            vEmbers(P.x, P.y, 40, ['#ffffff', '#ff2340']);
          }
        }
      });
    }
  ],
  [
    'colosse',
    'Colosse',
    ['e_jugg', 'e_berserk'],
    8,
    'Trois frappes titanesques successives fendent la terre autour de toi.',
    () => {
      for (let i = 0; i < 3; i++) {
        const L = 0.35 + i * 0.45,
          r = 200 + i * 70;
        fxv({
          l: L,
          m: L,
          fa: false,
          r,
          d: (v, k) => {
            onP(v);
            const q = 1 - k;
            ctx.strokeStyle = `rgba(255,35,64,${0.4 + k * 0.6})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 0, v.r * (0.25 + q * 0.75), 0, TAU);
            ctx.stroke();
            ctx.setLineDash([10, 8]);
            ctx.beginPath();
            ctx.arc(0, 0, v.r, 0, TAU);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = `rgba(255,35,64,${0.12 * k})`;
            ctx.beginPath();
            ctx.arc(0, 0, v.r, 0, TAU);
            ctx.fill();
            ctx.beginPath();
            for (let j = 0; j < 4; j++) {
              const a = (j * Math.PI) / 2 + k * 2;
              ctx.moveTo(Math.cos(a) * v.r * 0.9, Math.sin(a) * v.r * 0.9);
              ctx.lineTo(Math.cos(a) * v.r * 1.15, Math.sin(a) * v.r * 1.15);
            }
            ctx.stroke();
          },
          u: v =>
            fx1(v, v => {
              slam(P.x, P.y, v.r, S.dmg * 6);
              flash = Math.max(flash, 0.3);
            })
        });
      }
    }
  ],
  [
    'fantome',
    'Légion fantôme',
    ['e_spectre', 'e_holo'],
    8,
    'Quatre spectres t’escortent 5 s et copient chacun de tes tirs, puis plongent sur les ennemis et explosent.',
    () => {
      GHO = 5;
      fxv({
        l: 5,
        m: 5,
        fa: false,
        d: (v, k) => {
          onP(v);
          const f = Math.min(1, k * 10);
          for (let g = 0; g < 4; g++) {
            const ga = time * 1.5 + (g * TAU) / 4;
            ctx.save();
            ctx.globalAlpha = f * 0.35;
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = '#c9d3ea';
            ctx.lineWidth = 6;
            ctx.beginPath();
            for (let j = 0; j < 8; j++) {
              const b = ga - j * 0.08;
              ctx.lineTo(Math.cos(b) * 80, Math.sin(b) * 80);
            }
            ctx.stroke();
            ctx.restore();
            ctx.save();
            ctx.translate(Math.cos(ga) * 80, Math.sin(ga) * 80 + Math.sin(time * 4 + g) * 5);
            ctx.rotate(P.a);
            ctx.globalAlpha = f * (0.6 + 0.3 * Math.sin(time * 7 + g));
            ctx.scale(1.1, 1.1);
            ghostShip('#c9d3ea');
            ctx.restore();
          }
        },
        u: v => {
          GHO = v.l;
          fx1(v, () => {
            GHO = 0;
            const T = pickE(4, 700);
            for (let g = 0; g < 4; g++) {
              const ga = time * 1.5 + (g * TAU) / 4,
                sx = P.x + Math.cos(ga) * 80,
                sy = P.y + Math.sin(ga) * 80,
                e = T[g];
              fxv({
                x: sx,
                y: sy,
                l: 0.4,
                m: 0.4,
                fa: false,
                tx: e ? e.x : sx + Math.cos(ga) * 300,
                ty: e ? e.y : sy + Math.sin(ga) * 300,
                d: (q, k) => {
                  const x = (q.tx - q.x) * k,
                    y = (q.ty - q.y) * k;
                  ctx.globalCompositeOperation = 'lighter';
                  ctx.strokeStyle = 'rgba(201,211,234,.6)';
                  ctx.lineWidth = 10;
                  ctx.beginPath();
                  ctx.moveTo(0, 0);
                  ctx.lineTo(x, y);
                  ctx.stroke();
                  ctx.translate(x, y);
                  ctx.rotate(Math.atan2(q.ty - q.y, q.tx - q.x));
                  ghostShip('#fff');
                },
                u: q => fx1(q, q => explode(q.tx, q.ty, 110, S.dmg * 6))
              });
            }
          });
        }
      });
    }
  ],
  [
    'lune',
    'Lune de sang',
    ['e_vlord', 'e_reson'],
    9,
    'Une lune de sang se lève, fait pleuvoir le sang et draine la vie de huit ennemis.',
    () => {
      fxv({
        l: 2.6,
        m: 2.6,
        T: [],
        fa: false,
        d: (v, k) => {
          onP(v);
          const rise = Math.min(1, k * 5),
            fade = Math.min(1, v.l * 2);
          ctx.globalAlpha = fade;
          ctx.fillStyle = `rgba(60,0,8,${0.25 * rise})`;
          ctx.beginPath();
          ctx.arc(0, 0, 520, 0, TAU);
          ctx.fill();
          ctx.translate(0, -140 - 30 * rise);
          const g = ctx.createRadialGradient(-12, -12, 6, 0, 0, 58);
          g.addColorStop(0, '#c8102e');
          g.addColorStop(0.6, '#5a000c');
          g.addColorStop(1, '#14000a');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, 56 * rise, 0, TAU);
          ctx.fill();
          ctx.fillStyle = 'rgba(0,0,0,.3)';
          for (const [x, y, r] of [
            [-16, -10, 11],
            [18, 8, 9],
            [-4, 22, 6],
            [20, -18, 5]
          ]) {
            ctx.beginPath();
            ctx.arc(x * rise, y * rise, r * rise, 0, TAU);
            ctx.fill();
          }
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(255,35,64,${0.5 + pulse * 0.4})`;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(0, 0, 62 * rise + pulse * 8, 0, TAU);
          ctx.stroke();
          ctx.save();
          ctx.translate(0, 140 + 30 * rise);
          ctx.globalCompositeOperation = 'source-over';
          ctx.strokeStyle = 'rgba(200,0,30,.55)';
          ctx.lineWidth = 2;
          for (let i = 0; i < 40; i++) {
            const x = ((i * 97) % 1000) - 500,
              y = ((time * 600 + i * 131) % 900) - 450;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x - 4, y + 18);
            ctx.stroke();
          }
          ctx.restore();
          ctx.globalCompositeOperation = 'lighter';
          ctx.translate(-P.x, -P.y + 170 + 30 * rise);
          for (const e of v.T) {
            if (e.dead) continue;
            ctx.strokeStyle = 'rgba(220,0,30,.75)';
            ctx.lineWidth = 3;
            ctx.setLineDash([12, 8]);
            ctx.lineDashOffset = -time * 80;
            ctx.beginPath();
            ctx.moveTo(P.x, P.y - 170);
            ctx.quadraticCurveTo((P.x + e.x) / 2, Math.min(P.y, e.y) - 220, e.x, e.y);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = 'rgba(255,35,64,.9)';
            ctx.beginPath();
            ctx.arc(e.x, e.y, e.r + 4 + pulse * 3, 0, TAU);
            ctx.fill();
          }
        },
        u: (v, dt) => {
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 > 0) return;
          v.t2 = 0.25;
          v.T = pickE(8, 620);
          for (const e of v.T) {
            hitE(e, S.dmg * 2.5, true);
            if (R() < 0.12) explode(e.x, e.y, 55, S.dmg);
            P.hp = Math.min(P.mhp, P.hp + 0.8);
            FX.push({ x: e.x, y: e.y, vx: (P.x - e.x) * 1.8, vy: (P.y - e.y) * 1.8, l: 0.5, m: 0.5, s: 3, c: RED });
          }
        }
      });
    }
  ],
  [
    'arsenal',
    'Arsenal infini',
    ['e_arsenal', 'e_mini'],
    7,
    'Un barillet géant de six canons tourne autour de toi et crache une spirale de 90 balles.',
    () => {
      fxv({
        l: 1.4,
        m: 1.4,
        an: P.a,
        t2: 0,
        fa: false,
        d: (v, k) => {
          onP(v);
          const g = Math.min(1, k * 6, v.l * 4);
          ctx.rotate(v.an);
          ctx.strokeStyle = 'rgba(255,220,160,.9)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, 58 * g, 0, TAU);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, 0, 34 * g, 0, TAU);
          ctx.stroke();
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(255,150,50,${0.3 + 0.3 * Math.sin(time * 30)})`;
          ctx.lineWidth = 10;
          ctx.beginPath();
          ctx.arc(0, 0, 64 * g, 0, TAU);
          ctx.stroke();
          ctx.globalCompositeOperation = 'source-over';
          for (let i = 0; i < 6; i++) {
            ctx.save();
            ctx.rotate((i * TAU) / 6);
            ctx.fillStyle = '#1a0b10';
            ctx.strokeStyle = '#ffdca0';
            ctx.lineWidth = 2;
            ctx.fillRect(40 * g, -7, 44 * g, 14);
            ctx.strokeRect(40 * g, -7, 44 * g, 14);
            if (((time * 30 + i) | 0) % 2) {
              ctx.globalCompositeOperation = 'lighter';
              ctx.fillStyle = 'rgba(255,230,170,.95)';
              pth([
                [84 * g, -9],
                [120 * g, 0],
                [84 * g, 9]
              ]);
              ctx.fill();
              ctx.globalCompositeOperation = 'source-over';
            }
            ctx.restore();
          }
        },
        u: (v, dt) => {
          v.t2 -= dt;
          while (v.t2 <= 0) {
            v.t2 += 0.028;
            v.an += 0.37;
            for (let i = 0; i < 2; i++) {
              const a = v.an + i * Math.PI;
              B.push({
                x: P.x + Math.cos(a) * 90,
                y: P.y + Math.sin(a) * 90,
                vx: Math.cos(a) * S.spd,
                vy: Math.sin(a) * S.spd,
                l: 0.9,
                p: 1,
                rc: 0,
                h: [],
                dm: 1.4,
                r: 5
              });
            }
            if (R() < 0.35)
              FX.push({
                k: 'd',
                x: P.x,
                y: P.y,
                vx: rnd(-160, 160),
                vy: rnd(-160, 160),
                l: 0.6,
                m: 0.6,
                s: 3,
                c: '#ffd36b',
                dr: 2.6,
                r: R() * TAU,
                w: rnd(-14, 14)
              });
          }
        }
      });
    }
  ],
  [
    'gungnir',
    'Gungnir',
    ['e_javelin', 'e_judge'],
    8,
    'Gungnir se plante dans l’ennemi le plus fort : le pilier divin attire et foudroie les ennemis, puis la lance revient vers toi en transperçant tout.',
    () => {
      const T = alive(900).sort((a, b) => b.hp - a.hp)[0],
        a = T ? Math.atan2(T.y - P.y, T.x - P.x) : P.a,
        D = T ? Math.min(700, hyp(T.x - P.x, T.y - P.y)) : 520;
      sfx('shoot');
      fxv({
        l: 3.5,
        m: 3.5,
        fa: false,
        a,
        tx: P.x + Math.cos(a) * D,
        ty: P.y + Math.sin(a) * D,
        sx: P.x,
        sy: P.y,
        Z: [],
        H: new Set(),
        d: (v, k) => {
          const t = v.m - v.l;
          ctx.translate(-v.x, -v.y);
          ctx.globalCompositeOperation = 'lighter';
          let x,
            y,
            an = v.a;
          if (t < 0.3) {
            const q = t / 0.3;
            x = v.sx + (v.tx - v.sx) * q;
            y = v.sy + (v.ty - v.sy) * q;
            ctx.strokeStyle = 'rgba(255,211,107,.5)';
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.moveTo(v.sx, v.sy);
            ctx.lineTo(x, y);
            ctx.stroke();
          } else if (t < 3.1) {
            x = v.tx;
            y = v.ty;
            an = -Math.PI / 2;
            const p = Math.min(1, (t - 0.3) * 4),
              fd = Math.min(1, (3.1 - t) * 3),
              w = (26 + pulse * 10) * p,
              g = ctx.createLinearGradient(x, y - 700, x, y);
            g.addColorStop(0, 'rgba(255,211,107,0)');
            g.addColorStop(1, `rgba(255,230,160,${0.55 * fd})`);
            ctx.fillStyle = g;
            ctx.fillRect(x - w, y - 700, w * 2, 700);
            ctx.strokeStyle = `rgba(255,211,107,${0.8 * fd})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(x, y, 140 * p, 0, TAU);
            ctx.stroke();
            ctx.setLineDash([6, 10]);
            ctx.lineDashOffset = -time * 60;
            ctx.beginPath();
            ctx.arc(x, y, 520 * p, 0, TAU);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = '#fff6d0';
            for (let i = 0; i < 8; i++) {
              const b = time * 0.8 + (i * TAU) / 8;
              ctx.save();
              ctx.translate(x + Math.cos(b) * 140 * p, y + Math.sin(b) * 140 * p);
              ctx.rotate(b);
              ctx.fillRect(-6, -2, 12, 4);
              ctx.restore();
            }
            ctx.strokeStyle = '#fff6d0';
            ctx.lineWidth = 3;
            for (const z of v.Z) {
              ctx.globalAlpha = z[2] / 0.2;
              ctx.beginPath();
              ctx.moveTo(x, y - 60);
              for (let i = 1; i <= 6; i++) {
                const q = i / 6,
                  j = i < 6 ? 18 : 0;
                ctx.lineTo(x + (z[0] - x) * q + rnd(-j, j), y - 60 + (z[1] - y + 60) * q + rnd(-j, j));
              }
              ctx.stroke();
            }
            ctx.globalAlpha = 1;
          } else {
            const q = Math.min(1, (t - 3.1) / 0.4);
            x = v.tx + (P.x - v.tx) * q;
            y = v.ty + (P.y - v.ty) * q;
            an = Math.atan2(P.y - v.ty, P.x - v.tx);
            ctx.strokeStyle = 'rgba(255,211,107,.6)';
            ctx.lineWidth = 14;
            ctx.beginPath();
            ctx.moveTo(v.tx, v.ty);
            ctx.lineTo(x, y);
            ctx.stroke();
          }
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(an);
          ctx.globalCompositeOperation = 'source-over';
          ctx.shadowBlur = LQ ? 0 : 18;
          ctx.shadowColor = '#ffd36b';
          ctx.fillStyle = '#ffe7a8';
          pth([
            [40, 0],
            [0, -10],
            [-14, -4],
            [-150, -3],
            [-150, 3],
            [-14, 4],
            [0, 10]
          ]);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#fff';
          pth([
            [40, 0],
            [6, -5],
            [6, 5]
          ]);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#b8862a';
          ctx.fillRect(-20, -7, 6, 14);
          ctx.restore();
        },
        u: (v, dt) => {
          const t = v.m - v.l;
          for (const z of v.Z) z[2] -= dt;
          v.Z = v.Z.filter(z => z[2] > 0);
          if (t >= 0.3 && !v.hit) {
            v.hit = 1;
            explode(v.tx, v.ty, 170, S.dmg * 12);
            shake = Math.max(shake, 16);
            RG.push({ x: v.tx, y: v.ty, r: 20, v: 900, l: 0.5, m: 0.5, s: 2, c: '#ffd36b' });
          }
          if (t >= 0.3 && t < 3.1) {
            for (const e of E)
              if (!e.dead && e.type !== 'boss') {
                const dx = v.tx - e.x,
                  dy = v.ty - e.y,
                  d = hyp(dx, dy);
                if (d < 520 && d > 40) {
                  e.vx += (dx / d) * 700 * dt;
                  e.vy += (dy / d) * 700 * dt;
                }
              }
            v.t2 = (v.t2 || 0) - dt;
            if (v.t2 <= 0) {
              v.t2 = 0.25;
              hitR(v.tx, v.ty, 150, S.dmg * 2.5);
              const N = E.filter(e => !e.dead && !e.gh && hyp(e.x - v.tx, e.y - v.ty) < 380);
              for (let i = 0; i < 3 && N.length; i++) {
                const e = N.splice((R() * N.length) | 0, 1)[0];
                hitE(e, S.dmg * 3, true);
                v.Z.push([e.x, e.y, 0.2]);
              }
            }
          }
          if (t >= 3.1) {
            const q = Math.min(1, (t - 3.1) / 0.4),
              x = v.tx + (P.x - v.tx) * q,
              y = v.ty + (P.y - v.ty) * q;
            for (const e of E)
              if (!e.dead && !v.H.has(e) && sgd(e.x, e.y, v.tx, v.ty, x, y) < (30 + e.r) ** 2) {
                v.H.add(e);
                hitE(e, S.dmg * 10, true);
              }
          }
        }
      });
    }
  ],
  [
    'midas',
    'Roi Midas',
    ['e_midas', 'e_crown'],
    9,
    'Une onde d’or frappe tout l’écran : les ennemis sous 35 % PV deviennent des statues d’or qui éclatent en pièces ricochantes. Score bonus.',
    () => {
      const St = [];
      for (const e of alive(950)) {
        if (e.type !== 'boss' && e.hp < e.mhp * 0.35) {
          St.push(e);
          e.frz = Math.max(e.frz || 0, 1.3);
        } else hitE(e, S.dmg * 6, true);
      }
      sfx('boom');
      fxv({
        l: 1.3,
        m: 1.3,
        fa: false,
        St,
        d: (v, k) => {
          ctx.translate(-v.x, -v.y);
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(255,211,107,${0.7 * (1 - k)})`;
          ctx.lineWidth = 24 * (1 - k) + 2;
          ctx.beginPath();
          ctx.arc(v.x, v.y, Math.min(1, k * 3) * 1000, 0, TAU);
          ctx.stroke();
          ctx.globalCompositeOperation = 'source-over';
          for (const e of v.St)
            if (!e.dead) {
              const sh = (k * 2.5 + e.x * 0.002) % 1,
                g = ctx.createLinearGradient(e.x - e.r, e.y - e.r, e.x + e.r, e.y + e.r);
              g.addColorStop(0, '#7a5a14');
              g.addColorStop(Math.max(0, sh - 0.12), '#ffd36b');
              g.addColorStop(sh, '#fffbe8');
              g.addColorStop(Math.min(1, sh + 0.12), '#ffd36b');
              g.addColorStop(1, '#7a5a14');
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(e.x, e.y, e.r + 6, 0, TAU);
              ctx.fill();
              ctx.strokeStyle = '#fff6d0';
              ctx.lineWidth = 2;
              ctx.stroke();
              if (k > 0.6) {
                ctx.strokeStyle = '#5a3a00';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(e.x - e.r * 0.6, e.y - e.r * 0.4);
                ctx.lineTo(e.x, e.y);
                ctx.lineTo(e.x + e.r * 0.5, e.y + e.r * 0.6);
                ctx.stroke();
              }
            }
        },
        u: v =>
          fx1(v, v => {
            const C = [];
            let n = 0;
            for (const e of v.St) {
              if (e.dead) continue;
              const x = e.x,
                y = e.y;
              hitE(e, 1e12, true);
              score += 50;
              if (++n > 40) continue;
              boomX(x, y, 70, 'gold');
              const N = E.filter(o => !o.dead && !o.gh && hyp(o.x - x, o.y - y) < 420)
                .sort((a, b) => hyp(a.x - x, a.y - y) - hyp(b.x - x, b.y - y))
                .slice(0, 4);
              for (let i = 0; i < 6; i++) C.push({ x, y, e: N[i % Math.max(1, N.length)] || null, a: R() * TAU, t: 0 });
            }
            if (C.length)
              fxv({
                l: 0.7,
                m: 0.7,
                fa: false,
                C,
                d: q => {
                  ctx.translate(-q.x, -q.y);
                  ctx.fillStyle = '#ffd36b';
                  ctx.strokeStyle = '#fff6d0';
                  ctx.lineWidth = 1.5;
                  for (const c of q.C) {
                    if (c.done || c.cx === undefined) continue;
                    ctx.beginPath();
                    ctx.ellipse(c.cx, c.cy, 6 * Math.abs(Math.cos(time * 14 + c.a)) + 0.5, 6, 0, 0, TAU);
                    ctx.fill();
                    ctx.stroke();
                  }
                },
                u: (q, dt) => {
                  for (const c of q.C) {
                    if (c.done) continue;
                    c.t += dt;
                    const s = Math.min(1, c.t / 0.5),
                      al = c.e && !c.e.dead,
                      tx = al ? c.e.x : c.x + Math.cos(c.a) * 200,
                      ty = al ? c.e.y : c.y + Math.sin(c.a) * 200,
                      h = Math.sin(s * Math.PI) * 90;
                    c.cx = c.x + (tx - c.x) * s;
                    c.cy = c.y + (ty - c.y) * s - h;
                    if (s >= 1) {
                      c.done = 1;
                      if (al) hitE(c.e, S.dmg * 4, true);
                      sparks(tx, ty, 4, '#ffd36b');
                    }
                  }
                }
              });
            flash = Math.max(flash, 0.25);
          })
      });
    }
  ],
  [
    'echo',
    'Écho infini',
    ['e_reson', 'e_chain'],
    8,
    'Enregistre tous les dégâts que tu infliges pendant 3 s, puis les rejoue d’un coup sur chaque ennemi touché.',
    () => {
      ECH = new Map();
      sfx('boss');
      fxv({
        l: 3.5,
        m: 3.5,
        fa: false,
        d: (v, k) => {
          const t = v.m - v.l;
          onP(v);
          ctx.globalCompositeOperation = 'lighter';
          if (t < 3) {
            const n = ECH ? ECH.size : 0;
            ctx.strokeStyle = 'rgba(124,199,242,.8)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            for (let i = 0; i <= 72; i++) {
              const a = (i / 72) * TAU,
                r = 90 + Math.sin(a * 8 + time * 12) * (6 + Math.min(30, n)) * Math.sin(time * 3 + i);
              ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }
            ctx.closePath();
            ctx.stroke();
            ctx.strokeStyle = 'rgba(255,255,255,.6)';
            ctx.beginPath();
            ctx.arc(0, 0, 112, -Math.PI / 2, -Math.PI / 2 + (t / 3) * TAU);
            ctx.stroke();
            ctx.fillStyle = ((time * 3) | 0) % 2 ? RED : 'rgba(255,35,64,.3)';
            ctx.beginPath();
            ctx.arc(0, -132, 6, 0, TAU);
            ctx.fill();
            ctx.translate(-P.x, -P.y);
            if (ECH) {
              let c = 0;
              ctx.strokeStyle = 'rgba(124,199,242,.7)';
              ctx.lineWidth = 1.5;
              for (const e of ECH.keys()) {
                if (e.dead) continue;
                if (++c > 40) break;
                ctx.beginPath();
                ctx.arc(e.x, e.y, e.r + 6 + Math.sin(time * 10 + e.id) * 3, 0, TAU);
                ctx.stroke();
              }
            }
          } else {
            const q = (t - 3) / 0.5;
            ctx.strokeStyle = `rgba(124,199,242,${Math.max(0, 1 - q)})`;
            for (let j = 0; j < 3; j++) {
              ctx.lineWidth = 6 - j * 2;
              ctx.beginPath();
              ctx.arc(0, 0, q * 900 * (1 - j * 0.15), 0, TAU);
              ctx.stroke();
            }
          }
        },
        u: v => {
          if (v.m - v.l >= 3 && !v.done) {
            v.done = 1;
            const M = ECH;
            ECH = null;
            if (!M) return;
            let c = 0;
            for (const [e, d] of M) {
              if (e.dead) continue;
              hitE(e, d * 0.6, true);
              if (++c <= 40) {
                RG.push({ x: e.x, y: e.y, r: e.r, v: 260, l: 0.35, m: 0.35, s: 1.4, c: '#7cc7f2' });
                sparks(e.x, e.y, 3, '#fff');
              }
            }
            flash = Math.max(flash, 0.25);
            shake = Math.max(shake, 12);
            sfx('boom');
          }
        }
      });
    }
  ],
  [
    'etoile',
    'Étoile noire',
    ['e_sing', 'e_sun'],
    10,
    'Un soleil noir t’escorte 5 s, capture les balles ennemies dans son orbite puis les renvoie, décuplées, sur les ennemis.',
    () => {
      fxv({
        l: 5,
        m: 5,
        fa: false,
        O: [],
        d: (v, k) => {
          const t = v.m - v.l;
          onP(v);
          ctx.translate(0, -140);
          ctx.globalAlpha = Math.min(1, k * 10, v.l * 3);
          ctx.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 3; i++) {
            ctx.strokeStyle = `rgba(255,35,64,${0.25 + 0.15 * i})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(0, 0, 120 + i * 40, (120 + i * 40) * 0.4, 0, 0, TAU);
            ctx.stroke();
          }
          const g = ctx.createRadialGradient(0, 0, 30, 0, 0, 110);
          g.addColorStop(0, 'rgba(255,35,64,.6)');
          g.addColorStop(1, 'rgba(255,35,64,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, 110, 0, TAU);
          ctx.fill();
          ctx.globalCompositeOperation = 'source-over';
          ctx.fillStyle = '#000';
          ctx.beginPath();
          ctx.arc(0, 0, 42 + pulse * 4, 0, TAU);
          ctx.fill();
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, 44 + pulse * 4, 0, TAU);
          ctx.stroke();
          for (const o of v.O) {
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(Math.cos(o.a) * o.r, Math.sin(o.a) * o.r * 0.4, 6, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = RED;
            ctx.lineWidth = 2;
            ctx.stroke();
          }
        },
        u: (v, dt) => {
          const sx = P.x,
            sy = P.y - 140;
          for (const o of v.O) o.a += dt * (3 + 200 / o.r);
          for (const b of EB)
            if (b.l > 0 && v.O.length < 80 && hyp(b.x - sx, b.y - sy) < 380) {
              b.l = 0;
              v.O.push({ a: Math.atan2(b.y - sy, b.x - sx), r: rnd(80, 200) });
            }
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 <= 0) {
            v.t2 = 0.25;
            hitR(sx, sy, 110, S.dmg * 2);
          }
          fx1(v, v => {
            const n = v.O.length + 24,
              T = alive(900),
              Sh = [];
            for (let i = 0; i < n; i++) {
              const o = v.O[i],
                a = o ? o.a : (i * TAU) / 24,
                r = o ? o.r : 120;
              Sh.push({
                x: sx + Math.cos(a) * r,
                y: sy + Math.sin(a) * r * 0.4,
                e: T.length ? T[i % T.length] : null,
                vx: Math.cos(a) * 400,
                vy: Math.sin(a) * 400,
                l: 1.5
              });
            }
            fxv({
              l: 1.5,
              m: 1.5,
              fa: false,
              Sh,
              d: q => {
                ctx.translate(-q.x, -q.y);
                for (const s of q.Sh) {
                  if (s.l <= 0) continue;
                  ctx.strokeStyle = 'rgba(255,35,64,.7)';
                  ctx.lineWidth = 4;
                  ctx.beginPath();
                  ctx.moveTo(s.x, s.y);
                  ctx.lineTo(s.x - s.vx * 0.04, s.y - s.vy * 0.04);
                  ctx.stroke();
                  ctx.fillStyle = '#000';
                  ctx.beginPath();
                  ctx.arc(s.x, s.y, 7, 0, TAU);
                  ctx.fill();
                  ctx.strokeStyle = '#fff';
                  ctx.lineWidth = 1.5;
                  ctx.stroke();
                }
              },
              u: (q, dt) => {
                for (const s of q.Sh) {
                  if (s.l <= 0) continue;
                  s.l -= dt;
                  if (s.e && !s.e.dead) {
                    const dx = s.e.x - s.x,
                      dy = s.e.y - s.y,
                      d = hyp(dx, dy) || 1;
                    s.vx += (dx / d) * 2600 * dt;
                    s.vy += (dy / d) * 2600 * dt;
                    const sp = hyp(s.vx, s.vy);
                    if (sp > 900) {
                      s.vx *= 900 / sp;
                      s.vy *= 900 / sp;
                    }
                    if (d < s.e.r + 8) {
                      hitE(s.e, S.dmg * 4, true);
                      sparks(s.x, s.y, 4, RED);
                      s.l = 0;
                    }
                  }
                  s.x += s.vx * dt;
                  s.y += s.vy * dt;
                }
              }
            });
            shake = Math.max(shake, 10);
          });
        }
      });
    }
  ],
  [
    'ouragan',
    'Ouragan',
    ['e_storm', 'e_vortex'],
    9,
    'Une tornade électrique traque les ennemis pendant 4 s.',
    () => {
      fxv({
        l: 4,
        m: 4,
        fa: false,
        px: P.x,
        py: P.y,
        d: v => {
          ctx.translate(v.px - v.x, v.py - v.y);
          const t = time * 8;
          ctx.fillStyle = 'rgba(0,0,0,.35)';
          ctx.beginPath();
          ctx.ellipse(0, 10, 120, 40, 0, 0, TAU);
          ctx.fill();
          for (let i = 0; i < 14; i++) {
            const a = time * (3 + (i % 3)) + i,
              r = 40 + ((i * 13) % 110),
              h = -((i * 29) % 180);
            ctx.fillStyle = i % 2 ? '#c8d0dc' : '#6ea9ff';
            ctx.save();
            ctx.translate(Math.cos(a) * r, h + Math.sin(a) * r * 0.3);
            ctx.rotate(a * 2);
            ctx.fillRect(-3, -2, 6, 4);
            ctx.restore();
          }
          for (let i = 0; i < 9; i++) {
            ctx.strokeStyle = `rgba(${i % 2 ? '246,241,238' : '124,199,242'},.7)`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(Math.sin(t + i) * 8, -i * 22, 30 + i * 12, 8 + i * 2, 0, 0, TAU);
            ctx.stroke();
          }
          ctx.strokeStyle = 'rgba(159,211,255,.9)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          zig(0, -190, rnd(-60, 60), 20, 6, 14);
          ctx.stroke();
        },
        u: (v, dt) => {
          const e = nearest(v.px, v.py, 900);
          if (e) {
            const dx = e.x - v.px,
              dy = e.y - v.py,
              d = hyp(dx, dy) || 1;
            v.px += (dx / d) * 300 * dt;
            v.py += (dy / d) * 300 * dt;
          }
          for (const o of E)
            if (!o.dead && o.type !== 'boss' && hyp(o.x - v.px, o.y - v.py) < 220) {
              o.vx += (v.px - o.x) * 3 * dt;
              o.vy += (v.py - o.y) * 3 * dt;
            }
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 <= 0) {
            v.t2 = 0.15;
            hitR(v.px, v.py, 150, S.dmg * 2.5);
            if (R() < 0.25) vScorch(v.px, v.py, 60, 2.5, '110,169,255');
            if (R() < 0.25) explode(v.px + rnd(-70, 70), v.py + rnd(-70, 70), 70, S.dmg);
          }
        }
      });
    }
  ],
  [
    'bastion',
    'Bastion',
    ['e_fortress', 'e_jugg'],
    10,
    'Un dôme de force te protège 3 s : il détruit les balles et repousse les ennemis.',
    () => {
      fxv({
        l: 3,
        m: 3,
        fa: false,
        d: (v, k) => {
          onP(v);
          ctx.strokeStyle = `rgba(124,199,242,${0.6 + pulse * 0.4})`;
          ctx.fillStyle = 'rgba(124,199,242,.08)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          for (let i = 0; i <= 6; i++) {
            const a = (i * TAU) / 6 + time * 0.5;
            ctx.lineTo(Math.cos(a) * 170, Math.sin(a) * 170);
          }
          ctx.fill();
          ctx.stroke();
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = (i * TAU) / 6 + time * 0.5;
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(a) * 170, Math.sin(a) * 170);
          }
          ctx.stroke();
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = 'rgba(191,230,255,.35)';
          for (const rr of [120, 70]) {
            ctx.beginPath();
            for (let i = 0; i <= 6; i++) {
              const a = (i * TAU) / 6 - time * 0.7;
              ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
            }
            ctx.stroke();
          }
          const gg = ctx.createRadialGradient(0, 0, 120, 0, 0, 175);
          gg.addColorStop(0, 'rgba(124,199,242,0)');
          gg.addColorStop(1, `rgba(124,199,242,${0.25 + pulse * 0.2})`);
          ctx.fillStyle = gg;
          ctx.beginPath();
          ctx.arc(0, 0, 175, 0, TAU);
          ctx.fill();
        },
        u: (v, dt) => {
          for (const b of EB)
            if (hyp(b.x - P.x, b.y - P.y) < 170) {
              b.l = 0;
              sparks(b.x, b.y, 2, '#bfe6ff');
              RG.push({ x: b.x, y: b.y, r: 4, v: 120, l: 0.25, m: 0.25, s: 1.5, c: '#bfe6ff' });
            }
          for (const e of E)
            if (!e.dead && e.type !== 'boss') {
              const dx = e.x - P.x,
                dy = e.y - P.y,
                d = hyp(dx, dy) || 1;
              if (d < 170 + e.r) {
                e.vx += (dx / d) * 900 * dt;
                e.vy += (dy / d) * 900 * dt;
              }
            }
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 <= 0) {
            v.t2 = 0.3;
            hitR(P.x, P.y, 175, S.dmg * 2);
          }
        }
      });
    }
  ],
  [
    'hyperespace',
    'Hyperespace',
    ['e_hyper', 'e_spectre'],
    8,
    'Distorsion : ton double fend l’espace et frappe cinq ennemis à la suite.',
    () => {
      fxv({
        l: 0.9,
        m: 0.9,
        d: (v, k) => {
          onP(v);
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(159,211,255,${1 - k})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let i = 0; i < 40; i++) {
            const a = (i * TAU) / 40 + i * 0.3,
              r1 = 30 + ((k * 3 + i * 0.13) % 1) * 380;
            ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
            ctx.lineTo(Math.cos(a) * (r1 + 60), Math.sin(a) * (r1 + 60));
          }
          ctx.stroke();
        }
      });
      let px = P.x,
        py = P.y;
      pickE(5, 800).forEach((e, i) => {
        const L = 0.2 + i * 0.15;
        fxv({
          x: e.x,
          y: e.y,
          l: L,
          m: L,
          fa: false,
          fx: px,
          fy: py,
          d: (v, k) => {
            if (v.l > 0.14) return;
            const dx = v.fx - v.x,
              dy = v.fy - v.y,
              a = Math.atan2(-dy, -dx);
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = 'rgba(159,211,255,.5)';
            ctx.lineWidth = 14;
            ctx.beginPath();
            ctx.moveTo(dx, dy);
            ctx.lineTo(0, 0);
            ctx.stroke();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 3;
            ctx.stroke();
            for (let j = 0; j < 5; j++) {
              ctx.save();
              ctx.translate((dx * j) / 5, (dy * j) / 5);
              ctx.rotate(a);
              ctx.globalAlpha *= 0.15 + j * 0.15;
              ctx.scale(1.3, 1.3);
              ghostShip('#9fd3ff');
              ctx.restore();
            }
          },
          u: v =>
            fx1(v, v => {
              hitR(v.x, v.y, 80, S.dmg * 6);
              explode(v.x, v.y, 80, S.dmg * 2);
              RG.push({ x: v.x, y: v.y, r: 8, v: 500, l: 0.3, m: 0.3, s: 1.6, c: '#9fd3ff' });
              sparks(v.x, v.y, 10, '#fff');
              vShock(v.x, v.y, 130, '#9fd3ff');
              vScorch(v.x, v.y, 55, 2.5, '110,169,255');
            })
        });
        px = e.x;
        py = e.y;
      });
    }
  ],
  [
    'ouroboros',
    'Ouroboros',
    ['e_return', 'e_eclipse'],
    9,
    'Un serpent-anneau s’élargit jusqu’au bord de l’écran puis revient vers toi.',
    () => {
      fxv({
        l: 2,
        m: 2,
        fa: false,
        d: (v, k) => {
          onP(v);
          const r = Math.sin(k * Math.PI) * 460 + 30;
          ctx.strokeStyle = '#8a0016';
          ctx.lineWidth = 16;
          ctx.beginPath();
          ctx.arc(0, 0, r, k * 8, k * 8 + TAU * 0.95);
          ctx.stroke();
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 3;
          ctx.setLineDash([10, 8]);
          ctx.stroke();
          ctx.setLineDash([]);
          const a = k * 8;
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 14, 0, TAU);
          ctx.fill();
          ctx.save();
          ctx.translate(Math.cos(a) * r, Math.sin(a) * r);
          ctx.rotate(a - Math.PI / 2);
          ctx.fillStyle = '#8a0016';
          pth([
            [0, -26],
            [16, -6],
            [12, 10],
            [-12, 10],
            [-16, -6]
          ]);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = RED;
          ctx.beginPath();
          ctx.arc(-6, -8, 3, 0, TAU);
          ctx.arc(6, -8, 3, 0, TAU);
          ctx.fill();
          ctx.restore();
        },
        u: (v, dt) => {
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 > 0) return;
          v.t2 = 0.1;
          const r = Math.sin((1 - v.l / v.m) * Math.PI) * 460 + 30;
          for (const e of E)
            if (!e.dead && Math.abs(hyp(e.x - P.x, e.y - P.y) - r) < 22 + e.r) hitE(e, S.dmg * 3, true);
          if (R() < 0.6) {
            const an = R() * TAU;
            vEmbers(P.x + Math.cos(an) * r, P.y + Math.sin(an) * r, 1, ['#ff2340', '#ffffff']);
          }
        }
      });
    }
  ],
  [
    'arbre',
    'Arbre-monde',
    ['e_genesis', 'e_blood'],
    9,
    'Un arbre géant pousse sous toi pour 7 s : sous ses branches tu régénères, ses racines ligotent les ennemis et ses fruits explosent.',
    () => {
      const Br = [],
        gr = (x, y, a, L, d) => {
          const x2 = x + Math.cos(a) * L,
            y2 = y + Math.sin(a) * L;
          Br.push([x, y, x2, y2, d]);
          if (d < 4) {
            gr(x2, y2, a - rnd(0.3, 0.6), L * 0.72, d + 1);
            gr(x2, y2, a + rnd(0.3, 0.6), L * 0.72, d + 1);
          }
        };
      gr(0, 0, -Math.PI / 2, 90, 0);
      fxv({
        l: 7,
        m: 7,
        fa: false,
        Br,
        Fr: [],
        Rt: [],
        d: (v, k) => {
          const t = v.m - v.l,
            g = Math.min(1, t * 1.6);
          ctx.globalAlpha = Math.min(1, v.l * 1.5);
          ctx.fillStyle = 'rgba(143,224,31,.08)';
          ctx.beginPath();
          ctx.arc(0, 0, 270, 0, TAU);
          ctx.fill();
          ctx.strokeStyle = 'rgba(143,224,31,.35)';
          ctx.setLineDash([8, 10]);
          ctx.lineDashOffset = time * 20;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, 270, 0, TAU);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.lineCap = 'round';
          for (const e of v.Rt)
            if (!e.dead) {
              const dx = e.x - v.x,
                dy = e.y - v.y;
              ctx.strokeStyle = '#5a8f12';
              ctx.lineWidth = 5;
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.quadraticCurveTo(
                dx * 0.5 + Math.sin(time * 3 + e.id) * 30,
                dy * 0.5 + Math.cos(time * 3 + e.id) * 30,
                dx,
                dy
              );
              ctx.stroke();
              ctx.strokeStyle = '#8fe01f';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.arc(dx, dy, e.r + 4, time * 4, time * 4 + 4);
              ctx.stroke();
            }
          for (const [x1, y1, x2, y2, d] of v.Br) {
            const q = cl(g * 5 - d, 0, 1);
            if (q <= 0) continue;
            ctx.strokeStyle = d < 2 ? '#4a2a10' : '#5a8f12';
            ctx.lineWidth = 16 - d * 3.2;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x1 + (x2 - x1) * q, y1 + (y2 - y1) * q);
            ctx.stroke();
            if (d === 4 && q >= 1) {
              ctx.fillStyle = `rgba(143,224,31,${0.55 + 0.2 * Math.sin(time * 3 + x2)})`;
              ctx.beginPath();
              ctx.arc(x2, y2, 22, 0, TAU);
              ctx.fill();
              ctx.fillStyle = 'rgba(200,255,61,.5)';
              ctx.beginPath();
              ctx.arc(x2 - 6, y2 - 6, 10, 0, TAU);
              ctx.fill();
            }
          }
          for (const fr of v.Fr) {
            const q = Math.min(1, fr.t / 0.6);
            ctx.fillStyle = '#c8ff3d';
            ctx.shadowBlur = LQ ? 0 : 12;
            ctx.shadowColor = '#c8ff3d';
            ctx.beginPath();
            ctx.arc(fr.sx + (fr.x - fr.sx) * q, fr.sy + (fr.y - fr.sy) * q * q, 9, 0, TAU);
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.strokeStyle = 'rgba(200,255,61,.5)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(fr.x, fr.y, 70 * (1 - q) + 10, 0, TAU);
            ctx.stroke();
          }
        },
        u: (v, dt) => {
          if (v.m - v.l < 0.6) return;
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 <= 0) {
            v.t2 = 0.25;
            if (hyp(P.x - v.x, P.y - v.y) < 270) P.hp = Math.min(P.mhp, P.hp + 1.5);
            hitR(v.x, v.y, 300, S.dmg * 1.2);
            v.Rt = E.filter(e => !e.dead && !e.gh && e.type !== 'boss' && hyp(e.x - v.x, e.y - v.y) < 340).slice(0, 14);
          }
          for (const e of v.Rt)
            if (!e.dead) {
              e.vx *= 0.05;
              e.vy *= 0.05;
              e.slow = Math.max(e.slow || 0, 0.5);
            }
          v.t3 = (v.t3 || 0) - dt;
          if (v.t3 <= 0) {
            v.t3 = 0.35;
            const L = v.Br.filter(b => b[4] === 4),
              b = L[(R() * L.length) | 0],
              a = R() * TAU,
              r = rnd(60, 260);
            v.Fr.push({ sx: b[2], sy: b[3], x: Math.cos(a) * r, y: Math.sin(a) * r, t: 0 });
          }
          for (const fr of v.Fr) {
            fr.t += dt;
            if (fr.t >= 0.6 && !fr.d) {
              fr.d = 1;
              explode(v.x + fr.x, v.y + fr.y, 90, S.dmg * 4);
            }
          }
          v.Fr = v.Fr.filter(f => !f.d);
        }
      });
    }
  ],
  [
    'tapis',
    'Tapis de feu',
    ['e_carpet', 'e_inferno'],
    7,
    'Un bombardier survole la zone et largue dix bombes en ligne : cibles au sol, impacts, colonnes de feu et sillage de napalm.',
    () => {
      const a = P.a,
        x0 = P.x,
        y0 = P.y,
        c = Math.cos(a),
        s = Math.sin(a),
        FLY = 1.7,
        X0 = -520,
        SPAN = 2000;
      fxv({
        x: x0,
        y: y0,
        l: FLY,
        m: FLY,
        fa: false,
        nog: 1,
        a,
        d: (v, k) => {
          ctx.rotate(v.a);
          const X = X0 + k * SPAN;
          ctx.save();
          ctx.translate(X + 50, 70);
          ctx.scale(1.4, 1.4);
          ctx.fillStyle = 'rgba(0,0,0,.35)';
          bomberPath();
          ctx.fill();
          ctx.restore();
          ctx.save();
          ctx.translate(X, 0);
          ctx.scale(1.4, 1.4);
          ctx.fillStyle = '#14070b';
          ctx.strokeStyle = RED;
          ctx.lineWidth = 2;
          bomberPath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = RED;
          ctx.fillRect(-10, -3, 28, 6);
          ctx.globalCompositeOperation = 'lighter';
          for (const yy of [-30, -14, 14, 30]) {
            ctx.fillStyle = `rgba(255,150,50,${0.6 + 0.4 * Math.sin(time * 40 + yy)})`;
            ctx.beginPath();
            ctx.ellipse(-50, yy, 18 + Math.sin(time * 50 + yy) * 5, 3, 0, 0, TAU);
            ctx.fill();
          }
          ctx.restore();
        }
      });
      sfx('boss');
      for (let i = 1; i <= 10; i++) {
        const X = i * 90,
          x = x0 + c * X,
          y = y0 + s * X,
          tDrop = ((X - X0) / SPAN) * FLY,
          L = tDrop + 0.5;
        fxv({
          x,
          y,
          l: L,
          m: L,
          fa: false,
          nog: 1,
          tDrop,
          d: (v, k) => {
            const t = v.m - v.l;
            reticle(70, k, RED);
            if (t < v.tDrop) return;
            const q = Math.min(1, (t - v.tDrop) / 0.5),
              h = 420 * (1 - q);
            ctx.fillStyle = `rgba(0,0,0,${0.5 * q})`;
            ctx.beginPath();
            ctx.ellipse(0, 0, 10 + 14 * q, 4 + 6 * q, 0, 0, TAU);
            ctx.fill();
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = 'rgba(246,241,238,.5)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, -h - 60);
            ctx.lineTo(0, -h - 10);
            ctx.stroke();
            ctx.globalCompositeOperation = 'source-over';
            ctx.save();
            ctx.translate(0, -h);
            ctx.fillStyle = '#1a0b10';
            ctx.strokeStyle = RED;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(0, 0, 7, 13, 0, 0, TAU);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = RED;
            pth([
              [-7, -10],
              [7, -10],
              [9, -20],
              [-9, -20]
            ]);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          },
          u: v =>
            fx1(v, v => {
              explode(v.x, v.y, 105, S.dmg * 5);
              ZN.push({ x: v.x, y: v.y, r: 60, l: 3.5, m: 3.5, d: S.dmg * 1.5, k: 0, c: 'fire' });
              vColumn(v.x, v.y, 340, 38, 'rgba(255,110,40,.9)', 'rgba(255,240,180,.95)', 0.8);
              vScorch(v.x, v.y, 85, 5);
              vEmbers(v.x, v.y, 8);
              vShock(v.x, v.y, 120, '#ffb020');
              shake = Math.max(shake, 7);
            })
        });
      }
    }
  ],
  [
    'prisme',
    'Prisme',
    ['e_glacier', 'e_grid'],
    8,
    'Un rayon de lumière se divise en trois à chaque impact, jusqu’à treize faisceaux.',
    () => {
      const S2 = [];
      const go = (x, y, a, L, d) => {
        const x2 = x + Math.cos(a) * L,
          y2 = y + Math.sin(a) * L;
        S2.push([x, y, x2, y2, d]);
        hitL(x, y, x2, y2, 14, S.dmg * (5 - d));
        if (d < 2) for (const o of [-0.55, 0, 0.55]) go(x2, y2, a + o, L * 0.7, d + 1);
        else {
          explode(x2, y2, 55, S.dmg * 2);
          vShock(x2, y2, 70, '#bfe6ff');
        }
      };
      go(P.x, P.y, P.a, 480, 0);
      fxv({
        l: 0.6,
        m: 0.6,
        S2,
        d: (v, k) => {
          ctx.translate(-v.x, -v.y);
          ctx.globalCompositeOperation = 'lighter';
          const C = ['#ffffff', '#bfe6ff', '#7cc7f2'];
          for (const [x1, y1, x2, y2, d] of v.S2) {
            ctx.strokeStyle = C[d];
            ctx.lineWidth = (10 - d * 3) * (1 - k) + 1;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }
          ctx.save();
          ctx.translate(v.x, v.y);
          ctx.rotate(time * 2);
          ctx.fillStyle = `rgba(191,230,255,${1 - k})`;
          pth([
            [0, -26],
            [22, 14],
            [-22, 14]
          ]);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      });
    }
  ]
];

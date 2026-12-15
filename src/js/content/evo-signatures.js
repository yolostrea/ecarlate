const SIGE = {
  e_mini: [
    3,
    () => {
      for (let i = -5; i <= 5; i++) {
        const a = P.a + i * 0.07;
        B.push({
          x: P.x,
          y: P.y,
          vx: Math.cos(a) * S.spd * 1.2,
          vy: Math.sin(a) * S.spd * 1.2,
          l: 0.8,
          p: 1,
          rc: 0,
          h: [],
          dm: 1.5,
          r: 5
        });
      }
      fxv({
        l: 0.25,
        m: 0.25,
        a: P.a,
        d: (v, k) => {
          onP(v);
          ctx.rotate(v.a);
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = `rgba(255,240,220,${1 - k})`;
          pth([
            [10, -14],
            [70 + k * 70, 0],
            [10, 14]
          ]);
          ctx.fill();
        }
      });
    }
  ],
  e_storm: [
    3.5,
    () => {
      fxv({
        l: 1.2,
        m: 1.2,
        d: (v, k) => {
          onP(v);
          ctx.fillStyle = `rgba(40,40,60,${0.55 * (1 - k)})`;
          for (let i = 0; i < 6; i++) {
            const a = (i * TAU) / 6 + k * 3;
            ctx.beginPath();
            ctx.arc(Math.cos(a) * 34, Math.sin(a) * 14 - 70, 26, 0, TAU);
            ctx.fill();
          }
        }
      });
      for (const e of pickE(3)) {
        BO.push({
          p: [
            [e.x + rnd(-60, 60), e.y - 700],
            [e.x + rnd(-30, 30), e.y - 350],
            [e.x, e.y]
          ],
          l: 0.3,
          m: 0.3
        });
        hitE(e, S.dmg * 6, true);
        RG.push({ x: e.x, y: e.y, r: 6, v: 300, l: 0.3, m: 0.3, s: 1, c: '#9fd3ff' });
      }
      sfx('zap');
    }
  ],
  e_nuke: [
    5,
    () => {
      const e = pickE(1)[0];
      if (!e) return;
      explode(e.x, e.y, 150, S.dmg * 7);
      shake = Math.max(shake, 10);
      fxv({
        x: e.x,
        y: e.y,
        l: 0.9,
        m: 0.9,
        d: (v, k) => {
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(255,176,32,${1 - k})`;
          ctx.lineWidth = 6 * (1 - k) + 1;
          ctx.beginPath();
          ctx.arc(0, 0, 40 + k * 170, 0, TAU);
          ctx.stroke();
          ctx.fillStyle = `rgba(255,120,40,${0.5 * (1 - k)})`;
          ctx.beginPath();
          ctx.ellipse(0, -k * 70, 30 + k * 40, 18 + k * 20, 0, 0, TAU);
          ctx.fill();
          ctx.fillRect(-8, -k * 70, 16, k * 70);
        }
      });
    }
  ],
  e_sing: [
    4,
    () => {
      for (const e of alive(270))
        if (e.type !== 'boss') {
          const dx = P.x - e.x,
            dy = P.y - e.y,
            d = hyp(dx, dy) || 1;
          e.vx += (dx / d) * 400;
          e.vy += (dy / d) * 400;
        }
      hitR(P.x, P.y, 260, S.dmg * 2);
      fxv({
        l: 0.8,
        m: 0.8,
        d: (v, k) => {
          onP(v);
          ctx.strokeStyle = `rgba(0,0,0,${0.85 * (1 - k)})`;
          ctx.lineWidth = 12;
          ctx.beginPath();
          ctx.arc(0, 0, 260 * (1 - k) + 10, 0, TAU);
          ctx.stroke();
          ctx.strokeStyle = `rgba(255,35,64,${1 - k})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });
    }
  ],
  e_crown: [
    3,
    () => {
      hitR(P.x, P.y, 180, S.dmg * 3);
      fxv({
        l: 0.6,
        m: 0.6,
        d: (v, k) => {
          onP(v);
          ctx.rotate(k * 6);
          ctx.strokeStyle = `rgba(246,241,238,${1 - k})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          for (let i = 0; i < 8; i++) {
            const a = (i * TAU) / 8,
              r = 60 + Math.sin(k * Math.PI) * 120;
            ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            ctx.lineTo(Math.cos(a + 0.25) * (r - 22), Math.sin(a + 0.25) * (r - 22));
          }
          ctx.stroke();
        }
      });
    }
  ],
  e_anni: [
    4,
    () => {
      const a = P.a;
      hitL(P.x, P.y, P.x + Math.cos(a) * 1400, P.y + Math.sin(a) * 1400, 40, S.dmg * 8);
      shake = Math.max(shake, 8);
      fxv({
        l: 0.45,
        m: 0.45,
        a,
        d: (v, k) => {
          ctx.rotate(v.a);
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = `rgba(255,35,64,${0.7 * (1 - k)})`;
          ctx.fillRect(0, -40 * (1 - k), 1400, 80 * (1 - k));
          ctx.fillStyle = `rgba(255,255,255,${1 - k})`;
          ctx.fillRect(0, -10 * (1 - k), 1400, 20 * (1 - k));
        }
      });
    }
  ],
  e_zero: [
    5,
    () => {
      const r = 220 * S.area;
      for (const e of alive(r)) e.frz = Math.max(e.frz || 0, e.type === 'boss' ? 0.4 : 1.4);
      hitR(P.x, P.y, r, S.dmg * 2);
      fxv({
        l: 0.9,
        m: 0.9,
        d: (v, k) => {
          ctx.strokeStyle = `rgba(200,235,255,${1 - k})`;
          ctx.lineWidth = 2.5;
          const R0 = 40 + k * r;
          for (let i = 0; i < 6; i++) {
            ctx.save();
            ctx.rotate((i * TAU) / 6 + k);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(R0, 0);
            for (const t of [0.45, 0.7]) {
              ctx.moveTo(R0 * t, 0);
              ctx.lineTo(R0 * t + R0 * 0.15, -R0 * 0.12);
              ctx.moveTo(R0 * t, 0);
              ctx.lineTo(R0 * t + R0 * 0.15, R0 * 0.12);
            }
            ctx.stroke();
            ctx.restore();
          }
        }
      });
    }
  ],
  e_legion: [
    2.5,
    () => {
      const T = pickE(4);
      for (const e of T) hitE(e, S.dmg * 3, true);
      fxv({
        l: 0.25,
        m: 0.25,
        T: T.map(e => [e.x, e.y]),
        d: (v, k) => {
          ctx.translate(-v.x, -v.y);
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(124,199,242,${1 - k})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          for (const [x, y] of v.T) {
            ctx.moveTo(P.x, P.y);
            ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      });
    }
  ],
  e_blood: [
    4,
    () => {
      P.hp = Math.min(P.mhp, P.hp + 5);
      hitR(P.x, P.y, 170, S.dmg * 2.5);
      fxv({
        l: 0.7,
        m: 0.7,
        d: (v, k) => {
          onP(v);
          ctx.fillStyle = `rgba(140,0,20,${0.35 * (1 - k)})`;
          ctx.beginPath();
          ctx.arc(0, 0, 170 * k, 0, TAU);
          ctx.fill();
          ctx.strokeStyle = `rgba(255,35,64,${1 - k})`;
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.fillStyle = RED;
          for (let i = 0; i < 10; i++) {
            const a = (i * TAU) / 10;
            ctx.beginPath();
            ctx.arc(Math.cos(a) * 170 * k, Math.sin(a) * 170 * k, 4 * (1 - k) + 1, 0, TAU);
            ctx.fill();
          }
        }
      });
    }
  ],
  e_carpet: [
    3.5,
    () => {
      const a = hyp(P.vx, P.vy) > 20 ? Math.atan2(P.vy, P.vx) + Math.PI : P.a;
      for (let i = 1; i <= 5; i++) {
        const L = 0.3 + i * 0.12;
        fxv({
          x: P.x + Math.cos(a) * i * 60,
          y: P.y + Math.sin(a) * i * 60,
          l: L,
          m: L,
          fa: false,
          d: () => {
            ctx.strokeStyle = `rgba(255,35,64,${((time * 20) | 0) % 2 ? 1 : 0.4})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, 10, 0, TAU);
            ctx.stroke();
          },
          u: v => fx1(v, v => explode(v.x, v.y, 90, S.dmg * 4))
        });
      }
    }
  ],
  e_sun: [
    4,
    () => {
      const r = 200 * S.area;
      hitR(P.x, P.y, r, S.dmg * 3);
      for (const e of alive(r)) {
        e.burn = Math.max(e.burn || 0, 2);
        e.bd = Math.max(e.bd || 0, S.dmg * 0.5);
      }
      fxv({
        l: 0.8,
        m: 0.8,
        d: (v, k) => {
          onP(v);
          ctx.globalCompositeOperation = 'lighter';
          ctx.rotate(k * 2);
          for (let i = 0; i < 12; i++) {
            const a = (i * TAU) / 12,
              L = 60 + k * 160;
            ctx.strokeStyle = `rgba(255,${100 + (i % 2) * 80},40,${1 - k})`;
            ctx.lineWidth = 5 * (1 - k) + 1;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * 40, Math.sin(a) * 40);
            ctx.quadraticCurveTo(
              Math.cos(a + 0.3) * L * 0.7,
              Math.sin(a + 0.3) * L * 0.7,
              Math.cos(a) * L,
              Math.sin(a) * L
            );
            ctx.stroke();
          }
        }
      });
    }
  ],
  e_immo: [
    4,
    () => {
      for (let i = 0; i < 6; i++) {
        const a = (i * TAU) / 6;
        B.push({
          x: P.x,
          y: P.y,
          vx: Math.cos(a) * 500,
          vy: Math.sin(a) * 500,
          l: 1,
          p: 3,
          rc: 0,
          h: [],
          dm: 2.5,
          r: 8,
          jv: true
        });
      }
      fxv({
        l: 0.6,
        m: 0.6,
        d: (v, k) => {
          onP(v);
          ctx.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 6; i++) {
            ctx.save();
            ctx.rotate((i * TAU) / 6);
            ctx.fillStyle = `rgba(255,${120 + i * 15},40,${1 - k})`;
            ctx.beginPath();
            ctx.ellipse(30 + k * 80, 0, 22, 7, 0, 0, TAU);
            ctx.fill();
            ctx.restore();
          }
        }
      });
    }
  ],
  e_plague: [
    4,
    () => {
      const e = pickE(1)[0],
        x = e ? e.x : P.x,
        y = e ? e.y : P.y;
      ZN.push({ x, y, r: 100, l: 3, m: 3, d: S.dmg * 1.5, k: 0, c: 'poison' });
      fxv({
        x,
        y,
        l: 1.2,
        m: 1.2,
        B: Array.from({ length: 12 }, () => [rnd(-70, 70), rnd(-70, 70), rnd(4, 11)]),
        d: (v, k) => {
          ctx.strokeStyle = `rgba(143,224,31,${1 - k})`;
          ctx.lineWidth = 2;
          for (const [bx, by, r] of v.B) {
            ctx.beginPath();
            ctx.arc(bx, by - k * 40, r * (1 + k * 0.5), 0, TAU);
            ctx.stroke();
          }
        }
      });
    }
  ],
  e_inferno: [
    3.5,
    () => {
      const e = pickE(1)[0];
      if (!e) return;
      explode(e.x, e.y, 100, S.dmg * 5);
      fxv({
        x: e.x,
        y: e.y,
        l: 0.8,
        m: 0.8,
        d: (v, k) => {
          ctx.globalCompositeOperation = 'lighter';
          const w = 40 * (1 - k * 0.6);
          ctx.fillStyle = `rgba(255,90,30,${0.8 * (1 - k)})`;
          ctx.beginPath();
          ctx.moveTo(-w, 0);
          ctx.quadraticCurveTo(-w * 0.4, -150, 0, -260 * (1 - k * 0.3));
          ctx.quadraticCurveTo(w * 0.4, -150, w, 0);
          ctx.fill();
          ctx.fillStyle = `rgba(255,220,120,${1 - k})`;
          ctx.beginPath();
          ctx.moveTo(-w * 0.4, 0);
          ctx.quadraticCurveTo(0, -90, w * 0.4, 0);
          ctx.fill();
        }
      });
    }
  ],
  e_glacier: [
    4,
    () => {
      const o = R() * TAU;
      for (let i = 0; i < 8; i++) {
        const a = o + (i * TAU) / 8;
        hitL(P.x, P.y, P.x + Math.cos(a) * 230, P.y + Math.sin(a) * 230, 14, S.dmg * 3);
      }
      fxv({
        l: 0.7,
        m: 0.7,
        o,
        d: (v, k) => {
          ctx.fillStyle = `rgba(200,235,255,${0.85 * (1 - k)})`;
          ctx.strokeStyle = `rgba(255,255,255,${1 - k})`;
          ctx.lineWidth = 1.5;
          const L = 230 * Math.min(1, k * 4);
          for (let i = 0; i < 8; i++) {
            ctx.save();
            ctx.rotate(v.o + (i * TAU) / 8);
            pth([
              [20, -9],
              [L, 0],
              [20, 9]
            ]);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }
        }
      });
    }
  ],
  e_vortex: [
    3,
    () => {
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 8; i++) {
          const a = (j * TAU) / 3 + i * 0.22;
          B.push({
            x: P.x,
            y: P.y,
            vx: Math.cos(a) * (250 + i * 30),
            vy: Math.sin(a) * (250 + i * 30),
            l: 1.2,
            p: 1,
            rc: 0,
            h: [],
            dm: 1.2,
            r: 5
          });
        }
      fxv({
        l: 0.5,
        m: 0.5,
        d: (v, k) => {
          onP(v);
          ctx.strokeStyle = `rgba(255,106,61,${1 - k})`;
          ctx.lineWidth = 3;
          for (let j = 0; j < 3; j++) {
            ctx.beginPath();
            for (let t = 0; t < 1; t += 0.05) {
              const a = (j * TAU) / 3 + t * 2.2 + k * 2,
                r = t * 200 * k + 10;
              ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }
            ctx.stroke();
          }
        }
      });
    }
  ],
  e_supernova: [
    4,
    () => {
      nova(220, S.dmg * 4);
      fxv({
        l: 0.6,
        m: 0.6,
        d: (v, k) => {
          onP(v);
          ctx.globalCompositeOperation = 'lighter';
          ctx.rotate(k);
          ctx.fillStyle = `rgba(255,255,255,${1 - k})`;
          starP(8, 30 + k * 240, 8 + k * 40);
          ctx.fill();
        }
      });
    }
  ],
  e_fortress: [
    3,
    () => {
      for (const e of pickE(3)) AR.push({ x: e.x, y: e.y, t: 0.7, m: 0.7, r: 80, d: S.dmg * 4, big: true });
    }
  ],
  e_reaper: [
    3.5,
    () => {
      hitR(P.x, P.y, 190, S.dmg * 4);
      fxv({
        l: 0.45,
        m: 0.45,
        a: P.a,
        d: (v, k) => {
          onP(v);
          ctx.rotate(v.a + k * TAU);
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = `rgba(246,241,238,${1 - k})`;
          ctx.beginPath();
          ctx.arc(0, 0, 190, -0.9, 0.9);
          ctx.arc(-30, 0, 160, 0.8, -0.8, true);
          ctx.closePath();
          ctx.fill();
        }
      });
    }
  ],
  e_thunder: [
    3,
    () => {
      const r = 220;
      hitR(P.x, P.y, r, S.dmg * 3);
      sfx('zap');
      fxv({
        l: 0.35,
        m: 0.35,
        d: (v, k) => {
          onP(v);
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(159,211,255,${1 - k})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          for (let i = 0; i <= 24; i++) {
            const a = (i * TAU) / 24,
              rr = r + rnd(-18, 18);
            ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
          }
          ctx.stroke();
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = R() * TAU;
            zig(0, 0, Math.cos(a) * r, Math.sin(a) * r, 5, 14);
          }
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      });
    }
  ],
  e_arsenal: [
    3,
    () => {
      for (let q = 0; q < 4; q++)
        for (let i = -3; i <= 3; i++) {
          const a = P.a + (q * Math.PI) / 2 + i * 0.09;
          B.push({
            x: P.x,
            y: P.y,
            vx: Math.cos(a) * S.spd,
            vy: Math.sin(a) * S.spd,
            l: 0.5,
            p: 1,
            rc: 0,
            h: [],
            dm: 1.3,
            r: 4
          });
        }
      fxv({
        l: 0.2,
        m: 0.2,
        a: P.a,
        d: (v, k) => {
          onP(v);
          ctx.rotate(v.a);
          ctx.fillStyle = `rgba(255,220,150,${1 - k})`;
          for (let q = 0; q < 4; q++) {
            ctx.rotate(Math.PI / 2);
            pth([
              [14, -10],
              [60, 0],
              [14, 10]
            ]);
            ctx.fill();
          }
        }
      });
    }
  ],
  e_comet: [
    3.5,
    () => {
      const e = pickE(1)[0];
      if (!e) return;
      fxv({
        x: e.x,
        y: e.y,
        l: 0.55,
        m: 0.55,
        fa: false,
        d: (v, k) => {
          const t = Math.min(1, k / 0.8),
            sx = -400 * (1 - t),
            sy = -500 * (1 - t);
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = 'rgba(255,140,60,.8)';
          ctx.lineWidth = 10;
          ctx.beginPath();
          ctx.moveTo(sx - 120, sy - 150);
          ctx.lineTo(sx, sy);
          ctx.stroke();
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.arc(sx, sy, 12, 0, TAU);
          ctx.fill();
        },
        u: v => {
          if (v.l < 0.12 && !v.done) {
            v.done = 1;
            explode(v.x, v.y, 120, S.dmg * 6);
            shake = Math.max(shake, 8);
          }
        }
      });
    }
  ],
  e_eclipse: [
    4,
    () => {
      hitR(P.x, P.y, 200, S.dmg * 3);
      fxv({
        l: 0.8,
        m: 0.8,
        d: (v, k) => {
          onP(v);
          ctx.translate(0, -90);
          ctx.fillStyle = `rgba(0,0,0,${0.9 * (1 - k)})`;
          ctx.beginPath();
          ctx.arc(0, 0, 34, 0, TAU);
          ctx.fill();
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(255,240,220,${1 - k})`;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(0, 0, 36 + k * 10, 0, TAU);
          ctx.stroke();
          ctx.beginPath();
          for (let i = 0; i < 16; i++) {
            const a = (i * TAU) / 16;
            ctx.moveTo(Math.cos(a) * 40, Math.sin(a) * 40);
            ctx.lineTo(Math.cos(a) * (50 + k * 60), Math.sin(a) * (50 + k * 60));
          }
          ctx.stroke();
        }
      });
    }
  ],
  e_buzz: [
    3,
    () => {
      const a = P.a;
      B.push({
        x: P.x,
        y: P.y,
        vx: Math.cos(a) * 700,
        vy: Math.sin(a) * 700,
        l: 3,
        p: 1e9,
        rc: 0,
        h: [],
        dm: 3,
        r: 22,
        wb: true,
        hc: 0
      });
    }
  ],
  e_vlord: [
    3,
    () => {
      const T = pickE(3, 500);
      for (const e of T) {
        hitE(e, S.dmg * 3, true);
        P.hp = Math.min(P.mhp, P.hp + 1.5);
      }
      fxv({
        l: 0.5,
        m: 0.5,
        T: T.map(e => [e.x, e.y]),
        d: (v, k) => {
          ctx.translate(-v.x, -v.y);
          ctx.strokeStyle = `rgba(200,0,30,${1 - k})`;
          ctx.lineWidth = 4;
          ctx.beginPath();
          for (const [x, y] of v.T) {
            ctx.moveTo(x, y);
            ctx.quadraticCurveTo((x + P.x) / 2 + 40, (y + P.y) / 2 - 40, P.x, P.y);
          }
          ctx.stroke();
        }
      });
    }
  ],
  e_jugg: [4, () => slam(P.x, P.y, 210, S.dmg * 3.5)],
  e_spectre: [
    4,
    () => {
      for (let i = 0; i < 3; i++) {
        const a = P.a + (i - 1) * 0.6;
        hitL(P.x, P.y, P.x + Math.cos(a) * 260, P.y + Math.sin(a) * 260, 24, S.dmg * 2.5);
        fxv({
          l: 0.5,
          m: 0.5,
          a,
          d: (v, k) => {
            ctx.rotate(v.a);
            ctx.translate(260 * Math.min(1, k * 2), 0);
            ctx.globalAlpha *= 0.6;
            ghostShip('#fff');
          },
          u: v => fx1(v, v => explode(v.x + Math.cos(v.a) * 260, v.y + Math.sin(v.a) * 260, 70, S.dmg * 3))
        });
      }
    }
  ],
  e_judge: [
    5,
    () => {
      const e = strong();
      if (e) sword(e.x, e.y, 1, S.dmg * 12);
    }
  ],
  e_genesis: [
    3,
    () => {
      for (let i = 0; i < 4; i++) {
        const a = R() * TAU;
        MS.push({ x: P.x, y: P.y, vx: Math.cos(a) * 250, vy: Math.sin(a) * 250, l: 3, tg: null });
      }
      fxv({
        l: 0.6,
        m: 0.6,
        d: (v, k) => {
          onP(v);
          ctx.strokeStyle = `rgba(143,224,31,${1 - k})`;
          ctx.lineWidth = 2;
          for (let i = 0; i < 5; i++) {
            ctx.save();
            ctx.rotate((i * TAU) / 5 + k);
            ctx.beginPath();
            ctx.ellipse(28 + k * 30, 0, 20, 8, 0, 0, TAU);
            ctx.stroke();
            ctx.restore();
          }
        }
      });
    }
  ],
  e_chain: [
    3.5,
    () => {
      let px = P.x,
        py = P.y;
      pickE(5).forEach((e, i) => {
        const L = 0.25 + i * 0.12;
        fxv({
          x: e.x,
          y: e.y,
          l: L,
          m: L,
          fa: false,
          fx: px,
          fy: py,
          d: v => {
            ctx.strokeStyle = 'rgba(255,176,32,.8)';
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 6]);
            ctx.beginPath();
            ctx.moveTo(v.fx - v.x, v.fy - v.y);
            ctx.lineTo(0, 0);
            ctx.stroke();
            ctx.setLineDash([]);
          },
          u: v => fx1(v, v => explode(v.x, v.y, 80, S.dmg * 3.5))
        });
        px = e.x;
        py = e.y;
      });
    }
  ],
  e_javelin: [
    3,
    () => {
      for (let i = -2; i <= 2; i++) {
        const a = P.a + i * 0.12;
        B.push({
          x: P.x,
          y: P.y,
          vx: Math.cos(a) * S.spd * 1.3,
          vy: Math.sin(a) * S.spd * 1.3,
          l: 1.2,
          p: 99,
          rc: 0,
          h: [],
          dm: 4,
          r: 7,
          jv: true
        });
      }
      fxv({
        l: 0.3,
        m: 0.3,
        a: P.a,
        d: (v, k) => {
          onP(v);
          ctx.rotate(v.a);
          ctx.strokeStyle = `rgba(255,211,107,${1 - k})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let i = -2; i <= 2; i++) {
            ctx.moveTo(20, i * 6);
            ctx.lineTo(90 + k * 80, i * 14);
          }
          ctx.stroke();
        }
      });
    }
  ],
  e_whirl: [
    2.5,
    () => {
      hitR(P.x, P.y, 160, S.dmg * 3);
      fxv({
        l: 0.35,
        m: 0.35,
        d: (v, k) => {
          onP(v);
          ctx.rotate(k * TAU * 1.2);
          ctx.strokeStyle = `rgba(246,241,238,${1 - k})`;
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.arc(0, 0, 150, 0, 4.2);
          ctx.stroke();
          ctx.strokeStyle = `rgba(255,35,64,${1 - k})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, 130, 0, 4.6);
          ctx.stroke();
        }
      });
    }
  ],
  e_holo: [
    4,
    () => {
      fxv({
        l: 1,
        m: 1,
        d: (v, k) => {
          ctx.globalAlpha *= 0.7;
          ctx.scale(1 + k * 2, 1 + k * 2);
          ghostShip('#7cc7f2');
        },
        u: v => fx1(v, v => explode(v.x, v.y, 140, S.dmg * 5))
      });
    }
  ],
  e_hyper: [
    3.5,
    () => {
      nova(180, S.dmg * 3);
      fxv({
        l: 0.4,
        m: 0.4,
        d: (v, k) => {
          onP(v);
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(246,241,238,${1 - k})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let i = 0; i < 24; i++) {
            const a = (i * TAU) / 24,
              r1 = 40 + k * 200,
              r2 = r1 + 40 + R() * 60;
            ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
            ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
          }
          ctx.stroke();
        }
      });
    }
  ],
  e_horizon: [
    4,
    () => {
      for (const e of alive(320))
        if (e.type !== 'boss') {
          const dx = P.x - e.x,
            dy = P.y - e.y,
            d = hyp(dx, dy) || 1;
          e.vx += (dx / d) * 350;
          e.vy += (dy / d) * 350;
        }
      hitR(P.x, P.y, 320, S.dmg * 1.5);
      fxv({
        l: 0.9,
        m: 0.9,
        d: (v, k) => {
          ctx.strokeStyle = `rgba(255,35,64,${1 - k})`;
          ctx.lineWidth = 2;
          for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.arc(0, 0, 320 * (1 - ((k + i * 0.25) % 1)), 0, TAU);
            ctx.stroke();
          }
        }
      });
    }
  ],
  e_grid: [
    3,
    () => {
      const o = R() * Math.PI,
        L = [];
      for (let i = 0; i < 2; i++)
        for (let j = -1; j <= 1; j++) {
          const a = o + (i * Math.PI) / 2,
            px = -Math.sin(a) * j * 90,
            py = Math.cos(a) * j * 90,
            s = [px - Math.cos(a) * 600, py - Math.sin(a) * 600, px + Math.cos(a) * 600, py + Math.sin(a) * 600];
          L.push(s);
          hitL(P.x + s[0], P.y + s[1], P.x + s[2], P.y + s[3], 12, S.dmg * 2.5);
        }
      fxv({
        l: 0.4,
        m: 0.4,
        L,
        d: (v, k) => {
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(255,35,64,${1 - k})`;
          ctx.lineWidth = 6 * (1 - k) + 1;
          ctx.beginPath();
          for (const s of v.L) {
            ctx.moveTo(s[0], s[1]);
            ctx.lineTo(s[2], s[3]);
          }
          ctx.stroke();
        }
      });
    }
  ],
  e_midas: [
    4,
    () => {
      for (const e of pickE(6, 500)) {
        hitE(e, S.dmg * 2, true);
        score += 50;
      }
      fxv({
        l: 1,
        m: 1,
        C: Array.from({ length: 18 }, () => [rnd(-120, 120), rnd(-140, -40), rnd(-60, 60), rnd(-200, -60)]),
        d: (v, k) => {
          ctx.fillStyle = `rgba(255,211,107,${1 - k})`;
          for (const [x, y, a, b] of v.C) {
            ctx.beginPath();
            ctx.ellipse(x + a * k, y + b * k + 300 * k * k, 5, 3, k * 6, 0, TAU);
            ctx.fill();
          }
        }
      });
    }
  ],
  e_berserk: [
    3,
    () => {
      nova(150, S.dmg * 3);
      fxv({
        l: 0.5,
        m: 0.5,
        d: (v, k) => {
          onP(v);
          ctx.fillStyle = `rgba(255,35,64,${1 - k})`;
          starP(14, 40 + k * 150, 20 + k * 60, k);
          ctx.fill();
        }
      });
    }
  ],
  e_reson: [
    3.5,
    () => {
      const e = pickE(1)[0];
      if (!e) return;
      for (let i = 0; i < 3; i++) {
        const L = 0.3 + i * 0.25;
        fxv({
          x: e.x,
          y: e.y,
          l: L,
          m: L,
          d: (v, k) => {
            ctx.strokeStyle = `rgba(246,241,238,${1 - k})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 0, 20 + k * 90, 0, TAU);
            ctx.stroke();
          },
          u: v => fx1(v, v => hitR(v.x, v.y, 95, S.dmg * 2.5))
        });
      }
    }
  ],
  e_rail: [
    3.5,
    () => {
      const a = P.a,
        x2 = P.x + Math.cos(a) * 1600,
        y2 = P.y + Math.sin(a) * 1600;
      fxv({
        l: 0.75,
        m: 0.75,
        a,
        fa: false,
        d: (v, k) => {
          ctx.rotate(v.a);
          if (k < 0.4) {
            const q = k / 0.4;
            ctx.strokeStyle = `rgba(159,211,255,${0.3 + q * 0.6})`;
            ctx.lineWidth = 1.5;
            ctx.setLineDash([14, 10]);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(1600, 0);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(0, 0, 4 + q * 10, 0, TAU);
            ctx.fill();
            return;
          }
          const q = (k - 0.4) / 0.6;
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = `rgba(110,170,255,${0.6 * (1 - q)})`;
          ctx.fillRect(0, -22 * (1 - q), 1600, 44 * (1 - q));
          ctx.fillStyle = `rgba(255,255,255,${1 - q})`;
          ctx.fillRect(0, -5 * (1 - q), 1600, 10 * (1 - q));
          ctx.strokeStyle = `rgba(200,230,255,${1 - q})`;
          ctx.lineWidth = 2;
          for (let i = 1; i < 12; i++) {
            ctx.beginPath();
            ctx.ellipse(i * 130, 0, 10, 26 * (1 - q) + 6, 0, 0, TAU);
            ctx.stroke();
          }
        },
        u: v => {
          if (1 - v.l / v.m >= 0.4 && !v.done) {
            v.done = 1;
            hitL(v.x, v.y, v.x + Math.cos(v.a) * 1600, v.y + Math.sin(v.a) * 1600, 26, S.dmg * 9);
            shake = Math.max(shake, 8);
            sfx('zap');
          }
        }
      });
    }
  ],
  e_shrap: [
    3,
    () => {
      for (let i = 0; i < 24; i++) {
        const a = (i * TAU) / 24;
        B.push({
          x: P.x,
          y: P.y,
          vx: Math.cos(a) * 620,
          vy: Math.sin(a) * 620,
          l: 0.55,
          p: 2,
          rc: 0,
          h: [],
          dm: 1.6,
          r: 5
        });
      }
      fxv({
        l: 0.35,
        m: 0.35,
        d: (v, k) => {
          onP(v);
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = `rgba(230,230,240,${1 - k})`;
          for (let i = 0; i < 24; i++) {
            ctx.save();
            ctx.rotate((i * TAU) / 24);
            pth([
              [20 + k * 60, -3],
              [60 + k * 170, 0],
              [20 + k * 60, 3]
            ]);
            ctx.fill();
            ctx.restore();
          }
          ctx.fillStyle = `rgba(255,255,255,${1 - k})`;
          starP(12, 30 * (1 - k) + 8, 8);
          ctx.fill();
        }
      });
    }
  ],
  e_bulwark: [
    5,
    () => {
      fxv({
        l: 1.6,
        m: 1.6,
        fa: false,
        d: (v, k) => {
          onP(v);
          const t = v.m - v.l,
            al = Math.min(1, k * 6, v.l * 3);
          ctx.globalAlpha = al;
          for (let i = 0; i < 6; i++) {
            const a = t * 2.4 + (i * TAU) / 6;
            ctx.save();
            ctx.translate(Math.cos(a) * 95, Math.sin(a) * 95);
            ctx.rotate(a + Math.PI / 2);
            ctx.fillStyle = '#3a3238';
            ctx.strokeStyle = '#c9c3be';
            ctx.lineWidth = 2;
            lp([
              [-20, -8],
              [20, -8],
              [24, 0],
              [20, 8],
              [-20, 8],
              [-24, 0]
            ]);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = RED;
            ctx.fillRect(-3, -3, 6, 6);
            ctx.restore();
          }
        },
        u: (v, dt) => {
          for (const b of EB)
            if (!b.eg && hyp(b.x - P.x, b.y - P.y) < 125) {
              b.l = 0;
              sparks(b.x, b.y, 2, '#c9c3be');
            }
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 > 0) return;
          v.t2 = 0.15;
          for (const e of alive(125)) {
            hitE(e, S.dmg * 1.5, true);
            if (e.type !== 'boss') {
              const dx = e.x - P.x,
                dy = e.y - P.y,
                d = hyp(dx, dy) || 1;
              e.vx += (dx / d) * 500;
              e.vy += (dy / d) * 500;
            }
          }
        }
      });
    }
  ],
  e_tempo: [
    6,
    () => {
      const x = P.x,
        y = P.y,
        r = 270 * S.area;
      fxv({
        x,
        y,
        l: 3,
        m: 3,
        fa: false,
        d: (v, k) => {
          const al = Math.min(1, k * 8, v.l * 2);
          ctx.globalAlpha = al;
          ctx.fillStyle = 'rgba(60,120,180,.06)';
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, TAU);
          ctx.fill();
          ctx.strokeStyle = 'rgba(124,199,242,.7)';
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.beginPath();
          for (let i = 0; i < 12; i++) {
            const a = (i * TAU) / 12;
            ctx.moveTo(Math.cos(a) * (r - 14), Math.sin(a) * (r - 14));
            ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          ctx.stroke();
          const t = v.m - v.l;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(-t * 0.6) * r * 0.5, Math.sin(-t * 0.6) * r * 0.5);
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(-t * 3) * r * 0.8, Math.sin(-t * 3) * r * 0.8);
          ctx.stroke();
        },
        u: (v, dt) => {
          for (const b of EB)
            if (hyp(b.x - v.x, b.y - v.y) < r) {
              b.x -= b.vx * dt * 0.7;
              b.y -= b.vy * dt * 0.7;
              b.l += dt * 0.7;
            }
          for (const e of E) if (!e.dead && hyp(e.x - v.x, e.y - v.y) < r) e.slow = Math.max(e.slow || 0, 0.3);
        }
      });
    }
  ],
  e_hawk: [
    3,
    () => {
      const e = strong(900);
      if (!e) return;
      fxv({
        x: e.x,
        y: e.y,
        l: 0.7,
        m: 0.7,
        fa: false,
        e,
        d: (v, k) => {
          const t = v.e.dead ? v : v.e;
          ctx.translate(t.x - v.x, t.y - v.y);
          if (k < 0.75) {
            const s = 60 * (1 - k) + 22;
            ctx.rotate(k * 3);
            ctx.strokeStyle = '#ffd36b';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, s, 0, TAU);
            ctx.stroke();
            ctx.beginPath();
            for (let i = 0; i < 4; i++) {
              const a = (i * Math.PI) / 2;
              ctx.moveTo(Math.cos(a) * (s - 10), Math.sin(a) * (s - 10));
              ctx.lineTo(Math.cos(a) * (s + 12), Math.sin(a) * (s + 12));
            }
            ctx.stroke();
            return;
          }
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = 'rgba(255,230,160,.9)';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(P.x - t.x, P.y - t.y);
          ctx.stroke();
        },
        u: v => {
          if (1 - v.l / v.m >= 0.75 && !v.done) {
            v.done = 1;
            const t = v.e;
            if (!t.dead) {
              hitE(t, S.dmg * 14 * (1 + S.cdmg), true);
              TX.push({ x: t.x, y: t.y - t.r - 18, t: 'CRITIQUE', l: 0.9, m: 0.9 });
              sparks(t.x, t.y, 14, '#ffd36b');
            }
            sfx('zap');
          }
        }
      });
    }
  ],
  e_ram: [
    3.5,
    () => {
      const a = P.a;
      for (const e of alive(330)) {
        const da = Math.atan2(e.y - P.y, e.x - P.x) - a,
          dd = Math.abs(Math.atan2(Math.sin(da), Math.cos(da)));
        if (dd < 0.6) {
          hitE(e, S.dmg * 4, true);
          if (e.type !== 'boss') {
            e.vx += Math.cos(a) * 900;
            e.vy += Math.sin(a) * 900;
          }
        }
      }
      shake = Math.max(shake, 8);
      fxv({
        l: 0.4,
        m: 0.4,
        a,
        d: (v, k) => {
          onP(v);
          ctx.rotate(v.a);
          ctx.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 3; i++) {
            const r = (80 + k * 260) * (1 - i * 0.18);
            ctx.strokeStyle = `rgba(246,241,238,${(1 - k) * (1 - i * 0.3)})`;
            ctx.lineWidth = 8 * (1 - k) + 2;
            ctx.beginPath();
            ctx.arc(0, 0, r, -0.6, 0.6);
            ctx.stroke();
          }
        }
      });
    }
  ],
  e_fortune: [
    5,
    () => {
      const pick = (R() * 3) | 0;
      fxv({
        l: 1.4,
        m: 1.4,
        fa: false,
        pk: pick,
        d: (v, k) => {
          onP(v);
          ctx.translate(0, -100);
          const al = Math.min(1, k * 6, v.l * 3);
          ctx.globalAlpha = al;
          const spin = k < 0.6 ? k * 30 : 18 + (v.pk * TAU) / 3;
          ctx.save();
          ctx.rotate(spin);
          const C = ['#ffd36b', RED, '#8fe01f'];
          for (let i = 0; i < 6; i++) {
            ctx.fillStyle = C[i % 3];
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.arc(0, 0, 34, (i * TAU) / 6, ((i + 1) * TAU) / 6);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, 36, 0, TAU);
          ctx.stroke();
          ctx.fillStyle = '#fff';
          lp([
            [-6, -44],
            [6, -44],
            [0, -32]
          ]);
          ctx.fill();
        },
        u: v => {
          if (1 - v.l / v.m >= 0.6 && !v.done) {
            v.done = 1;
            if (v.pk === 0) {
              for (const e of pickE(8, 600)) {
                hitE(e, S.dmg * 3, true);
                score += 60;
                sparks(e.x, e.y, 8, '#ffd36b');
              }
              banner('FORTUNE', 'Pluie d’or');
            } else if (v.pk === 1) {
              nova(260, S.dmg * 5);
              banner('FORTUNE', 'Onde critique');
            } else {
              P.hp = Math.min(P.mhp, P.hp + P.mhp * 0.15);
              banner('FORTUNE', 'Soin');
            }
          }
        }
      });
    }
  ],
  e_titan: [
    4,
    () => {
      const r = 320 * S.area;
      hitR(P.x, P.y, r, S.dmg * 5);
      shake = Math.max(shake, 12);
      fxv({
        l: 0.8,
        m: 0.8,
        d: (v, k) => {
          onP(v);
          for (let i = 0; i < 2; i++) {
            const q = Math.min(1, k * (1.6 - i * 0.4));
            ctx.strokeStyle = i ? `rgba(255,35,64,${1 - q})` : `rgba(246,241,238,${1 - q})`;
            ctx.lineWidth = (i ? 22 : 9) * (1 - q) + 2;
            ctx.beginPath();
            ctx.arc(0, 0, 40 + q * r, 0, TAU);
            ctx.stroke();
          }
          ctx.fillStyle = `rgba(255,35,64,${0.12 * (1 - k)})`;
          ctx.beginPath();
          ctx.arc(0, 0, 40 + k * r, 0, TAU);
          ctx.fill();
        }
      });
    }
  ],
  e_trophy: [
    4,
    () => {
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i - 2) * 0.5;
        MS.push({ x: P.x, y: P.y - 40, vx: Math.cos(a) * 260, vy: Math.sin(a) * 260, l: 3, tg: null });
      }
      fxv({
        l: 1,
        m: 1,
        d: (v, k) => {
          onP(v);
          for (let i = 0; i < 5; i++) {
            ctx.save();
            ctx.translate((i - 2) * 34, -50 - k * 80);
            ctx.globalAlpha *= 1 - k;
            ctx.fillStyle = '#f6f1ee';
            ctx.beginPath();
            ctx.arc(0, 0, 11, Math.PI, 0);
            ctx.lineTo(8, 10);
            ctx.lineTo(-8, 10);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#07040a';
            ctx.beginPath();
            ctx.arc(-4, 0, 3, 0, TAU);
            ctx.arc(4, 0, 3, 0, TAU);
            ctx.fill();
            ctx.restore();
          }
        }
      });
    }
  ],
  e_crystal: [
    4,
    () => {
      for (const s of SH) {
        s.vx += (P.x - s.x) * 4;
        s.vy += (P.y - s.y) * 4;
      }
      P.hp = Math.min(P.mhp, P.hp + 3);
      const o = R() * TAU;
      for (let i = 0; i < 6; i++) {
        const a = o + (i * TAU) / 6;
        hitL(P.x, P.y, P.x + Math.cos(a) * 180, P.y + Math.sin(a) * 180, 16, S.dmg * 3);
      }
      fxv({
        l: 0.8,
        m: 0.8,
        o,
        d: (v, k) => {
          onP(v);
          const L = 180 * Math.min(1, k * 5);
          for (let i = 0; i < 6; i++) {
            ctx.save();
            ctx.rotate(v.o + (i * TAU) / 6);
            const g = ctx.createLinearGradient(0, 0, L, 0);
            g.addColorStop(0, 'rgba(124,199,242,.2)');
            g.addColorStop(1, 'rgba(230,245,255,.95)');
            ctx.fillStyle = g;
            ctx.globalAlpha *= 1 - k * 0.8;
            pth([
              [10, -12],
              [L * 0.7, -8],
              [L, 0],
              [L * 0.7, 8],
              [10, 12]
            ]);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.restore();
          }
        }
      });
    }
  ],
  e_cascade: [
    3.5,
    () => {
      let px = P.x,
        py = P.y;
      pickE(6, 700).forEach((e, i) => {
        const L = 0.12 + i * 0.13;
        fxv({
          x: e.x,
          y: e.y,
          l: L,
          m: L,
          fa: false,
          fx: px,
          fy: py,
          d: v => {
            ctx.strokeStyle = 'rgba(255,35,64,.9)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            zig(v.fx - v.x, v.fy - v.y, 0, 0, 6, 10);
            ctx.stroke();
          },
          u: v =>
            fx1(v, v => {
              explode(v.x, v.y, 85, S.dmg * 3.5);
              RG.push({ x: v.x, y: v.y, r: 10, v: 400, l: 0.3, m: 0.3, s: 1.6, c: RED });
            })
        });
        px = e.x;
        py = e.y;
      });
    }
  ],
  e_clap: [
    4,
    () => {
      const r = 230 * S.area;
      for (const e of alive(r)) {
        e.frz = Math.max(e.frz || 0, e.type === 'boss' ? 0.25 : 0.9);
        hitE(e, S.dmg * 3, true);
      }
      flash = Math.max(flash, 0.2);
      sfx('zap');
      fxv({
        l: 0.5,
        m: 0.5,
        d: (v, k) => {
          onP(v);
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = `rgba(255,255,255,${1 - k})`;
          ctx.lineWidth = 6 * (1 - k) + 1;
          ctx.beginPath();
          ctx.arc(0, 0, r * Math.min(1, k * 3), 0, TAU);
          ctx.stroke();
          ctx.strokeStyle = `rgba(159,211,255,${1 - k})`;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const a = (i * TAU) / 10 + R() * 0.3;
            zig(0, 0, Math.cos(a) * r, Math.sin(a) * r, 5, 18);
          }
          ctx.stroke();
        }
      });
    }
  ],
  e_overclock: [
    4,
    () => {
      P.dcd = 0;
      const a = Math.atan2(P.vy, P.vx) || P.a;
      for (let i = 1; i <= 3; i++) {
        const x = P.x - Math.cos(a) * i * 45,
          y = P.y - Math.sin(a) * i * 45,
          L = 0.2 + i * 0.15;
        fxv({
          x,
          y,
          l: L,
          m: L,
          a,
          d: (v, k) => {
            ctx.rotate(v.a);
            ctx.globalAlpha *= 0.6;
            ctx.scale(1.3, 1.3);
            ghostShip('#9fd3ff');
          },
          u: v => fx1(v, v => explode(v.x, v.y, 75, S.dmg * 3))
        });
      }
      fxv({
        l: 0.4,
        m: 0.4,
        d: (v, k) => {
          onP(v);
          ctx.strokeStyle = `rgba(159,211,255,${1 - k})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let i = 0; i < 16; i++) {
            const b = (i * TAU) / 16,
              r1 = 30 + k * 60;
            ctx.moveTo(Math.cos(b) * r1, Math.sin(b) * r1);
            ctx.lineTo(Math.cos(b) * (r1 + 30), Math.sin(b) * (r1 + 30));
          }
          ctx.stroke();
        }
      });
    }
  ],
  e_hail: [
    4,
    () => {
      const T = pickE(10, 800);
      T.forEach((e, i) => {
        const L = 0.45 + i * 0.07;
        fxv({
          x: e.x + rnd(-20, 20),
          y: e.y + rnd(-20, 20),
          l: L,
          m: L,
          fa: false,
          d: (v, k) => {
            const q = Math.max(0, 1 - v.l / 0.4);
            ctx.strokeStyle = 'rgba(124,199,242,.6)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(0, 0, 40, 0, TAU);
            ctx.stroke();
            if (q > 0) {
              ctx.save();
              ctx.translate(-120 * (1 - q), -380 * (1 - q));
              ctx.rotate(time * 4);
              ctx.fillStyle = 'rgba(220,240,255,.95)';
              ctx.strokeStyle = '#7cc7f2';
              ctx.lineWidth = 2;
              lp([
                [0, -16],
                [12, -4],
                [8, 14],
                [-9, 12],
                [-13, -3]
              ]);
              ctx.fill();
              ctx.stroke();
              ctx.restore();
            }
          },
          u: v =>
            fx1(v, v => {
              hitR(v.x, v.y, 60, S.dmg * 4);
              for (const o of E)
                if (!o.dead && hyp(o.x - v.x, o.y - v.y) < 60 + o.r)
                  o.frz = Math.max(o.frz || 0, o.type === 'boss' ? 0.2 : 1);
              for (let j = 0; j < 6; j++) {
                const a = R() * TAU,
                  s = rnd(80, 220);
                FX.push({
                  k: 'd',
                  x: v.x,
                  y: v.y,
                  vx: Math.cos(a) * s,
                  vy: Math.sin(a) * s,
                  l: 0.6,
                  m: 0.6,
                  s: rnd(2, 5),
                  c: '#bfe6ff',
                  dr: 2.6,
                  r: R() * TAU,
                  w: rnd(-10, 10)
                });
              }
              RG.push({ x: v.x, y: v.y, r: 8, v: 200, l: 0.3, m: 0.3, s: 1.2, c: '#bfe6ff' });
            })
        });
      });
    }
  ],
  e_cluster: [
    3.5,
    () => {
      for (const e of pickE(3, 650)) {
        const x = e.x,
          y = e.y;
        fxv({
          x,
          y,
          l: 0.5,
          m: 0.5,
          fa: false,
          d: () => {
            ctx.fillStyle = '#1a0b10';
            ctx.strokeStyle = '#ffb020';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, 10, 0, TAU);
            ctx.fill();
            ctx.stroke();
          },
          u: v =>
            fx1(v, v => {
              explode(v.x, v.y, 90, S.dmg * 4);
              for (let i = 0; i < 6; i++) {
                const a = (i * TAU) / 6,
                  d = rnd(70, 110),
                  L = 0.15 + i * 0.06;
                fxv({
                  x: v.x + Math.cos(a) * d,
                  y: v.y + Math.sin(a) * d,
                  l: L,
                  m: L,
                  d: () => {
                    ctx.fillStyle = '#ffb020';
                    ctx.beginPath();
                    ctx.arc(0, 0, 4, 0, TAU);
                    ctx.fill();
                  },
                  u: q => fx1(q, q => explode(q.x, q.y, 50, S.dmg * 1.5))
                });
              }
            })
        });
      }
    }
  ],
  e_phalanx: [
    3.5,
    () => {
      const a = P.a,
        px = -Math.sin(a),
        py = Math.cos(a);
      for (let i = -3; i <= 3; i++)
        B.push({
          x: P.x + px * i * 28,
          y: P.y + py * i * 28,
          vx: Math.cos(a) * S.spd * 1.2,
          vy: Math.sin(a) * S.spd * 1.2,
          l: 1.3,
          p: 99,
          rc: 0,
          h: [],
          dm: 3.5,
          r: 8,
          jv: true
        });
      fxv({
        l: 0.3,
        m: 0.3,
        a,
        d: (v, k) => {
          onP(v);
          ctx.rotate(v.a);
          ctx.strokeStyle = `rgba(255,211,107,${1 - k})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(10, -90);
          ctx.lineTo(10, 90);
          ctx.stroke();
          ctx.fillStyle = `rgba(255,211,107,${0.5 * (1 - k)})`;
          for (let i = -3; i <= 3; i++) {
            pth([
              [14, i * 28 - 6],
              [50 + k * 40, i * 28],
              [14, i * 28 + 6]
            ]);
            ctx.fill();
          }
        }
      });
    }
  ],
  e_bloodfield: [
    4,
    () => {
      fxv({
        l: 2,
        m: 2,
        fa: false,
        B: Array.from({ length: 24 }, () => [R() * TAU, rnd(60, 210)]),
        d: (v, k) => {
          onP(v);
          const al = Math.min(1, k * 6, v.l * 2);
          ctx.globalAlpha = al;
          ctx.fillStyle = 'rgba(90,0,14,.22)';
          ctx.beginPath();
          ctx.arc(0, 0, 210, 0, TAU);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,35,64,.7)';
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 8]);
          ctx.lineDashOffset = time * 40;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = RED;
          for (const [a, d] of v.B) {
            const r = d * (1 - ((k * 2 + a) % 1));
            ctx.beginPath();
            ctx.arc(Math.cos(a + k * 2) * r, Math.sin(a + k * 2) * r, 3, 0, TAU);
            ctx.fill();
          }
        },
        u: (v, dt) => {
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 > 0) return;
          v.t2 = 0.25;
          let n = 0;
          for (const e of alive(210)) {
            hitE(e, S.dmg * 1.6, true);
            n++;
          }
          P.hp = Math.min(P.mhp, P.hp + Math.min(4, n * 0.5));
        }
      });
    }
  ],
  e_crack: [
    3,
    () => {
      const r = 190;
      hitR(P.x, P.y, r, S.dmg * 3);
      for (const e of alive(r))
        if (e.type !== 'boss') {
          const dx = e.x - P.x,
            dy = e.y - P.y,
            d = hyp(dx, dy) || 1;
          e.vx += (dx / d) * 700;
          e.vy += (dy / d) * 700;
        }
      sfx('lance');
      fxv({
        l: 0.35,
        m: 0.35,
        C: crk(r, 10, R() * TAU),
        d: (v, k) => {
          onP(v);
          ctx.strokeStyle = `rgba(246,241,238,${1 - k})`;
          ctx.lineWidth = 2;
          for (const c of v.C) {
            pth(c);
            ctx.stroke();
          }
          ctx.lineWidth = 5 * (1 - k) + 1;
          ctx.beginPath();
          ctx.arc(0, 0, r * Math.min(1, k * 3), 0, TAU);
          ctx.stroke();
        }
      });
    }
  ],
  e_clover: [
    4,
    () => {
      const T = alive(900).filter(e => e.type !== 'boss' && e.hp < e.mhp * 0.2);
      for (const e of T) {
        fxv({
          x: e.x,
          y: e.y,
          l: 0.4,
          m: 0.4,
          d: (v, k) => {
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = `rgba(255,211,107,${1 - k})`;
            ctx.lineWidth = 4;
            ctx.beginPath();
            zig(0, -300, 0, 0, 6, 14);
            ctx.stroke();
          }
        });
        hitE(e, e.hp + 1, true);
      }
      fxv({
        l: 0.8,
        m: 0.8,
        d: (v, k) => {
          onP(v);
          ctx.translate(0, -80);
          ctx.rotate(k * 2);
          ctx.fillStyle = `rgba(143,224,31,${1 - k})`;
          for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.rotate((i * Math.PI) / 2);
            ctx.beginPath();
            ctx.arc(-7, -12, 9, 0, TAU);
            ctx.arc(7, -12, 9, 0, TAU);
            ctx.fill();
            ctx.restore();
          }
        }
      });
    }
  ],
  e_barrage: [
    4,
    () => {
      const a = P.a;
      for (let i = 1; i <= 8; i++)
        AR.push({
          x: cl(P.x + Math.cos(a) * (120 + i * 80) + rnd(-30, 30), 40, WW - 40),
          y: cl(P.y + Math.sin(a) * (120 + i * 80) + rnd(-30, 30), 40, WH - 40),
          t: 0.5 + i * 0.12,
          m: 0.5 + i * 0.12,
          r: 85,
          d: S.dmg * 4,
          big: true
        });
    }
  ],
  e_return: [
    3,
    () => {
      fxv({
        l: 1.2,
        m: 1.2,
        a: P.a,
        fa: false,
        d: (v, k) => {
          const r = Math.sin(k * Math.PI) * 380;
          onP(v);
          ctx.translate(Math.cos(v.a) * r, Math.sin(v.a) * r);
          ctx.rotate(time * 18);
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(0, 0, 26, 0, 4);
          ctx.stroke();
        },
        u: (v, dt) => {
          const r = Math.sin((1 - v.l / v.m) * Math.PI) * 380;
          v.t2 = (v.t2 || 0) - dt;
          if (v.t2 <= 0) {
            v.t2 = 0.12;
            hitR(P.x + Math.cos(v.a) * r, P.y + Math.sin(v.a) * r, 40, S.dmg * 2);
          }
        }
      });
    }
  ]
};

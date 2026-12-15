/* ---------- BOUCLE ---------- */
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  try {
    tick(now);
  } catch (err) {
    console.error(err);
  }
}
let slowT = 0,
  slowTold = false;
function tick(now) {
  const rdt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (st === 'play') {
    if (hitstop > 0) hitstop -= rdt;
    else {
      tscale += (1 - tscale) * Math.min(1, rdt * 2.2);
      const h0 = P.hp;
      update(rdt * tscale * DB.speed);
      if (wave > 15 && P.hp > h0 && !P.dead && !P.fh) P.hp = h0 + (P.hp - h0) * healMul();
      P.fh = 0;
    }
  } else if (st === 'demo') {
    update(rdt);
    demoTick();
  } else if (st === 'dying') {
    update(rdt * 0.25);
    deadT -= rdt;
    if (deadT <= 0) over();
  } else if (st === 'title') idle(rdt);
  if (st !== 'pause' && st !== 'lvl') {
    const lx = st === 'title' ? P.x : P.x + Math.cos(P.a) * 40,
      ly = st === 'title' ? P.y - (H * 0.3) / Z : P.y + Math.sin(P.a) * 40,
      k = Math.min(1, rdt * 5);
    cam.x += (lx - cam.x) * k;
    cam.y += (ly - cam.y) * k;
  }
  zp *= Math.exp(-rdt * 2.5);
  shake *= Math.exp(-rdt * 9);
  flash = Math.max(0, flash - rdt * 2.2);
  if (ac) {
    const t = ac.currentTime;
    while (kq.length && kq[0] <= t) {
      kq.shift();
      pulse = 1;
      beatQ = true;
    }
  } else if (st === 'play' && (beatT += rdt) > 0.469) {
    beatT = 0;
    pulse = 1;
    beatQ = true;
  }
  pulse *= Math.exp(-rdt * 7);
  procN = 0;
  if (st === 'play' && (autoT += rdt) > 15) {
    autoT = 0;
    saveRun();
  }
  fpsN++;
  fpsT += rdt;
  if (fpsT >= 0.5) {
    fps = Math.round(fpsN / fpsT);
    fpsN = 0;
    fpsT = 0;
    {
      const f = $('fps');
      f.hidden = !PF.opt.fps;
      if (PF.opt.fps) f.textContent = fps + ' FPS';
    }
    if (st === 'play' && !LQ && !slowTold) {
      slowT = fps < 32 ? slowT + 0.5 : 0;
      if (slowT > 4) {
        slowTold = true;
        LQ = true;
        resize();
        banner('QUALITÉ AUTO', 'Mode basse qualité activé');
      }
    }
    if ($('dbg').classList.contains('on')) dbgStats();
  }
  render();
  hud();
}
LQ = !!PF.opt.lq;
if (LQ) resize();
syncQuests();
saveProf();
refreshTitle();
requestAnimationFrame(frame);

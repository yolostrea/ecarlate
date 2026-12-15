/* ---------- INPUT ---------- */
const keys = {};
let mx = 0,
  my = 0,
  mouseUsed = false,
  touchMode = false;
const joy = { id: null, ox: 0, oy: 0, x: 0, y: 0 };
function setTouch(on) {
  touchMode = on;
  document.body.classList.toggle('touch', on);
}
if (matchMedia('(pointer:coarse)').matches) setTouch(true);
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') {
    if (e.code === 'Enter' && e.target.id === 'dw') ACT.wave();
    return;
  }
  if (e.code === 'Backquote' || e.code === 'F2') {
    if (!devOK()) return;
    $('dbg').classList.toggle('on');
    dbgTabs();
    dbgList();
    e.preventDefault();
    return;
  }
  keys[e.code] = true;
  if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
    if (st === 'play') dash();
    e.preventDefault();
  }
  if (st === 'demo' && (e.code === 'Escape' || e.code === 'Backspace')) {
    endDemo();
    return;
  }
  if (e.code === 'Escape' && $('menu').classList.contains('on')) {
    toTitle();
    return;
  }
  if (e.code === 'KeyP' || e.code === 'Escape') {
    if (st === 'play') pause(true);
    else if (st === 'pause') pause(false);
  }
  if (e.code === 'KeyM') toggleMute();
  if (st === 'lvl') {
    const m = /^(?:Digit|Numpad)([123])$/.exec(e.code);
    if (m) pick(+m[1] - 1);
    else if (e.code === 'KeyR' && RRL > 0) {
      RRL--;
      openLvl();
    } else if (e.code === 'KeyB' && BANN > 0) {
      BANM = !BANM;
      banUI();
    }
  }
  if ((st === 'title' || st === 'over') && (e.code === 'Enter' || e.code === 'KeyR'))
    st === 'over' && DEF ? startDef(DEF.id) : st === 'over' && DAILY ? startDaily() : start();
});
addEventListener('keyup', e => {
  keys[e.code] = false;
});
addEventListener('blur', () => {
  for (const k in keys) keys[k] = false;
  joy.id = null;
  if (st === 'play') pause(true);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (st === 'play') pause(true);
    else saveRun();
  }
});
addEventListener('pagehide', () => saveRun());
cv.addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse') {
    mx = e.clientX;
    my = e.clientY;
    mouseUsed = true;
    if (touchMode) setTouch(false);
  }
  if (e.pointerId === joy.id) {
    joy.x = e.clientX;
    joy.y = e.clientY;
  }
});
cv.addEventListener('pointerdown', e => {
  if (DB.where === 'click' && $('dbg').classList.contains('on') && (st === 'play' || st === 'pause')) {
    const z = Z * (1 + zp);
    admSpawn(DB.sel, DB.n, 'click', (e.clientX - W / 2) / z + cam.x, (e.clientY - H / 2) / z + cam.y);
    e.preventDefault();
    e.stopImmediatePropagation();
    return;
  }
  if (e.pointerType !== 'mouse') {
    if (!touchMode) setTouch(true);
    if (st !== 'play') return;
    if (e.clientX < W * 0.55 && joy.id === null) {
      joy.id = e.pointerId;
      joy.ox = joy.x = e.clientX;
      joy.oy = joy.y = e.clientY;
    } else dash();
  } else {
    mx = e.clientX;
    my = e.clientY;
    mouseUsed = true;
    if (st === 'play' && e.button === 2) dash();
  }
});
const pup = e => {
  if (e.pointerId === joy.id) joy.id = null;
};
cv.addEventListener('pointerup', pup);
cv.addEventListener('pointercancel', pup);
cv.addEventListener('contextmenu', e => e.preventDefault());
$('mdash').addEventListener('pointerdown', e => {
  e.preventDefault();
  if (st === 'play') dash();
});
function inputVec() {
  let x = 0,
    y = 0;
  if (keys.KeyW || keys.ArrowUp) y--;
  if (keys.KeyS || keys.ArrowDown) y++;
  if (keys.KeyA || keys.ArrowLeft) x--;
  if (keys.KeyD || keys.ArrowRight) x++;
  if (joy.id !== null) {
    const dx = joy.x - joy.ox,
      dy = joy.y - joy.oy,
      d = hyp(dx, dy);
    if (d > 6) {
      const m = Math.min(1, d / 55);
      x = (dx / d) * m;
      y = (dy / d) * m;
    }
  }
  const d = hyp(x, y);
  if (d > 1) {
    x /= d;
    y /= d;
  }
  return [x, y];
}

/* ---------- HUD ---------- */
const hc = {};
function setT(id, v) {
  if (hc[id] !== v) {
    hc[id] = v;
    $(id).textContent = v;
  }
}
function setW(id, p) {
  p = Math.round(cl(p, 0, 100) * 10) / 10;
  if (hc[id] !== p) {
    hc[id] = p;
    $(id).style.width = p + '%';
  }
}
function hud() {
  if (st === 'title') return;
  setT('hs', fmt(score));
  const m = Math.min(5, 1 + Math.floor(combo / 8) * 0.25);
  setT('hc', combo > 1 ? `${combo} combo` + (m > 1 ? ` · ×${String(m).replace('.', ',')}` : '') : '');
  setT(
    'hw',
    'VAGUE ' +
      wave +
      (wave >= 20 ? ' · APOCALYPSE' : wave >= 15 ? ' · CAUCHEMAR' : wave >= 10 ? ' · ENFER' : '') +
      (DB.wavelock ? ' · GELÉE' : '')
  );
  setT('hb', 'RECORD ' + fmt(Math.max(best, score)));
  setW('hpf', (P.hp / P.mhp) * 100);
  const lo = P.hp < P.mhp * 0.3;
  if (hc.lo !== lo) {
    hc.lo = lo;
    document.querySelector('.hp').classList.toggle('low', lo);
  }
  setT('hpt', Math.ceil(P.hp) + ' / ' + P.mhp);
  setW('xpf', (xp / need) * 100);
  setT('lv', 'NIV ' + lvl + (DB.lvlock ? ' · GELÉ' : ''));
  setW('wf', boss ? 100 : (waveT / WAVE_T) * 100);
  const rd = P.dcd <= 0 || P.chg > 0;
  if (hc.d !== rd) {
    hc.d = rd;
    $('dsh').classList.toggle('on', rd);
    $('dsh').textContent = rd ? 'DASH PRÊT' : 'DASH…';
  }
  const hb = boss ? boss.bk : '';
  if (hc.b !== hb) {
    hc.b = hb;
    $('boss').hidden = !hb;
    if (hb) $('boss').querySelector('span').textContent = BOSSK[hb].n;
  }
  if (boss) {
    const BB = E.filter(o => o.type === 'boss' && !o.dead),
      v =
        BB.length > 1
          ? (BB.reduce((a, o) => a + Math.max(0, o.hp), 0) / BB.reduce((a, o) => a + o.mhp, 0)) * 100
          : (Math.max(0, boss.hp) / boss.mhp) * 100;
    bLag = bLag > v ? bLag + (v - bLag) * 0.035 : v;
    setW('bf', v);
    setW('bl', bLag);
  }
}

function show(id) {
  if (id) $('banner').classList.remove('go');
  for (const s of document.querySelectorAll('.ov')) s.classList.toggle('on', s.id === id);
  document.body.classList.toggle('ing', !id || id === 'lvl');
}
function banner(t, s) {
  $('bt').textContent = t;
  $('bs').textContent = s || '';
  const b = $('banner');
  b.classList.remove('go');
  void b.offsetWidth;
  b.classList.add('go');
}
function start() {
  DEF = null;
  DAILY = null;
  MOD = modsOf(PF.mods);
  evT = 35;
  SANC = null;
  TUT = PF.tuto ? null : { i: 0, t: 1.2 };
  DMG = {};
  KBY = '';
  SRC = 'Pouvoirs';
  initAudio();
  reset();
  clearRun();
  runCls = CLM[PF.cls] ? PF.cls : 'pilote';
  runSkin = SKN[PF.skin] ? PF.skin : 'ecarlate';
  RS = newRS();
  TK = Object.assign({}, CLM[runCls].start);
  rebuild();
  P.hp = P.mhp;
  for (const k in TK) PF.seen.p[k] = 1;
  hudPowers();
  st = 'play';
  show(null);
  setMuffle(false);
  musicI = 0;
  banner('VAGUE 1', CLM[runCls].n);
}
function pause(on) {
  $('padm').hidden = !devOK();
  if (on) {
    saveRun();
    $('pgive').dataset.ok = '';
    $('pgive').textContent = 'ABANDONNER';
  }
  if (on)
    $('pl').innerHTML =
      MEGA.filter(v => EV[v.id])
        .map(v => `<span class="ev"><i>${ic('mega', 'sm mg')} ${v.n} <b>MÉGA</b></i><small>${SDS(v)}</small></span>`)
        .join('') +
        EVO.filter(v => EV[v.id])
          .map(v => `<span class="ev"><i>${ic('x', 'sm crown')} ${v.n} <b>ÉVO</b></i><small>${SDS(v)}</small></span>`)
          .join('') +
        UP.filter(u => TK[u.id])
          .map(u => `<span><i>${ic(u.id, 'sm')} ${u.n} <b>${TK[u.id]}/${u.max}</b></i><small>${u.d}</small></span>`)
          .join('') || '<span>Aucun pouvoir pour l’instant</span>';
  st = on ? 'pause' : 'play';
  show(on ? 'pause' : null);
  setMuffle(on);
  if (on) joy.id = null;
}
function over() {
  if (DEF) {
    defEnd(false);
    return;
  }
  $('otitle').textContent = DAILY ? 'DÉFI DU JOUR' : 'ÉTEINT';
  $('odmg').innerHTML = dmgHTML();
  st = 'over';
  const rec = score > best && score > 0;
  if (rec) {
    best = score;
    store.set('ecarlate_best', best);
  }
  const fr = finishRun();
  $('ostats').innerHTML = [
    ['Score', fmt(score)],
    ['Vague', wave],
    ['Niveau', lvl],
    ['Éliminations', fmt(kills)],
    ['Combo max', '×' + maxCombo],
    ['Temps', mmss(time)]
  ]
    .map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`)
    .join('');
  $('oearn').innerHTML =
    fr.br
      .filter(b => b[1] > 0)
      .map(b => `<div class="sl2"><span>${b[0]}</span><b>+${fmt(b[1])}</b></div>`)
      .join('') +
    `<div class="sl2"><span class="tot">Fragments gagnés</span><span class="tot"><i class="fa-solid fa-gem" style="color:var(--red)"></i> ${fmt(fr.tot)}</span></div>` +
    fr.na.map(a => `<div class="ach"><i class="fa-solid fa-trophy"></i> Succès : ${a[1]} (+${a[4]})</div>`).join('') +
    (fr.qd
      ? `<div class="ach"><i class="fa-solid fa-scroll"></i> ${fr.qd} quête(s) terminée(s) : récompense à récupérer au menu</div>`
      : '');
  $('orec').hidden = !rec;
  $('trec').textContent = best ? 'Record : ' + fmt(best) : '';
  show('over');
}

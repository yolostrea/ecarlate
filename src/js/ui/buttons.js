$('rrb').addEventListener('click', () => {
  if (st === 'lvl' && RRL > 0) {
    RRL--;
    openLvl();
  }
});
$('banb').addEventListener('click', () => {
  if (st === 'lvl' && BANN > 0) {
    BANM = !BANM;
    banUI();
  }
});
$('demo').addEventListener('click', e => {
  const t = e.target.closest('[data-dl],[data-dx]');
  if (!t || !DEMO) return;
  if (t.dataset.dx) {
    endDemo();
    return;
  }
  const u = UP.find(x => x.id === DEMO.id);
  DEMO.lv = cl(DEMO.lv + +t.dataset.dl, 1, u.max);
  TK = { [DEMO.id]: DEMO.lv };
  rebuild();
  demoUI();
});
$('play').addEventListener('click', start);
$('bmods').addEventListener('click', () => openMenu('mods'));
$('again').addEventListener('click', () => (DEF ? startDef(DEF.id) : DAILY ? startDaily() : start()));
$('omenu').addEventListener('click', toTitle);
$('cont').addEventListener('click', resumeRun);
$('pquit').addEventListener('click', () => {
  saveRun();
  toTitle();
});
$('pgive').addEventListener('click', e => {
  const b = e.currentTarget;
  if (b.dataset.ok) {
    b.dataset.ok = '';
    b.textContent = 'ABANDONNER';
    P.dead = true;
    show(null);
    over();
  } else {
    b.dataset.ok = 1;
    b.textContent = 'CONFIRMER ?';
  }
});
$('resume').addEventListener('click', () => pause(false));
$('pbtn').addEventListener('click', e => {
  e.currentTarget.blur();
  if (st === 'play') pause(true);
});
$('padm').addEventListener('click', () => {
  $('dbg').classList.add('on');
  dbgTabs();
  dbgList();
});
document.querySelectorAll('.snd').forEach(b => b.addEventListener('click', toggleMute));
syncSnd();
$('trec').textContent = best ? 'Record : ' + fmt(best) : '';

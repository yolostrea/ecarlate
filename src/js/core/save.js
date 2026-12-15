/* sauvegarde de partie */
function saveRun() {
  if (DEF) return;
  if (!P || P.dead || !(st === 'play' || st === 'pause' || st === 'lvl')) return;
  store.set('ecarlate_run', {
    v: 1,
    cls: runCls,
    skin: runSkin,
    wave,
    score,
    lvl,
    xp,
    need,
    kills,
    time,
    TK,
    EV,
    hp: P.hp,
    maxCombo,
    pend,
    RRL,
    BANS,
    BANN,
    RS,
    mods: MOD,
    daily: DAILY ? DAILY.dk : null,
    bw: !!boss || MK.some(m => m.type === 'boss')
  });
}
const loadRun = () => store.get('ecarlate_run', null);
function clearRun() {
  try {
    localStorage.removeItem('ecarlate_run');
  } catch (e) {}
}
function resumeRun() {
  const r = loadRun();
  if (!r) return;
  initAudio();
  reset();
  runCls = r.cls || 'pilote';
  runSkin = r.skin || PF.skin;
  RS = Object.assign(newRS(), r.RS);
  wave = r.wave;
  score = r.score;
  lvl = r.lvl;
  xp = r.xp;
  need = r.need;
  kills = r.kills;
  time = r.time;
  maxCombo = r.maxCombo || 0;
  TK = r.TK || {};
  EV = r.EV || {};
  MOD = r.mods || {};
  DAILY = r.daily && r.daily === dayKey() ? dailyCfg() : null;
  DMG = {};
  KBY = '';
  rebuild();
  P.hp = Math.max(1, Math.min(P.mhp, r.hp));
  pend = r.pend || 0;
  RRL = r.RRL === undefined ? 1 : r.RRL;
  BANS = r.BANS || [];
  BANN = r.BANN === undefined ? 2 : r.BANN;
  if (r.bw) spawnBossMark();
  hudPowers();
  st = 'play';
  show(null);
  setMuffle(false);
  musicI = Math.min(4, Math.floor((wave - 1) / 2));
  banner('REPRISE', 'Vague ' + wave + ' · ' + CLM[runCls].n);
}
function toTitle() {
  DEF = null;
  DAILY = null;
  MOD = {};
  TUT = null;
  SANC = null;
  $('tip').classList.remove('on');
  st = 'title';
  reset();
  show('title');
  setMuffle(true);
  refreshTitle();
}

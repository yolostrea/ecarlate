/* quêtes : type, objectif, récompense, texte, max ? */
const QD = [
  ['kills', 250, 40, 'Élimine 250 ennemis'],
  ['kills', 500, 60, 'Élimine 500 ennemis'],
  ['wave', 6, 40, 'Atteins la vague 6', 1],
  ['wave', 9, 70, 'Atteins la vague 9', 1],
  ['boss', 1, 60, 'Abats un boss'],
  ['elites', 15, 50, 'Abats 15 élites'],
  ['evos', 1, 50, 'Débloque une évolution'],
  ['combo', 40, 40, 'Fais un combo ×40', 1],
  ['dashes', 40, 30, 'Dash 40 fois'],
  ['score', 20000, 40, 'Marque 20 000 points en une partie', 1],
  ['runs', 3, 40, 'Joue 3 parties'],
  ['shards', 400, 30, 'Ramasse 400 éclats d’XP'],
  ['time', 600, 50, 'Joue 10 minutes au total']
];
const QW = [
  ['kills', 4000, 250, 'Élimine 4 000 ennemis'],
  ['wave', 15, 300, 'Atteins la vague 15', 1],
  ['boss', 6, 300, 'Abats 6 boss'],
  ['elites', 150, 250, 'Abats 150 élites'],
  ['evos', 8, 250, 'Débloque 8 évolutions'],
  ['megas', 1, 400, 'Débloque une méga-évolution'],
  ['combo', 120, 250, 'Fais un combo ×120', 1],
  ['runs', 15, 200, 'Joue 15 parties'],
  ['score', 250000, 300, 'Marque 250 000 points en une partie', 1],
  ['time', 3600, 250, 'Joue 1 h au total']
];
const defProf = () => ({
  pts: 0,
  cls: 'pilote',
  skin: 'ecarlate',
  own: { cls: ['pilote'], skin: ['ecarlate'] },
  ach: {},
  st: {
    runs: 0,
    kills: 0,
    boss: 0,
    elites: 0,
    bestWave: 0,
    bestScore: 0,
    time: 0,
    evos: 0,
    megas: 0,
    dashes: 0,
    shards: 0,
    maxCombo: 0,
    maxLvl: 0,
    quests: 0,
    bossK: {}
  },
  seen: { p: {}, e: {}, m: {}, en: {}, b: {} },
  q: { d: null, w: null },
  opt: { shake: 1, dmgTxt: 1, bloom: 1, vib: 1, lq: 0, fps: 0, fxa: 1, music: 0.5, sfx: 0.55 },
  last: ''
});
let PF = (() => {
  const d = defProf(),
    o = store.get('ecarlate_profile', {}) || {};
  const r = Object.assign(d, o);
  for (const k of ['own', 'st', 'seen', 'q', 'opt']) r[k] = Object.assign(defProf()[k], o[k] || {});
  for (const k of ['p', 'e', 'm', 'en', 'b']) r.seen[k] = r.seen[k] || {};
  r.st.bossK = r.st.bossK || {};
  return r;
})();
const saveProf = () => store.set('ecarlate_profile', PF);
const newRS = () => ({ kills: 0, boss: 0, elites: 0, evos: 0, megas: 0, dashes: 0, shards: 0 });
let RS = newRS(),
  runCls = 'pilote',
  runSkin = 'ecarlate',
  autoT = 0;
const IDXN = () => UP.length + EVO.length + MEGA.length + Object.keys(ENN).length + BKO.length;
function idxC() {
  const s = PF.seen,
    c = (o, L) => L.filter(k => o[k]).length;
  return {
    p: c(
      s.p,
      UP.map(u => u.id)
    ),
    e: c(
      s.e,
      EVO.map(v => v.id)
    ),
    m: c(
      s.m,
      MEGA.map(v => v.id)
    ),
    en: c(s.en, Object.keys(ENN)),
    b: c(s.b, BKO)
  };
}
function idxPct() {
  const c = idxC();
  return Math.min(100, Math.floor(((c.p + c.e + c.m + c.en + c.b) / IDXN()) * 100));
}
const hs = t => {
  let h = 2166136261;
  for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return h;
};
const dayKey = () => {
  const d = new Date();
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
};
const weekKey = () => {
  const d = new Date(),
    t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  t.setUTCDate(t.getUTCDate() + 3 - ((t.getUTCDay() + 6) % 7));
  const f = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
  return t.getUTCFullYear() + '-S' + (1 + Math.round(((t - f) / 864e5 - 3 + ((f.getUTCDay() + 6) % 7)) / 7));
};
function genQ(pool, key) {
  const r = rng(hs(key)),
    ids = [...pool.keys()],
    l = [];
  while (l.length < 3 && ids.length) {
    const i = ids.splice((r() * ids.length) | 0, 1)[0];
    if (l.some(q => pool[q.i][0] === pool[i][0])) continue;
    l.push({ i, p: 0, c: 0 });
  }
  return { k: key, l };
}
function syncQuests() {
  const dk = dayKey(),
    wk = weekKey();
  if (!PF.q.d || PF.q.d.k !== dk) PF.q.d = genQ(QD, dk);
  if (!PF.q.w || PF.q.w.k !== wk) PF.q.w = genQ(QW, wk);
}
const qReady = () => {
  syncQuests();
  let n = 0;
  for (const [g, pool] of [
    [PF.q.d, QD],
    [PF.q.w, QW]
  ])
    for (const q of g.l) if (!q.c && q.p >= pool[q.i][1]) n++;
  return n;
};
function checkAch() {
  const n = [];
  for (const a of ACH) {
    if (PF.ach[a[0]] || !a[3](PF)) continue;
    PF.ach[a[0]] = Date.now();
    PF.pts += a[4];
    if (a[5] && !PF.own.skin.includes(a[5])) PF.own.skin.push(a[5]);
    n.push(a);
  }
  saveProf();
  return n;
}
function finishRun() {
  const s = PF.st,
    R2 = { ...RS, wave, score, time, combo: maxCombo, lvl, runs: 1 };
  s.runs++;
  s.kills += RS.kills;
  s.boss += RS.boss;
  s.elites += RS.elites;
  s.evos += RS.evos;
  s.megas += RS.megas;
  s.dashes += RS.dashes;
  s.shards += RS.shards;
  s.time += time;
  s.bestWave = Math.max(s.bestWave, wave);
  s.bestScore = Math.max(s.bestScore, score);
  s.maxCombo = Math.max(s.maxCombo, maxCombo);
  s.maxLvl = Math.max(s.maxLvl, lvl);
  syncQuests();
  let qd = 0;
  for (const [g, pool] of [
    [PF.q.d, QD],
    [PF.q.w, QW]
  ])
    for (const q of g.l) {
      if (q.c) continue;
      const Q = pool[q.i],
        v = R2[Q[0]] || 0,
        was = q.p >= Q[1];
      q.p = Math.min(Q[1], Q[4] ? Math.max(q.p, v) : q.p + v);
      if (!was && q.p >= Q[1]) qd++;
    }
  const br = [
    ['Score', Math.floor(score / 400)],
    ['Vagues atteintes', wave * 6],
    ['Boss abattus', RS.boss * 30],
    ['Éliminations', Math.floor(RS.kills / 25)],
    ['Évolutions', RS.evos * 5 + RS.megas * 15]
  ];
  const dk = dayKey();
  if (PF.last !== dk) {
    br.push(['Bonus du jour', 25]);
    PF.last = dk;
  }
  if (RS.chest) br.push(['Coffres ouverts', RS.chest * 40]);
  const mm = modMul(MOD);
  if (mm > 1) br.push(['Modificateurs ×' + mm.toFixed(2), Math.round(br.reduce((a, b) => a + b[1], 0) * (mm - 1))]);
  if (DAILY) {
    const D = PF.daily || (PF.daily = {});
    if (D.dk !== DAILY.dk) {
      D.dk = DAILY.dk;
      D.best = 0;
      D.done = 0;
    }
    if (score > D.best) D.best = score;
    if (!D.done) {
      D.done = 1;
      br.push(['Défi du jour', 100 + Math.min(300, Math.floor(score / 300))]);
    }
  }
  const tot = br.reduce((a, b) => a + b[1], 0);
  PF.pts += tot;
  const na = checkAch();
  saveProf();
  clearRun();
  return { br, tot, na, qd };
}

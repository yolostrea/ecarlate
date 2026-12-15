/* ---------- ADMIN ---------- */
const DB = {
  lvlock: false,
  wavelock: false,
  god: false,
  spawn: 1,
  speed: 1,
  frozen: false,
  bloom: !!PF.opt.bloom,
  info: false,
  music: -1,
  tab: 'partie'
};
let fps = 0,
  fpsN = 0,
  fpsT = 0;
function rebuild() {
  if (!DEMO && typeof PF !== 'undefined') {
    let ch = 0;
    for (const k in TK)
      if (TK[k] && !PF.seen.p[k]) {
        PF.seen.p[k] = 1;
        ch = 1;
      }
    for (const k in EV)
      if (EV[k] && EVN[k]) {
        const g = k.startsWith('mg_') ? PF.seen.m : PF.seen.e;
        if (!g[k]) {
          g[k] = 1;
          ch = 1;
        }
      }
    if (ch) saveProf();
  }
  const ratio = P.hp / P.mhp,
    lv = TK;
  S = baseS();
  P.mhp = 100;
  {
    const c0 = CLM[runCls] || CLM.pilote;
    c0.mod();
    CP = c0.pv || {};
    if (CP.st) CP.st();
  }
  TK = {};
  for (const u of UP) {
    const n = lv[u.id] || 0;
    for (let i = 0; i < n; i++) u.f();
    if (n) TK[u.id] = n;
  }
  for (const v of EVO) if (EV[v.id]) v.f();
  for (const m of MEGA) if (EV[m.id]) m.f();
  buildProcs();
  if (MOD.fra) P.mhp = Math.max(10, Math.round(P.mhp * 0.5));
  hudPowers();
  P.hp = Math.max(1, P.mhp * ratio);
  if (!S.shield && !EV.e_blood) P.sh = false;
  LZ = LZ.filter(z => !(z.perm && !z.grid && !EV.e_anni) && !(z.grid && !EV.e_grid));
  if (!EV.e_sing) HO = HO.filter(h => !h.perm);
}
const noBoss = () => {
  E = E.filter(x => x.type !== 'boss');
  MK = MK.filter(m => m.type !== 'boss');
  boss = null;
  FG = null;
};
const BKI = {
  roi: 'chess-king',
  oeil: 'eye',
  jumA: 'moon',
  jumB: 'moon',
  oracle: 'hat-wizard',
  machine: 'gears',
  devoreur: 'worm',
  mono: 'monument',
  hydre: 'dragon',
  tisse: 'spider',
  reine: 'crown',
  neant: 'circle-half-stroke',
  chronos: 'clock',
  archange: 'feather',
  reflet: 'clone'
};
function admSpawn(sel, n, where, x0, y0) {
  const [type, bk] = sel.split(':'),
    big = type === 'boss';
  if (big) {
    if (BKO.includes(bk)) PF.seen.b[bk] = 1;
  } else PF.seen.en[type] = 1;
  saveProf();
  if (big) n = Math.min(n, 10);
  for (let i = 0; i < n; i++) {
    let x, y;
    if (where === 'click') {
      const a = R() * TAU,
        d = n > 1 ? rnd(10, 30 + n * 5) : 0;
      x = x0 + Math.cos(a) * d;
      y = y0 + Math.sin(a) * d;
    } else if (where === 'rand') {
      x = rnd(80, WW - 80);
      y = rnd(80, WH - 80);
    } else {
      const a = R() * TAU,
        d = rnd(230, 340) + (big ? 140 : 0);
      x = P.x + Math.cos(a) * d;
      y = P.y + Math.sin(a) * d;
    }
    MK.push({
      x: cl(x, 40, WW - 40),
      y: cl(y, 40, WH - 40),
      type,
      bk,
      el: DB.el && !big,
      t: big ? 0.9 : 0.35,
      m: big ? 0.9 : 0.35
    });
  }
  if (big) {
    sfx('boss');
    banner(BOSSK[bk].n, n > 1 ? '× ' + n : '');
  }
}
const ACT = {
  restart: () => start(),
  pause: () => {
    if (st === 'play') pause(true);
    else if (st === 'pause') pause(false);
  },
  kill: () => {
    for (const e of [...E]) if (!e.dead) kill(e);
  },
  clear: () => {
    EB = [];
  },
  marks: () => {
    MK = [];
  },
  go: () => {
    if (DB.where === 'click') return;
    admSpawn(DB.sel, DB.n, DB.where);
  },
  allboss: () => {
    for (const k of BKO) admSpawn('boss:' + k, 1, DB.where === 'rand' ? 'rand' : 'near');
    banner('LES 5 BOSS', 'Bonne chance');
  },
  horde: () => {
    const T = Object.keys(ENN);
    for (let i = 0; i < 40; i++) admSpawn(T[(R() * T.length) | 0], 1, DB.where === 'rand' ? 'rand' : 'near');
  },
  xprain: () => {
    for (let i = 0; i < 60; i++) {
      const a = R() * TAU,
        d = rnd(40, 260);
      SH.push({ x: P.x + Math.cos(a) * d, y: P.y + Math.sin(a) * d, vx: 0, vy: 0, v: 2, t: R() * 6 });
    }
  },
  next: () => {
    noBoss();
    waveT = WAVE_T;
  },
  'w-': () => {
    $('dw').value = Math.max(1, (+$('dw').value || 1) - 1);
  },
  'w+': () => {
    $('dw').value = Math.min(99, (+$('dw').value || 1) + 1);
  },
  wave: () => {
    const n = cl(parseInt($('dw').value) || 1, 1, 99);
    noBoss();
    EB = [];
    wave = n - 1;
    waveT = WAVE_T;
  },
  heal: () => {
    P.hp = P.mhp;
  },
  hp100: () => {
    P.mhp += 100;
    P.hp = P.mhp;
  },
  dash: () => {
    P.dcd = 0;
  },
  shield: () => {
    P.sh = true;
  },
  lv1: () => {
    lvl++;
    need = needFor(lvl);
    pend++;
  },
  lv5: () => {
    for (let i = 0; i < 5; i++) {
      lvl++;
      pend++;
    }
    need = needFor(lvl);
  },
  xp: () => {
    gain(need - xp);
  },
  score: () => {
    score += 10000;
  },
  pts: () => {
    PF.pts += 1000;
    saveProf();
    banner('+1 000 FRAGMENTS', '');
  },
  combo: () => {
    combo += 50;
    comboT = 3;
    maxCombo = Math.max(maxCombo, combo);
  },
  maxall: () => {
    for (const u of UP) TK[u.id] = u.max;
    rebuild();
    banner('TOUT AU MAX', UP.length + ' pouvoirs');
  },
  none: () => {
    TK = {};
    rebuild();
  },
  rand: () => {
    for (const u of UP) TK[u.id] = (R() * (u.max + 1)) | 0;
    rebuild();
  },
  evoall: () => {
    for (const u of UP) TK[u.id] = u.max;
    for (const v of EVO) EV[v.id] = true;
    rebuild();
    evoFx({ n: 'Les ' + EVO.length + ' évolutions' });
  },
  evonone: () => {
    for (const v of EVO) delete EV[v.id];
    rebuild();
  },
  megall: () => {
    for (const m of MEGA) EV[m.id] = true;
    rebuild();
    evoFx({ n: 'Les ' + MEGA.length + ' méga-évolutions' }, true);
  },
  meganone: () => {
    for (const m of MEGA) delete EV[m.id];
    rebuild();
  },
  god: () => {
    DB.god = !DB.god;
  },
  lvlock: () => {
    DB.lvlock = !DB.lvlock;
  },
  wavelock: () => {
    DB.wavelock = !DB.wavelock;
  },
  frozen: () => {
    DB.frozen = !DB.frozen;
  },
  nospawn: () => {
    DB.spawn = DB.spawn ? 0 : 1;
    $('dsp').value = DB.spawn;
    $('dspo').textContent = '×' + DB.spawn;
  },
  elite: () => {
    DB.el = !DB.el;
  },
  bloom: () => {
    DB.bloom = !DB.bloom;
  },
  info: () => {
    DB.info = !DB.info;
  },
  min: () => {
    $('dbg').classList.toggle('min');
  },
  close: () => {
    $('dbg').classList.remove('on', 'min');
  }
};
const FREE = [
  'pts',
  'lvlock',
  'wavelock',
  'restart',
  'close',
  'min',
  'god',
  'frozen',
  'nospawn',
  'elite',
  'bloom',
  'info',
  'pause',
  'w-',
  'w+'
];
const btn = (a, t, c = '') => `<button class="db ${c}" type="button" data-a="${a}">${t}</button>`;
const fi = n => `<i class="fa-solid fa-${n}"></i>`;
const TABS = [
  ['spawn', 'Apparitions', 'ghost'],
  ['partie', 'Partie', 'flag'],
  ['pouv', 'Pouvoirs', 'bolt'],
  ['regl', 'Réglages', 'sliders']
];
const QK = [
  ['god', 'Invincible', 'shield-heart', 'tg'],
  ['frozen', 'Geler ennemis', 'snowflake', 'tg'],
  ['lvlock', 'Geler niveaux', 'lock', 'tg'],
  ['wavelock', 'Geler vague', 'hourglass-half', 'tg'],
  ['nospawn', 'Zéro vague', 'ban', 'tg'],
  ['heal', 'Soin', 'heart-pulse', ''],
  ['kill', 'Tuer tout', 'skull', ''],
  ['clear', 'Effacer balles', 'eraser', ''],
  ['pause', 'Pause', 'pause', ''],
  ['restart', 'Relancer', 'rotate-right', '']
];
const segB = (id, k, v, t) => `<button type="button" data-${k}="${v}">${t}</button>`;
$('dbg').innerHTML =
  `<header><b>ADMIN</b><span id="dst"></span>${btn('min', fi('window-minimize'))}${btn('close', fi('xmark'))}</header>
<div class="qk">${QK.map(([a, t, i, c]) => btn(a, fi(i) + t, c)).join('')}</div>
<nav>${TABS.map(([k, t, i]) => `<button type="button" class="tb" data-tab="${k}">${fi(i)}${t}</button>`).join('')}</nav>
<div class="bd">
<section data-p="spawn"><h4>1 · Quoi</h4><div class="sg">${Object.keys(ENN)
    .map(t => `<button type="button" class="sc" data-s="${t}">${fi(ENN[t][2])}${ENN[t][0]}</button>`)
    .join('')}</div>
<div class="sg" style="margin-top:5px">${BKO.map(k => `<button type="button" class="sc bs" data-s="boss:${k}">${fi(BKI[k])}${BOSSK[k].n.split(' ')[0]}</button>`).join('')}</div>
<h4>Boss des défis</h4><div class="sg">${[
    ['roi', 'Roi'],
    ['oeil', 'Œil'],
    ['jumA', 'Sœur rouge'],
    ['jumB', 'Sœur blanche'],
    ['oracle', 'Oracle'],
    ['machine', 'Machine'],
    ['devoreur', 'Dévoreur']
  ]
    .map(([k, n]) => `<button type="button" class="sc bs" data-s="boss:${k}">${fi(BKI[k])}${n}</button>`)
    .join('')}</div>
<h4>2 · Combien</h4><div class="seg" id="dsn">${[1, 3, 5, 10, 25, 50].map(n => segB('', 'n', n, n)).join('')}</div>
<h4>3 · Où</h4><div class="seg" id="dsw">${segB('', 'w', 'near', 'Autour de moi')}${segB('', 'w', 'rand', 'Au hasard')}${segB('', 'w', 'click', 'Je clique')}</div>
<p class="hint" id="dwh"></p>
<div class="g" style="margin-top:8px">${btn('elite', 'Élites (PV ×3)', 'tg')}${btn('marks', 'Annuler en cours')}</div>
<button class="db big" type="button" data-a="go" id="dgo">FAIRE APPARAÎTRE</button>
<h4>Raccourcis</h4><div class="g">${btn('allboss', fi('skull') + ' Les 5 boss')}${btn('horde', fi('users') + ' Horde de 40')}${btn('xprain', fi('gem') + ' Pluie d’XP')}${btn('next', fi('forward') + ' Vague suivante')}</div></section>
<section data-p="partie"><h4>Vague</h4><div class="wv">${btn('w-', '−', 's')}<input id="dw" type="number" min="1" max="99" value="4">${btn('w+', '+', 's')}${btn('wave', 'Aller')}</div>
<div class="g" style="margin-top:6px">${btn('next', 'Vague suivante')}${btn('pause', 'Pause / reprendre')}</div>
<h4>Multiplicateur de dégâts</h4><div class="seg">${[1, 2, 5, 10, 100, 1000].map(v => segB('', 'dm', v, '×' + v)).join('')}</div>
<h4>Joueur</h4><div class="g">${btn('hp100', '+100 PV max')}${btn('shield', 'Bouclier')}${btn('dash', 'Recharger le dash')}${btn('heal', 'Soin complet')}</div>
<h4>Progression</h4><div class="g">${btn('xp', 'Remplir l’XP')}${btn('lv1', '+1 niveau')}${btn('lv5', '+5 niveaux')}${btn('score', '+10 000 score')}${btn('combo', '+50 combo')}${btn('pts', '+1 000 fragments')}</div></section>
<section data-p="pouv"><div class="seg" id="dpk">${segB('', 'k', 'p', 'Pouvoirs ' + UP.length)}${segB('', 'k', 'e', 'Évolutions ' + EVO.length)}${segB('', 'k', 'm', 'Méga ' + MEGA.length)}</div>
<input id="dq" type="search" placeholder="Rechercher un nom, un effet…"><div class="g" id="dpa"></div><div id="dpl"></div></section>
<section data-p="regl"><label class="sl">Vitesse du jeu <input id="dsd" type="range" min="0" max="2" step=".05" value="1"><output id="dsdo">×1</output></label>
<div class="seg" style="margin-top:6px">${[0.25, 0.5, 1, 2].map(v => segB('', 'sp', v, '×' + v)).join('')}</div>
<label class="sl">Apparitions <input id="dsp" type="range" min="0" max="5" step=".25" value="1"><output id="dspo">×1</output></label>
<label class="sl">Intensité musique <input id="dmu" type="range" min="-1" max="4" step="1" value="-1"><output id="dmuo">auto</output></label>
<h4>Affichage</h4><div class="g">${btn('info', 'Hitbox visibles', 'tg')}${btn('bloom', 'Lueur (bloom)', 'tg')}</div><div id="dinfo" class="inf"></div></section>
</div>`;
Object.assign(DB, { dm: 1, tab: 'spawn', sel: 'dard', n: 5, where: 'near', el: false, pk: 'p' });
function dbgTabs() {
  document.querySelectorAll('#dbg .tb').forEach(b => b.classList.toggle('on', b.dataset.tab === DB.tab));
  document.querySelectorAll('#dbg section').forEach(x => x.classList.toggle('on', x.dataset.p === DB.tab));
  dbgStats();
}
function dbgList() {
  if (!$('dbg').classList.contains('on')) return;
  document.querySelectorAll('#dbg [data-s]').forEach(b => b.classList.toggle('on', b.dataset.s === DB.sel));
  document.querySelectorAll('#dbg [data-n]').forEach(b => b.classList.toggle('on', +b.dataset.n === DB.n));
  document.querySelectorAll('#dbg [data-w]').forEach(b => b.classList.toggle('on', b.dataset.w === DB.where));
  document.querySelectorAll('#dbg [data-k]').forEach(b => b.classList.toggle('on', b.dataset.k === DB.pk));
  document.querySelectorAll('#dbg [data-dm]').forEach(b => b.classList.toggle('on', +b.dataset.dm === DB.dm));
  document.querySelectorAll('#dbg [data-sp]').forEach(b => b.classList.toggle('on', +b.dataset.sp === DB.speed));
  const [type, bk] = DB.sel.split(':'),
    nm = type === 'boss' ? BOSSK[bk].n : ENN[type][0],
    nb = type === 'boss' ? Math.min(DB.n, 10) : DB.n,
    go = $('dgo');
  go.classList.toggle('wait', DB.where === 'click');
  go.textContent = DB.where === 'click' ? 'CLIQUE SUR LA CARTE' : 'FAIRE APPARAÎTRE ' + nb + ' × ' + nm.toUpperCase();
  $('dwh').textContent =
    DB.where === 'click'
      ? 'Chaque clic sur l’arène fait apparaître ' +
        nb +
        ' × ' +
        nm +
        '. Sur téléphone, réduis le panneau (bouton –) pour toucher la carte.'
      : type === 'boss'
        ? 'Boss : 10 au maximum à la fois.'
        : '';
  const q = ($('dq').value || '').toLowerCase(),
    has = s => !q || s.toLowerCase().includes(q);
  $('dpa').innerHTML =
    DB.pk === 'p'
      ? btn('maxall', 'Tout au max') + btn('none', 'Tout retirer') + btn('rand', 'Aléatoire')
      : DB.pk === 'e'
        ? btn('evoall', 'Toutes (+ pouvoirs max)') + btn('evonone', 'Aucune')
        : btn('megall', 'Toutes les méga') + btn('meganone', 'Aucune');
  $('dpl').innerHTML =
    DB.pk === 'p'
      ? UP.filter(u => has(u.n + ' ' + u.d))
          .map(u => {
            const n = TK[u.id] || 0;
            return `<div class="pr${n >= u.max ? ' mx' : ''}"><span>${ic(u.id, 'sm')} ${u.n}</span>${btn('lv:' + u.id + ':-1', '−', 's')}<b>${n}/${u.max}</b>${btn('lv:' + u.id + ':1', '+', 's')}${btn('lv:' + u.id + ':max', 'max', 's')}<small class="pd">${u.d}</small></div>`;
          })
          .join('')
      : DB.pk === 'e'
        ? EVO.filter(v => has(v.n + ' ' + SDS(v) + ' ' + v.req.map(r => UPN[r]).join(' ')))
            .map(
              v =>
                `<button type="button" class="db ev${EV[v.id] ? ' on' : ''}" data-a="ev:${v.id}"><b>${v.n}</b><em class="ds">${SDS(v)}</em><small>${v.req.map(r => ic(r, 'sm') + ' ' + UPN[r]).join(' + ')}</small></button>`
            )
            .join('')
        : MEGA.filter(m => has(m.n + ' ' + SDS(m) + ' ' + m.req2.map(r => EVN[r].n).join(' ')))
            .map(
              m =>
                `<button type="button" class="db ev${EV[m.id] ? ' on' : ''}" data-a="ev:${m.id}"><b>${ic('mega', 'sm mg')} ${m.n}</b><em class="ds">${SDS(m)}</em><small>${m.req2.map(r => EVN[r].n).join(' + ')}</small></button>`
            )
            .join('');
  const on = {
    lvlock: DB.lvlock,
    wavelock: DB.wavelock,
    god: DB.god,
    frozen: DB.frozen,
    nospawn: DB.spawn === 0,
    bloom: DB.bloom,
    info: DB.info,
    elite: DB.el
  };
  document.querySelectorAll('#dbg .tg').forEach(b => b.classList.toggle('on', !!on[b.dataset.a]));
}
function dbgStats() {
  $('dst').textContent =
    `${fps} img/s · ${DB.dm > 1 ? 'dégâts ×' + DB.dm + ' · ' : ''}${{ play: 'en jeu', lvl: 'choix', pause: 'pause', title: 'menu', over: 'terminé', dying: 'mort' }[st]} · ² ou F2`;
  if (DB.tab === 'regl')
    $('dinfo').innerHTML = [
      ['Ennemis', E.length],
      ['Apparitions en cours', MK.length],
      ['Tes balles', B.length],
      ['Balles ennemies', EB.length],
      ['Particules', FX.length],
      ['Vague', wave],
      ['Niveau', lvl],
      ['Temps', mmss(time)],
      ['PV', Math.ceil(P.hp) + ' / ' + P.mhp],
      ['Dégâts de base', S.dmg.toFixed(1)],
      ['Cadence', (1 / S.rate).toFixed(1) + ' tirs/s']
    ]
      .map(([k, v]) => `${k} : <b>${v}</b>`)
      .join('<br>');
}
$('dbg').addEventListener('click', e => {
  const t = e.target.closest('[data-tab]');
  if (t) {
    DB.tab = t.dataset.tab;
    $('dbg').classList.remove('min');
    dbgTabs();
    dbgList();
    return;
  }
  const sb = e.target.closest('[data-s],[data-n],[data-w],[data-k],[data-sp],[data-dm]');
  if (sb) {
    const d = sb.dataset;
    if (d.s) DB.sel = d.s;
    if (d.n) DB.n = +d.n;
    if (d.w) DB.where = d.w;
    if (d.dm) DB.dm = +d.dm;
    if (d.k) {
      DB.pk = d.k;
      $('dq').value = '';
    }
    if (d.sp) {
      DB.speed = +d.sp;
      $('dsd').value = DB.speed;
      $('dsdo').textContent = '×' + DB.speed;
    }
    dbgList();
    return;
  }
  const b = e.target.closest('[data-a]');
  if (!b) return;
  b.blur();
  const a = b.dataset.a;
  if (!FREE.includes(a) && (st === 'title' || st === 'over' || st === 'dying')) {
    banner('LANCE UNE PARTIE', '');
    return;
  }
  if (a.startsWith('lv:')) {
    const [, id, v] = a.split(':'),
      u = UP.find(x => x.id === id);
    TK[id] = cl(v === 'max' ? u.max : (TK[id] || 0) + +v, 0, u.max);
    if (!TK[id]) delete TK[id];
    rebuild();
  } else if (a.startsWith('ev:')) {
    const id = a.slice(3);
    if (EV[id]) delete EV[id];
    else EV[id] = true;
    rebuild();
    if (EV[id]) evoFx(EVN[id], id[0] === 'm');
  } else if (ACT[a]) ACT[a]();
  dbgList();
  dbgStats();
});
$('dq').addEventListener('input', dbgList);
$('dsp').addEventListener('input', e => {
  DB.spawn = +e.target.value;
  $('dspo').textContent = '×' + DB.spawn;
  dbgList();
});
$('dsd').addEventListener('input', e => {
  DB.speed = +e.target.value;
  $('dsdo').textContent = '×' + DB.speed;
  dbgList();
});
$('dmu').addEventListener('input', e => {
  DB.music = +e.target.value;
  $('dmuo').textContent = DB.music < 0 ? 'auto' : DB.music;
});

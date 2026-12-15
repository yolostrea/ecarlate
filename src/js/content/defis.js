/* ---------- DÉFIS ---------- */
const DEFS = [
  {
    id: 'roi',
    n: 'Duel royal',
    bk: 'roi',
    ic: 'chess-king',
    hp: 40000,
    cls: 'pilote',
    tk: { rate: 4, dmg: 4, multi: 2, pierce: 2, dcd: 3, dashc: 2, move: 3, hp: 2 },
    ev: [],
    r: 250,
    par: 95,
    d: 'Un escrimeur foudroyant qui pare tes balles et les renvoie. Attaque entre ses gardes.'
  },
  {
    id: 'oeil',
    n: 'Le Regard',
    bk: 'oeil',
    ic: 'eye',
    hp: 60000,
    cls: 'artil',
    tk: { mis: 5, boom: 4, orb: 3, dmg: 3, move: 3, hp: 3 },
    ev: ['e_nuke'],
    r: 300,
    par: 110,
    d: 'Ne reste pas dans son regard. Paupières fermées, il n’encaisse presque rien.'
  },
  {
    id: 'jum',
    n: 'Les Jumelles',
    bk: 'jumA',
    twin: 'jumB',
    ic: 'moon',
    hp: 6500,
    cls: 'spectre',
    tk: { dashc: 3, dcd: 4, ddmg: 4, ghost: 2, rate: 3, dmg: 3, move: 4, hp: 2 },
    ev: ['e_hyper'],
    r: 350,
    par: 100,
    d: 'Deux sœurs reliées par un fil laser : ne le traverse pas. Si l’une tombe, l’autre devient folle.'
  },
  {
    id: 'oracle',
    n: 'L’Oracle',
    bk: 'oracle',
    ic: 'hat-wizard',
    hp: 50000,
    cls: 'chrono',
    tk: { chrono: 4, rate: 3, dmg: 4, crit: 3, cdmg: 3, move: 3, hp: 2 },
    ev: ['e_judge'],
    r: 350,
    par: 110,
    d: 'Elle vise là où tu vas être : change de direction sans arrêt. Deux de ses trois reflets sont faux.'
  },
  {
    id: 'machine',
    n: 'La Machine',
    bk: 'machine',
    ic: 'gears',
    hp: 120000,
    cls: 'arsenal',
    tk: { rate: 5, multi: 4, dmg: 4, shot: 3, spiral: 3, move: 3, hp: 2 },
    ev: ['e_mini', 'e_arsenal'],
    r: 400,
    par: 120,
    d: 'Un enfer de balles calé sur le tempo de la musique. Lis les motifs, ils changent toutes les 8 mesures.'
  },
  {
    id: 'devoreur',
    n: 'Le Dévoreur',
    bk: 'devoreur',
    ic: 'worm',
    hp: 15000,
    cls: 'titan',
    tk: { hp: 5, arm: 4, thorn: 3, vamp: 4, regen: 3, dmg: 4, rate: 2, aura: 3 },
    ev: ['e_jugg', 'e_blood'],
    r: 450,
    par: 125,
    d: 'Il dévore ses larves pour guérir et grossir. Tue-les avant qu’elles l’atteignent.'
  }
];
let DEF = null;
function startDef(id) {
  const D = DEFS.find(d => d.id === id);
  if (!D) return;
  SANC = null;
  TUT = null;
  MOD = {};
  DAILY = null;
  DMG = {};
  KBY = '';
  Object.assign(DB, { god: false, dm: 1, frozen: false, speed: 1 });
  try {
    $('dsd').value = 1;
    $('dsdo').textContent = '×1';
  } catch (err) {}
  initAudio();
  reset();
  DEF = { id, t: 0, hit: 0, win: 0, wt: 0 };
  runCls = D.cls;
  runSkin = SKN[PF.skin] ? PF.skin : 'ecarlate';
  RS = newRS();
  TK = {};
  for (const k in D.tk) {
    const u = UP.find(x => x.id === k);
    if (u) TK[k] = Math.min(D.tk[k], u.max);
  }
  for (const v of D.ev) EV[v] = true;
  rebuild();
  P.hp = P.mhp;
  hudPowers();
  wave = 12;
  const cx = cl(P.x, 720, WW - 720),
    cy = cl(P.y, 720, WH - 720);
  P.x = cx;
  P.y = cy + 230;
  cam.x = P.x;
  cam.y = P.y;
  FG = { x: cx, y: cy, r: 1500, tr: 620, t: 0 };
  const pos = D.twin
    ? [
        [D.bk, cx - 230, cy - 180],
        [D.twin, cx + 230, cy - 180]
      ]
    : [[D.bk, cx, cy - 200]];
  for (const [bk, x, y] of pos) MK.push({ x, y, type: 'boss', bk, t: 2.6, m: 2.6 });
  const K = BOSSK[D.bk];
  $('bint').innerHTML = `<small>DÉFI</small><b>${D.twin ? 'LES JUMELLES' : K.n}</b><em>${K.ep}</em>`;
  const bi = $('bint');
  bi.classList.remove('go');
  void bi.offsetWidth;
  bi.classList.add('go');
  st = 'play';
  show(null);
  setMuffle(false);
  musicI = 4;
  zp = -0.14;
  sfx('boss');
}
function defEnd(win) {
  const D = DEFS.find(d => d.id === DEF.id);
  PF.def = PF.def || {};
  const Rr = PF.def[D.id] || (PF.def[D.id] = {});
  let g = 0;
  const L = [];
  if (win && !DEF.cheat) {
    const t = DEF.t;
    if (!Rr.done) {
      Rr.done = 1;
      g += D.r;
      L.push(['Première victoire', D.r]);
    }
    if (!Rr.best || t < Rr.best) Rr.best = t;
    if (t <= D.par && !Rr.fast) {
      Rr.fast = 1;
      const q = Math.round(D.r / 2);
      g += q;
      L.push(['Victoire en moins de ' + mmss(D.par), q]);
    }
    if (DEF.hit === 0 && !Rr.perf) {
      Rr.perf = 1;
      g += D.r;
      L.push(['Sans être touché', D.r]);
    }
  }
  PF.pts += g;
  saveProf();
  st = 'over';
  $('otitle').textContent = win ? 'DÉFI RÉUSSI' : 'DÉFI ÉCHOUÉ';
  $('odmg').innerHTML = dmgHTML();
  $('ostats').innerHTML = [
    ['Défi', D.n],
    ['Temps', mmss(DEF.t)],
    ['Touché', DEF.hit + ' fois'],
    ['Record', Rr.best ? mmss(Rr.best) : '—']
  ]
    .map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`)
    .join('');
  $('oearn').innerHTML =
    L.map(b => `<div class="sl2"><span>${b[0]}</span><b>+${fmt(b[1])}</b></div>`).join('') +
    (g
      ? `<div class="sl2"><span class="tot">Fragments gagnés</span><span class="tot"><i class="fa-solid fa-gem" style="color:var(--red)"></i> ${fmt(g)}</span></div>`
      : `<div class="sl2"><span>${DEF.cheat ? 'Triche admin utilisée : pas de récompense ni de record' : win ? 'Récompenses déjà obtenues' : 'Aucune récompense'}</span></div>`);
  $('orec').hidden = true;
  show('over');
}
const defStars = r =>
  ['done', 'fast', 'perf']
    .map(k => `<i class="fa-solid fa-star" style="color:${r[k] ? '#ffd36b' : 'rgba(246,241,238,.2)'}"></i>`)
    .join(' ');

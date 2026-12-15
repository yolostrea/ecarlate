/* ---------- MÉTA : profil, classes, skins, succès, quêtes, index ---------- */
const BOSSK = {
  mono: {
    n: 'MONOLITHE',
    ep: 'Le gardien de l’arène',
    hp: 1,
    r: 62,
    d: 'Octaèdre colossal : spirales, anneaux, invocations et charges.'
  },
  hydre: {
    n: 'HYDRE',
    ep: 'Coupe une tête, une autre repousse',
    hp: 1.15,
    r: 56,
    d: 'Trois têtes au départ. Plus elle saigne, plus elle en fait repousser (jusqu’à 8).'
  },
  tisse: {
    n: 'TISSEUSE',
    ep: 'Tout est déjà pris dans sa toile',
    hp: 1.15,
    ag: 0.6,
    r: 50,
    d: 'Araignée enragée : elle file sur ses fils laser en semant des balles, t’enferme dans sa toile et pond des cocons qui éclatent.'
  },
  reine: {
    n: 'REINE DE L’ESSAIM',
    ep: 'Sa garde ne tombera pas seule',
    hp: 1.25,
    r: 60,
    d: 'Protégée par sa garde royale : tant qu’un garde vit, elle encaisse à peine. Dards à tête chercheuse, charges et couvées.'
  },
  neant: {
    n: 'NÉANT',
    ep: 'Rien ne lui échappe',
    hp: 1.4,
    r: 66,
    d: 'T’attire vers lui, se téléporte et referme des anneaux sur toi.'
  },
  chronos: {
    n: 'CHRONOS',
    ep: 'Le temps est son arme',
    hp: 1.4,
    ag: 0.7,
    r: 58,
    d: 'Horloge géante : trois aiguilles laser balaient l’arène, elle fige deux cercles de balles et rembobine le temps.'
  },
  archange: {
    n: 'ARCHANGE',
    ep: 'Le jugement tombe du ciel',
    hp: 1.25,
    r: 54,
    d: 'Six ailes-lames, sentences de lumière, et il s’écrase sur toi depuis le ciel.'
  },
  roi: {
    n: 'ROI CARMIN',
    ep: 'Croise le fer, si tu l’oses',
    hp: 1,
    r: 46,
    d: 'Défi : escrimeur qui pare et se téléporte.'
  },
  oeil: { n: 'L’ŒIL', ep: 'Il voit tout', hp: 1, r: 72, d: 'Défi : son regard brûle.' },
  jumA: { n: 'SŒUR ÉCARLATE', ep: 'Deux cœurs, un seul fil', hp: 1, r: 40, d: 'Défi : jumelle rouge, charges.' },
  jumB: { n: 'SŒUR BLANCHE', ep: 'Deux cœurs, un seul fil', hp: 1, r: 40, d: 'Défi : jumelle blanche, rafales.' },
  oracle: { n: 'L’ORACLE', ep: 'Elle a déjà vu ta mort', hp: 1, r: 48, d: 'Défi : prédit tes mouvements.' },
  machine: {
    n: 'LA MACHINE',
    ep: 'Cent vingt-huit battements par minute',
    hp: 1,
    r: 58,
    d: 'Défi : enfer de balles rythmé.'
  },
  devoreur: { n: 'LE DÉVOREUR', ep: 'Il a toujours faim', hp: 1, r: 64, d: 'Défi : grossit en mangeant ses larves.' },
  reflet: {
    n: 'REFLET',
    ep: 'Ton pire ennemi, c’est toi',
    hp: 1.3,
    r: 52,
    d: 'Ton double géant : il se place à l’opposé de toi dans l’arène, t’imite et invoque des ombres.'
  }
};
const BKO = ['mono', 'hydre', 'tisse', 'reine', 'chronos', 'archange', 'neant', 'reflet'];
const ENN = {
  dard: ['Dard', 'Fonce droit sur toi.', 'location-arrow'],
  essaim: ['Essaim', 'Petit, rapide, en groupe.', 'bug'],
  brute: ['Brute', 'Encaisse et se divise en mourant.', 'cube'],
  tireur: ['Tireur', 'Garde ses distances et tire.', 'crosshairs'],
  lance: ['Lance', 'Vise puis charge en ligne droite.', 'arrow-right-long'],
  kamikaze: ['Kamikaze', 'Fonce sur toi et explose. Tué à temps, il explose sur les autres.', 'bomb'],
  spectre: ['Spectre', 'Devient intangible par moments.', 'ghost'],
  sentinelle: ['Sentinelle', 'Tourne autour de toi en tirant des rafales.', 'satellite'],
  gardien: ['Gardien', 'Réduit les dégâts des ennemis proches.', 'shield-halved'],
  nid: ['Nid', 'Pond des essaims en continu.', 'egg'],
  sniper: ['Sniper', 'Vise longuement puis tire très vite.', 'location-crosshairs'],
  coffre: ['Coffre', 'Fuit pendant 14 s : rattrape-le pour de l’XP et 40 fragments.', 'box'],
  larve: ['Larve', 'Nourriture du Dévoreur : tue-la avant qu’elle l’atteigne.', 'worm'],
  garde: ['Garde royale', 'Protège la Reine : tant qu’il en reste, elle encaisse à peine.', 'shield'],
  ombre: ['Ombre', 'Invoquée par Reflet : imite tes mouvements en miroir.', 'clone']
};
function bossKind() {
  return BKO[(Math.max(1, Math.floor(wave / 4)) - 1) % BKO.length];
}
function spawnBossMark() {
  const k = bossKind();
  for (const e of E) if (!e.dead) sparks(e.x, e.y, 6, RED);
  E = [];
  MK = [];
  EB = [];
  HZ = [];
  const cx = cl(P.x, 720, WW - 720),
    cy = cl(P.y, 720, WH - 720);
  FG = { x: cx, y: cy, r: 1500, tr: 640, t: 0 };
  const a = Math.atan2(cy - P.y, cx - P.x) || R() * TAU,
    d = hyp(cx - P.x, cy - P.y) > 150 ? 0 : 320;
  MK.push({ x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d, type: 'boss', bk: k, t: 2.6, m: 2.6 });
  $('bint').innerHTML = `<small>BOSS · VAGUE ${wave}</small><b>${BOSSK[k].n}</b><em>${BOSSK[k].ep}</em>`;
  const bi = $('bint');
  bi.classList.remove('go');
  void bi.offsetWidth;
  bi.classList.add('go');
  zp = -0.14;
  sfx('boss');
  musicI = 4;
}
const sgd = (px, py, x1, y1, x2, y2) => {
  const sx = x2 - x1,
    sy = y2 - y1,
    ss = sx * sx + sy * sy || 1,
    u = cl(((px - x1) * sx + (py - y1) * sy) / ss, 0, 1),
    qx = x1 + sx * u - px,
    qy = y1 + sy * u - py;
  return qx * qx + qy * qy;
};
const bossTx = (e, x, y, f) => {
  e.tx = x * e.spd * f;
  e.ty = y * e.spd * f;
};
const mkAround = (e, n, type, r = 150) => {
  for (let i = 0; i < n; i++) {
    const a = R() * TAU;
    MK.push({
      x: cl(e.x + Math.cos(a) * r, 40, WW - 40),
      y: cl(e.y + Math.sin(a) * r, 40, WH - 40),
      type,
      t: 0.6,
      m: 0.6
    });
  }
};
const hydraN = e => Math.min(8, 3 + Math.floor((1 - e.hp / e.mhp) * 6.2));
function hydraHeads(e) {
  const n = e.nh || 3,
    o = [];
  for (let i = 0; i < n; i++) {
    const g = e.hg ? Math.min(1, e.hg[i]) : 1,
      b = e.a + (i * TAU) / n + Math.sin(e.t * 1.7 + i * 1.3) * 0.25,
      L = (e.r + 40 + Math.sin(e.t * 2.3 + i) * 10) * (0.3 + 0.7 * g),
      x = e.x + Math.cos(b) * L,
      y = e.y + Math.sin(b) * L;
    o.push([x, y, Math.atan2(P.y - y, P.x - x), b, L, g]);
  }
  return o;
}

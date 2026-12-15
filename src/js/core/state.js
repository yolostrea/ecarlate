/* ---------- ÉTAT ---------- */
let HZ = [],
  EV = {},
  zp = 0,
  beatQ = false,
  beatT = 0,
  st = 'title',
  P,
  S,
  TK,
  E,
  B,
  EB,
  FX,
  RG,
  SH,
  TX,
  BO,
  MK,
  MS,
  MN,
  LZ,
  HO,
  ZN,
  AR,
  BM,
  TU,
  DEC,
  SL;
let score,
  wave,
  waveT,
  combo,
  comboT,
  maxCombo,
  time,
  kills,
  xp,
  need,
  lvl,
  pend,
  hitstop = 0,
  tscale = 1,
  shake = 0,
  flash = 0,
  boss = null,
  FG = null,
  VAC = 0,
  RRL = 1,
  waveKB = 0,
  bLag = 100,
  pulse = 0,
  spawnAcc,
  eid = 0,
  dashId = 0,
  deadT = 0,
  choices = [];
let best = store.get('ecarlate_best', 0);
const cam = { x: WW / 2, y: WH / 2 };
const needFor = l => Math.round(3 + l * 2.6 + l * l * 0.22);
function baseS() {
  return {
    rate: 0.15,
    dmg: 10,
    spd: 960,
    multi: 1,
    pierce: 0,
    ric: 0,
    move: 300,
    dashCd: 1.2,
    dashDmg: 0,
    mag: 110,
    regen: 0,
    orb: 0,
    arc: 0,
    boom: 0,
    crit: 0.05,
    vamp: 0,
    mis: 0,
    las: 0,
    mine: 0,
    aura: 0,
    nova: 0,
    cryo: 0,
    shield: 0,
    frag: 0,
    drone: 0,
    sky: 0,
    big: 0,
    fury: 0,
    chrono: 0,
    phoenix: 0,
    fever: 0,
    hole: 0,
    cdm: 2.5,
    blife: 1.1,
    xpm: 1,
    arm: 0,
    thorn: 0,
    dodge: 0,
    kb: 1,
    exec: 0,
    cdr: 1,
    dashc: 0,
    ghost: 0,
    combo: 0,
    luck: 0,
    area: 1,
    troph: 0,
    mag2: 0,
    scorem: 1,
    burn: 0,
    poison: 0,
    bleed: 0,
    mark: 0,
    echo: 0,
    spore: 0,
    soul: 0,
    chainex: 0,
    shatter: 0,
    leech: 0,
    overk: 0,
    stun: 0,
    ring: 0,
    shot: 0,
    boom2: 0,
    spiral: 0,
    art: 0,
    meteor: 0,
    turret: 0,
    fire: 0,
    poisonc: 0,
    frostf: 0,
    whip: 0,
    moon: 0,
    beam4: 0,
    beat: 0,
    spear: 0,
    decoy: 0,
    tesla: 0,
    blades: 0,
    grav: 0,
    mirror: 0,
    dashfire: 0,
    dashnova: 0,
    dashkill: 0
  };
}
function reset() {
  P = {
    x: WW / 2,
    y: WH / 2,
    vx: 0,
    vy: 0,
    r: 13,
    hp: 100,
    mhp: 100,
    inv: 0,
    dcd: 0,
    dt: 0,
    dx: 0,
    dy: 0,
    a: -Math.PI / 2,
    fire: 0.3,
    oa: 0,
    dead: false,
    mf: 0,
    revT: 0,
    chg: 0,
    tm: { mis: 1, las: 2, mine: 0, aura: 0, nova: 3, sky: 2, hole: 4, dr: 0 },
    sh: false,
    tsh: 0,
    rev: false,
    da: 0
  };
  S = baseS();
  TK = {};
  EV = {};
  HZ = [];
  VX = [];
  SGC = {};
  MC = null;
  PHX = 0;
  GHO = 0;
  ECH = null;
  PRB = { kill: [], hit: [], timer: [], dash: [], hurt: [], beat: [] };
  zp = 0;
  E = [];
  B = [];
  EB = [];
  FX = [];
  RG = [];
  SH = [];
  TX = [];
  BO = [];
  MK = [];
  MS = [];
  MN = [];
  LZ = [];
  HO = [];
  ZN = [];
  AR = [];
  BM = [];
  TU = [];
  DEC = [];
  SCH = [];
  SL = [];
  score = 0;
  wave = 1;
  waveT = 0;
  combo = 0;
  comboT = 0;
  maxCombo = 0;
  time = 0;
  kills = 0;
  xp = 0;
  lvl = 1;
  RRL = 1;
  BANS = [];
  BANN = 2;
  BANM = false;
  waveKB = 0;
  need = needFor(1);
  pend = 0;
  boss = null;
  FG = null;
  spawnAcc = 0;
  tscale = 1;
  cam.x = P.x;
  cam.y = P.y;
}
reset();

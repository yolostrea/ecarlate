/* ---------- DÉMO DE L'INDEX ---------- */
let DEMO = null;
function demoDummies(n = 8) {
  for (let i = 0; i < n; i++) {
    const a = (i * TAU) / n + R() * 0.3,
      e = spawnE('brute', P.x + Math.cos(a) * 300, P.y + Math.sin(a) * 300);
    e.hp = e.mhp = 2500;
    e.spd = 0;
    e.demo = 1;
  }
}
let IDXS = 0; // position de défilement de l'index avant la démo
function startDemo(kind, id) {
  IDXS = $('mbody').scrollTop;
  DEMO = { kind, id, lv: 1 };
  MOD = {};
  DAILY = null;
  DEF = null;
  initAudio();
  reset();
  RS = newRS();
  TUT = null;
  SANC = null;
  runCls = 'pilote';
  runSkin = SKN[PF.skin] ? PF.skin : 'ecarlate';
  TK = {};
  EV = {};
  SGC = {};
  VX = [];
  if (kind === 'p') TK[id] = 1;
  else if (kind === 'e') {
    for (const r of EVN[id].req) TK[r] = UPM[r];
    EV[id] = true;
    SGC[id] = 0.8;
  } else if (kind === 'm') {
    for (const e2 of EVN[id].req2) {
      EV[e2] = true;
      for (const r of EVN[e2].req) TK[r] = UPM[r];
    }
    EV[id] = true;
    SGC[id] = 1;
  }
  rebuild();
  P.hp = P.mhp;
  cam.x = P.x;
  cam.y = P.y;
  if (kind === 'en')
    for (let i = 0; i < 3; i++) {
      const a = (i * TAU) / 3;
      spawnE(id, P.x + Math.cos(a) * 320, P.y + Math.sin(a) * 320);
    }
  else if (kind === 'b') spawnE('boss', P.x, P.y - 320, id);
  else demoDummies();
  st = 'demo';
  show(null);
  document.body.classList.add('demo');
  setMuffle(false);
  demoUI();
}
function demoUI() {
  const D = DEMO;
  let n,
    d,
    lv = '';
  if (D.kind === 'p') {
    const u = UP.find(x => x.id === D.id);
    n = u.n;
    d = u.d;
    if (u.max < 99)
      lv = `<button class="mini" type="button" data-dl="-1">−</button><b>Niveau ${D.lv} / ${u.max}</b><button class="mini" type="button" data-dl="1">+</button>`;
  } else if (D.kind === 'e' || D.kind === 'm') {
    const v = EVN[D.id];
    n = v.n;
    d = D.kind === 'e' ? SDS(v) + ' · ' + v.req.map(r => UPN[r]).join(' + ') : v.d;
  } else if (D.kind === 'en') {
    n = ENN[D.id][0];
    d = ENN[D.id][1];
  } else {
    n = BOSSK[D.id].n;
    d = BOSSK[D.id].d;
  }
  $('demo').innerHTML =
    `<div class="dt"><b>${n}</b><span>${d}</span><small>Démonstration : tu peux bouger et faire des dashs, tu ne prends aucun dégât.</small></div><div class="dl">${lv}</div><button class="btn alt" type="button" data-dx="1">RETOUR</button>`;
  $('demo').classList.add('on');
}
function demoTick() {
  P.inv = Math.max(P.inv, 0.5);
  P.hp = P.mhp;
  const D = DEMO;
  if ('pem'.includes(D.kind) && E.filter(e => e.demo && !e.dead).length < 3) demoDummies();
  if (D.kind === 'en' && !E.some(e => e.type === D.id && !e.dead))
    for (let i = 0; i < 3; i++) {
      const a = (i * TAU) / 3;
      spawnE(D.id, P.x + Math.cos(a) * 320, P.y + Math.sin(a) * 320);
    }
  if (D.kind === 'b' && !E.some(e => e.type === 'boss' && !e.dead) && !MK.length) spawnE('boss', P.x, P.y - 320, D.id);
}
function endDemo() {
  DEMO = null;
  reset();
  TK = {};
  EV = {};
  VX = [];
  st = 'title';
  document.body.classList.remove('demo');
  $('demo').classList.remove('on');
  openMenu('index');
  $('mbody').scrollTop = IDXS;
}

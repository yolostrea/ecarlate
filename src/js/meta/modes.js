/* ---------- MODIFICATEURS, DÉFI DU JOUR, BILAN ---------- */
const MODS = [
  ['pv', 'Ennemis coriaces', 'Ennemis +40 % de PV.', 0.25],
  ['vit', 'Balles rapides', 'Balles ennemies 30 % plus rapides.', 0.25],
  ['soin', 'Sans soin', 'Aucun soin ni régénération : chaque PV perdu l’est pour de bon.', 0.3],
  ['eli', 'Élites partout', 'Des élites dès la vague 1.', 0.3],
  ['rage', 'Boss enragés', 'Les boss attaquent 40 % plus vite dès le début.', 0.3],
  ['fra', 'Fragile', 'PV max divisés par deux.', 0.4]
];
let MOD = {},
  DAILY = null,
  DMG = {},
  SRC = 'Pouvoirs',
  KBY = '';
const modMul = M => 1 + MODS.reduce((a, m) => a + (M[m[0]] ? m[3] : 0), 0);
const modsOf = a => Object.fromEntries((a || []).map(k => [k, 1]));
function dailyCfg() {
  const dk = dayKey(),
    r = rng(hsh('jour' + dk)),
    cls = CLS[(r() * CLS.length) | 0].id,
    pool = MODS.map(m => m[0]),
    ms = [];
  for (let i = 0; i < 2; i++) ms.push(pool.splice((r() * pool.length) | 0, 1)[0]);
  return { dk, cls, ms };
}
function startDaily() {
  const c = dailyCfg();
  start();
  DAILY = c;
  runCls = c.cls;
  MOD = modsOf(c.ms);
  TK = Object.assign({}, CLM[runCls].start);
  rebuild();
  P.hp = P.mhp;
  hudPowers();
  banner(
    'DÉFI DU JOUR',
    CLS.find(x => x.id === c.cls).n + ' · ' + c.ms.map(k => MODS.find(m => m[0] === k)[1]).join(' · ')
  );
}
function dmgHTML() {
  const T = Object.entries(DMG)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6),
    tot = Object.values(DMG).reduce((a, b) => a + b, 0) || 1;
  return (
    (KBY ? `<div class="kby">Tué par : <b>${KBY}</b></div>` : '') +
    (T.length
      ? `<div class="kby">D’où viennent tes dégâts</div>` +
        T.map(
          ([k, v]) =>
            `<div class="dm"><span>${k}</span><i style="width:${Math.max(3, (v / T[0][1]) * 100)}%"></i><b>${Math.round((v / tot) * 100)} %</b></div>`
        ).join('')
      : '')
  );
}

/* ---------- ÉVÉNEMENTS D'ARÈNE, TUTORIEL ---------- */
let evT = 35,
  SANC = null,
  TUT = null;
function arenaEvent() {
  const k = ['pluie', 'sanct', 'coffre'][(R() * 3) | 0];
  if (k === 'pluie') {
    banner('PLUIE DE FEU', 'Sors des cercles rouges');
    for (let i = 0; i < 14; i++) mine(P.x + rnd(-380, 380), P.y + rnd(-260, 260), 1 + i * 0.28, 8, 190);
  } else if (k === 'sanct') {
    if (MOD.soin) return arenaEvent();
    SANC = { x: cl(P.x + rnd(-260, 260), 120, WW - 120), y: cl(P.y + rnd(-200, 200), 120, WH - 120), l: 10, m: 10 };
    banner('SANCTUAIRE', 'Reste dans le cercle pour te soigner');
  } else {
    const p = spawnPos(),
      c = spawnE('coffre', p[0], p[1]);
    c.lt = 14;
    banner('COFFRE', 'Rattrape-le avant qu’il disparaisse');
  }
}
const TIPS = () => [
  touchMode ? 'Glisse ton pouce sur la moitié gauche pour te déplacer' : 'Déplace-toi avec ZQSD ou les flèches',
  touchMode
    ? 'Tu tires tout seul sur l’ennemi le plus proche'
    : 'Tu tires tout seul : vise à la souris ou laisse la visée automatique',
  touchMode
    ? 'Touche la moitié droite pour un dash : tu es invincible pendant le dash'
    : 'ESPACE pour un dash : tu es invincible pendant le dash',
  'Les balles ennemies sont rouges, cerclées de noir : évite-les',
  'En montant de niveau, suis les recettes sur les cartes pour débloquer évolutions et méga'
];
function tutTick(dt) {
  if (!TUT) return;
  TUT.t -= dt;
  if (TUT.t <= 0) {
    const T = TIPS();
    if (TUT.i >= T.length) {
      TUT = null;
      $('tip').classList.remove('on');
      PF.tuto = 1;
      saveProf();
      return;
    }
    $('tip').textContent = T[TUT.i++];
    $('tip').classList.remove('on');
    void $('tip').offsetWidth;
    $('tip').classList.add('on');
    TUT.t = 4.6;
  }
}
const devOK = () => !window.Capacitor || !!PF.dev;

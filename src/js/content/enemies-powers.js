/* ---------- DONNÉES ---------- */
const ET = {
  dard: { r: 12, hp: 18, spd: 150, dmg: 12, pts: 10, xp: 1 },
  essaim: { r: 7, hp: 7, spd: 235, dmg: 7, pts: 5, xp: 1 },
  brute: { r: 24, hp: 80, spd: 72, dmg: 22, pts: 40, xp: 4 },
  tireur: { r: 13, hp: 28, spd: 125, dmg: 10, pts: 25, xp: 2 },
  lance: { r: 14, hp: 34, spd: 110, dmg: 18, pts: 30, xp: 3 },
  kamikaze: { r: 11, hp: 14, spd: 215, dmg: 0, pts: 20, xp: 1 },
  spectre: { r: 12, hp: 24, spd: 185, dmg: 12, pts: 35, xp: 2 },
  sentinelle: { r: 14, hp: 40, spd: 150, dmg: 10, pts: 40, xp: 3 },
  gardien: { r: 20, hp: 110, spd: 70, dmg: 18, pts: 60, xp: 4 },
  nid: { r: 22, hp: 120, spd: 40, dmg: 15, pts: 70, xp: 5 },
  sniper: { r: 13, hp: 30, spd: 115, dmg: 10, pts: 50, xp: 3 },
  coffre: { r: 16, hp: 90, spd: 175, dmg: 0, pts: 800, xp: 0 },
  larve: { r: 9, hp: 40, spd: 95, dmg: 8, pts: 5, xp: 0 },
  garde: { r: 10, hp: 26, spd: 240, dmg: 10, pts: 15, xp: 1 },
  ombre: { r: 14, hp: 40, spd: 140, dmg: 12, pts: 30, xp: 2 },
  boss: { r: 62, hp: 1950, spd: 70, dmg: 30, pts: 2500, xp: 0 }
};
const UP = [
  { id: 'rate', n: 'Cadence', d: 'Tu tires 18 % plus vite.', max: 8, f: () => (S.rate *= 0.82) },
  { id: 'dmg', n: 'Calibre', d: '+25 % de dégâts sur toutes tes attaques.', max: 8, f: () => (S.dmg *= 1.25) },
  { id: 'multi', n: 'Éventail', d: '+1 projectile à chaque tir.', max: 5, f: () => S.multi++ },
  { id: 'pierce', n: 'Perforant', d: 'Les balles traversent un ennemi de plus.', max: 4, f: () => S.pierce++ },
  {
    id: 'ric',
    n: 'Ricochet',
    d: 'Après un impact, la balle repart vers l’ennemi le plus proche.',
    max: 4,
    f: () => S.ric++
  },
  { id: 'move', n: 'Propulseurs', d: '+12 % de vitesse de déplacement.', max: 5, f: () => (S.move *= 1.12) },
  { id: 'dcd', n: 'Surcharge', d: 'Le dash se recharge 22 % plus vite.', max: 4, f: () => (S.dashCd *= 0.78) },
  { id: 'ddmg', n: 'Faucheuse', d: 'Ton dash tranche tout ce qu’il traverse.', max: 3, f: () => (S.dashDmg += 50) },
  { id: 'mag', n: 'Aimant', d: 'Tu attires l’expérience de bien plus loin.', max: 4, f: () => (S.mag *= 1.6) },
  {
    id: 'hp',
    n: 'Blindage',
    d: '+25 PV max et réparation complète.',
    max: 6,
    f: () => {
      P.mhp += 25;
      P.hp = P.mhp;
    }
  },
  { id: 'regen', n: 'Nanites', d: 'Régénère 1,5 PV par seconde.', max: 4, f: () => (S.regen += 1.5) },
  { id: 'orb', n: 'Satellites', d: '+1 lame en orbite qui découpe au contact.', max: 5, f: () => S.orb++ },
  {
    id: 'arc',
    n: 'Arc électrique',
    d: '12 % de chance qu’un impact lance un éclair en chaîne.',
    max: 4,
    f: () => (S.arc += 0.12)
  },
  { id: 'boom', n: 'Détonation', d: 'Chaque ennemi tué explose sur ses voisins.', max: 3, f: () => S.boom++ },
  { id: 'crit', n: 'Point faible', d: '+10 % de coups critiques à ×2,5.', max: 5, f: () => (S.crit += 0.1) },
  { id: 'vamp', n: 'Vampirisme', d: 'Chaque élimination te rend 1 PV.', max: 3, f: () => S.vamp++ },
  {
    id: 'mis',
    n: 'Missiles traqueurs',
    d: 'Lance des missiles à tête chercheuse qui explosent.',
    max: 4,
    f: () => S.mis++
  },
  { id: 'las', n: 'Rayon', d: 'Un laser traverse tout dans ta ligne de mire.', max: 3, f: () => S.las++ },
  { id: 'mine', n: 'Mines', d: 'Tu sèmes des mines derrière toi en te déplaçant.', max: 3, f: () => S.mine++ },
  { id: 'aura', n: 'Champ brûlant', d: 'Une aura brûle tout ce qui t’approche.', max: 4, f: () => S.aura++ },
  {
    id: 'nova',
    n: 'Onde de choc',
    d: 'Une onde régulière repousse, blesse et efface les balles ennemies.',
    max: 3,
    f: () => S.nova++
  },
  { id: 'cryo', n: 'Cryo', d: 'Tes impacts ralentissent les ennemis.', max: 3, f: () => S.cryo++ },
  {
    id: 'shield',
    n: 'Bouclier',
    d: 'Absorbe un coup entier, puis se recharge.',
    max: 3,
    f: () => {
      S.shield++;
      P.sh = true;
    }
  },
  { id: 'frag', n: 'Fragmentation', d: 'Les balles éclatent en éclats à l’impact.', max: 3, f: () => S.frag++ },
  { id: 'drone', n: 'Drone', d: '+1 drone qui tire de son côté.', max: 3, f: () => S.drone++ },
  { id: 'sky', n: 'Foudre céleste', d: 'La foudre s’abat régulièrement sur les ennemis.', max: 4, f: () => S.sky++ },
  {
    id: 'big',
    n: 'Gros calibre',
    d: 'Balles plus grosses et +15 % de dégâts.',
    max: 3,
    f: () => {
      S.big++;
      S.dmg *= 1.15;
    }
  },
  {
    id: 'fury',
    n: 'Fureur',
    d: 'Sous 40 % de PV, tu tires plus vite et frappes plus fort.',
    max: 2,
    f: () => S.fury++
  },
  { id: 'chrono', n: 'Chronos', d: 'Les balles ennemies sont 15 % plus lentes.', max: 3, f: () => S.chrono++ },
  {
    id: 'phoenix',
    n: 'Phénix',
    d: 'Une fois par partie, tu renais à 50 % de PV dans une explosion.',
    max: 1,
    f: () => S.phoenix++
  },
  { id: 'fever', n: 'Fièvre', d: 'Plus ton combo est haut, plus tu fais mal.', max: 3, f: () => S.fever++ },
  { id: 'hole', n: 'Trou noir', d: 'Ouvre un trou noir qui aspire et broie les ennemis.', max: 3, f: () => S.hole++ },
  { id: 'cdmg', n: 'Massacre', d: 'Tes critiques font +60 % de dégâts.', max: 4, f: () => (S.cdm += 0.6) },
  { id: 'bspd', n: 'Vélocité', d: 'Balles 15 % plus rapides.', max: 3, f: () => (S.spd *= 1.15) },
  { id: 'range', n: 'Longue portée', d: 'Les balles vont 30 % plus loin.', max: 3, f: () => (S.blife *= 1.3) },
  { id: 'xpg', n: 'Sagesse', d: '+25 % d’expérience gagnée.', max: 4, f: () => (S.xpm += 0.25) },
  { id: 'arm', n: 'Plaques', d: 'Tu encaisses 10 % de dégâts en moins.', max: 4, f: () => S.arm++ },
  { id: 'thorn', n: 'Épines', d: 'Les ennemis qui te touchent se blessent.', max: 3, f: () => S.thorn++ },
  { id: 'dodge', n: 'Esquive', d: '8 % de chance d’éviter un coup.', max: 4, f: () => S.dodge++ },
  { id: 'kb', n: 'Impact', d: 'Tes coups repoussent 50 % plus fort.', max: 3, f: () => (S.kb += 0.5) },
  { id: 'exec', n: 'Exécution', d: 'Les ennemis presque morts tombent d’un coup.', max: 3, f: () => S.exec++ },
  { id: 'haste', n: 'Hâte', d: 'Tous tes pouvoirs se rechargent 10 % plus vite.', max: 4, f: () => (S.cdr *= 0.9) },
  { id: 'dashc', n: 'Double dash', d: '+1 charge de dash.', max: 2, f: () => S.dashc++ },
  {
    id: 'ghost',
    n: 'Fantôme',
    d: 'Invincibilité plus longue après un coup et pendant le dash.',
    max: 3,
    f: () => S.ghost++
  },
  { id: 'combo', n: 'Adrénaline', d: 'Le combo dure 1 s de plus et te rend plus rapide.', max: 3, f: () => S.combo++ },
  {
    id: 'luck',
    n: 'Chance',
    d: '+5 % de critique, plus de choix à chaque niveau.',
    max: 4,
    f: () => {
      S.luck++;
      S.crit += 0.05;
    }
  },
  { id: 'area', n: 'Démesure', d: 'Explosions, ondes et zones 15 % plus grandes.', max: 3, f: () => (S.area *= 1.15) },
  { id: 'troph', n: 'Trophées', d: 'Tous les 40 kills, +5 PV max.', max: 3, f: () => S.troph++ },
  { id: 'mag2', n: 'Cristaux vitaux', d: 'Chaque éclat d’XP te soigne un peu.', max: 3, f: () => S.mag2++ },
  { id: 'scorem', n: 'Showman', d: '+25 % de score.', max: 4, f: () => (S.scorem += 0.25) },
  { id: 'burn', n: 'Incendiaire', d: 'Tes impacts enflamment les ennemis.', max: 4, f: () => S.burn++ },
  { id: 'poison', n: 'Venin', d: 'Tes impacts empoisonnent, jusqu’à 10 doses.', max: 4, f: () => S.poison++ },
  { id: 'bleed', n: 'Hémorragie', d: 'Tes critiques font saigner.', max: 3, f: () => S.bleed++ },
  { id: 'mark', n: 'Marque', d: 'Les ennemis touchés prennent plus de dégâts.', max: 3, f: () => S.mark++ },
  { id: 'echo', n: 'Écho', d: '10 % de chance qu’un impact frappe deux fois.', max: 4, f: () => S.echo++ },
  { id: 'spore', n: 'Spores', d: 'Les ennemis tués libèrent des projectiles.', max: 3, f: () => S.spore++ },
  { id: 'soul', n: 'Âmes', d: 'Les ennemis tués peuvent lâcher une âme chasseuse.', max: 3, f: () => S.soul++ },
  { id: 'chainex', n: 'Réaction', d: 'Les explosions peuvent en déclencher d’autres.', max: 3, f: () => S.chainex++ },
  {
    id: 'shatter',
    n: 'Éclatement',
    d: 'Les ennemis ralentis éclatent en glace à leur mort.',
    max: 2,
    f: () => S.shatter++
  },
  { id: 'leech', n: 'Sangsue', d: 'Une partie de tes dégâts te soigne.', max: 3, f: () => S.leech++ },
  { id: 'overk', n: 'Surpuissance', d: 'Les dégâts en trop passent à l’ennemi voisin.', max: 2, f: () => S.overk++ },
  { id: 'stun', n: 'Choc', d: '6 % de chance d’étourdir à l’impact.', max: 3, f: () => S.stun++ },
  { id: 'ring', n: 'Cercle de feu', d: 'Tire régulièrement un cercle de balles.', max: 4, f: () => S.ring++ },
  { id: 'shot', n: 'Chevrotine', d: 'Une salve de plombs à courte portée.', max: 4, f: () => S.shot++ },
  { id: 'boom2', n: 'Boomerang', d: 'Lance des boomerangs qui reviennent vers toi.', max: 4, f: () => S.boom2++ },
  { id: 'spiral', n: 'Spirale', d: 'Un flot de balles tourne autour de toi.', max: 3, f: () => S.spiral++ },
  { id: 'art', n: 'Artillerie', d: 'Des obus tombent sur les ennemis.', max: 4, f: () => S.art++ },
  { id: 'meteor', n: 'Météores', d: 'Une pluie de météores écrase la zone.', max: 3, f: () => S.meteor++ },
  { id: 'turret', n: 'Tourelle', d: 'Pose des tourelles qui tirent seules.', max: 3, f: () => S.turret++ },
  { id: 'fire', n: 'Traînée de feu', d: 'Tu laisses du feu derrière toi.', max: 3, f: () => S.fire++ },
  {
    id: 'poisonc',
    n: 'Nuage toxique',
    d: 'Des nuages de poison s’abattent sur les ennemis.',
    max: 3,
    f: () => S.poisonc++
  },
  { id: 'frostf', n: 'Givre', d: 'Les ennemis proches de toi sont ralentis.', max: 3, f: () => S.frostf++ },
  { id: 'whip', n: 'Fouet', d: 'Un coup de fouet balaie devant toi.', max: 4, f: () => S.whip++ },
  { id: 'moon', n: 'Lunes', d: 'De lourdes lunes tournent loin autour de toi.', max: 3, f: () => S.moon++ },
  { id: 'beam4', n: 'Croix laser', d: 'Quatre lasers tournent autour de toi.', max: 3, f: () => S.beam4++ },
  { id: 'beat', n: 'Battement', d: 'Une onde part à chaque kick de la musique.', max: 3, f: () => S.beat++ },
  { id: 'spear', n: 'Javelot', d: 'Un javelot lourd qui traverse tout.', max: 4, f: () => S.spear++ },
  { id: 'decoy', n: 'Leurre', d: 'Un leurre attire les ennemis puis explose.', max: 3, f: () => S.decoy++ },
  { id: 'tesla', n: 'Bobine Tesla', d: 'Électrocute l’ennemi le plus proche.', max: 4, f: () => S.tesla++ },
  { id: 'blades', n: 'Scies', d: 'Des scies rebondissent sur les murs de l’arène.', max: 3, f: () => S.blades++ },
  { id: 'grav', n: 'Pulsar', d: 'Aspire les ennemis proches puis les souffle.', max: 2, f: () => S.grav++ },
  { id: 'mirror', n: 'Miroir', d: 'Tu tires aussi derrière toi, puis sur les côtés.', max: 2, f: () => S.mirror++ },
  { id: 'dashfire', n: 'Sillage', d: 'Ton dash laisse une traînée de feu.', max: 2, f: () => S.dashfire++ },
  { id: 'dashnova', n: 'Atterrissage', d: 'La fin du dash libère une onde de choc.', max: 3, f: () => S.dashnova++ },
  { id: 'dashkill', n: 'Prédateur', d: 'Chaque kill recharge un peu ton dash.', max: 3, f: () => S.dashkill++ }
];

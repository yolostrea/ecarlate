const EVO = [
  {
    id: 'e_mini',
    n: 'Déluge de plomb',
    d: '+3 projectiles et tir 30 % plus rapide. Tes balles chauffent à blanc.',
    req: ['rate', 'multi'],
    f: () => {
      S.multi += 3;
      S.rate *= 0.7;
    }
  },
  {
    id: 'e_storm',
    n: 'Tempête',
    d: 'La foudre tombe sans arrêt et chaque éclair rebondit sur 8 cibles.',
    req: ['arc', 'sky'],
    f: () => {
      S.arc += 0.2;
    }
  },
  { id: 'e_nuke', n: 'Ogive', d: 'Deux fois plus de missiles, explosions géantes.', req: ['mis', 'boom'], f: () => {} },
  {
    id: 'e_sing',
    n: 'Singularité',
    d: 'Un trou noir permanent suit ta visée et dévore tout.',
    req: ['hole', 'mag'],
    f: () => {}
  },
  {
    id: 'e_crown',
    n: 'Couronne de lames',
    d: '+4 lames, orbite plus large et plus rapide, dégâts doublés.',
    req: ['orb', 'ddmg'],
    f: () => {
      S.orb += 4;
    }
  },
  { id: 'e_anni', n: 'Annihilateur', d: 'Ton rayon ne s’éteint plus jamais.', req: ['las', 'big'], f: () => {} },
  {
    id: 'e_zero',
    n: 'Zéro absolu',
    d: 'L’onde de choc gèle net les ennemis, qui prennent double dégâts.',
    req: ['cryo', 'nova'],
    f: () => {}
  },
  {
    id: 'e_legion',
    n: 'Légion',
    d: '+3 drones qui tirent en rafales de 3.',
    req: ['drone', 'ric'],
    f: () => {
      S.drone += 3;
    }
  },
  {
    id: 'e_blood',
    n: 'Sang éternel',
    d: 'Chaque élimination soigne 3 PV, le surplus recharge ton bouclier.',
    req: ['vamp', 'regen'],
    f: () => {
      S.vamp += 2;
      S.regen += 3;
    }
  },
  {
    id: 'e_carpet',
    n: 'Tapis de bombes',
    d: 'Tu largues des mines en continu, explosions 50 % plus larges.',
    req: ['mine', 'move'],
    f: () => {}
  },
  {
    id: 'e_sun',
    n: 'Soleil rouge',
    d: 'Ton aura double de taille et brûle trois fois plus fort.',
    req: ['aura', 'fury'],
    f: () => {}
  },
  {
    id: 'e_immo',
    n: 'Immortel',
    d: 'Le Phénix se recharge toutes les 45 s, le bouclier en 2,5 s.',
    req: ['phoenix', 'shield'],
    f: () => {}
  },
  {
    id: 'e_plague',
    n: 'Peste',
    d: 'Les empoisonnés contaminent leurs voisins en mourant. Nuages ×2.',
    req: ['poison', 'poisonc'],
    f: () => {}
  },
  {
    id: 'e_inferno',
    n: 'Enfer',
    d: 'Les ennemis en feu explosent à leur mort. Traînée de feu ×3.',
    req: ['burn', 'fire'],
    f: () => {}
  },
  {
    id: 'e_glacier',
    n: 'Ère glaciaire',
    d: 'Givre deux fois plus large qui gèle net, éclats de glace ×3.',
    req: ['frostf', 'shatter'],
    f: () => {}
  },
  {
    id: 'e_vortex',
    n: 'Vortex',
    d: 'Spirales doublées, cercle de feu chaque seconde.',
    req: ['spiral', 'ring'],
    f: () => {}
  },
  {
    id: 'e_supernova',
    n: 'Supernova',
    d: 'Chaque kick de la musique déclenche une onde géante.',
    req: ['beat', 'nova'],
    f: () => {}
  },
  {
    id: 'e_fortress',
    n: 'Forteresse',
    d: 'Jusqu’à 6 tourelles permanentes qui tirent en rafales.',
    req: ['turret', 'drone'],
    f: () => {}
  },
  {
    id: 'e_reaper',
    n: 'Moissonneur',
    d: 'Exécute sous 35 % de PV, les exécutés explosent.',
    req: ['exec', 'bleed'],
    f: () => {}
  },
  {
    id: 'e_thunder',
    n: 'Dieu du tonnerre',
    d: 'La bobine Tesla frappe 4 fois plus vite, 2 fois plus loin.',
    req: ['tesla', 'arc'],
    f: () => {}
  },
  {
    id: 'e_arsenal',
    n: 'Arsenal',
    d: 'La chevrotine tire dans les 4 directions, plombs ×2.',
    req: ['shot', 'mirror'],
    f: () => {}
  },
  { id: 'e_comet', n: 'Comète', d: 'Les météores tombent sans arrêt.', req: ['meteor', 'art'], f: () => {} },
  {
    id: 'e_eclipse',
    n: 'Éclipse',
    d: 'Trois fois plus de lunes, deux fois plus rapides.',
    req: ['moon', 'orb'],
    f: () => {}
  },
  {
    id: 'e_buzz',
    n: 'Scies infernales',
    d: 'Trois fois plus de scies, qui ne s’arrêtent plus.',
    req: ['blades', 'ric'],
    f: () => {}
  },
  {
    id: 'e_vlord',
    n: 'Seigneur vampire',
    d: 'Vol de vie énorme, +1 PV max tous les 10 kills.',
    req: ['leech', 'vamp'],
    f: () => {
      S.leech += 9;
    }
  },
  {
    id: 'e_jugg',
    n: 'Juggernaut',
    d: 'Dégâts subis divisés par 2, épines ×4 et plus larges.',
    req: ['arm', 'thorn'],
    f: () => {}
  },
  {
    id: 'e_spectre',
    n: 'Spectre',
    d: '50 % d’esquive, chaque esquive libère une onde.',
    req: ['dodge', 'ghost'],
    f: () => {}
  },
  {
    id: 'e_judge',
    n: 'Jugement',
    d: 'Critiques ×6, chaque critique lance un éclair.',
    req: ['crit', 'cdmg'],
    f: () => {
      S.cdm = 6;
    }
  },
  {
    id: 'e_genesis',
    n: 'Genèse',
    d: 'Chaque élimination libère deux âmes chasseuses.',
    req: ['spore', 'soul'],
    f: () => {}
  },
  {
    id: 'e_chain',
    n: 'Réaction en chaîne',
    d: 'Chaque explosion en déclenche une autre, en cascade.',
    req: ['chainex', 'boom'],
    f: () => {}
  },
  {
    id: 'e_javelin',
    n: 'Lance divine',
    d: 'Trois javelots à la fois, qui explosent en fin de course.',
    req: ['spear', 'bspd'],
    f: () => {}
  },
  {
    id: 'e_whirl',
    n: 'Tourbillon',
    d: 'Le fouet frappe tout autour de toi, deux fois plus souvent.',
    req: ['whip', 'ddmg'],
    f: () => {}
  },
  {
    id: 'e_holo',
    n: 'Holocauste',
    d: 'Un leurre toutes les 4 s, explosions trois fois plus grandes.',
    req: ['decoy', 'mine'],
    f: () => {}
  },
  {
    id: 'e_hyper',
    n: 'Hyperdash',
    d: 'Dash deux fois plus fréquent, chaque dash finit en onde géante.',
    req: ['dashc', 'dashnova'],
    f: () => {
      S.dashCd *= 0.5;
    }
  },
  {
    id: 'e_horizon',
    n: 'Horizon des événements',
    d: 'Pulsar toutes les 2 s, portée doublée.',
    req: ['grav', 'hole'],
    f: () => {}
  },
  {
    id: 'e_grid',
    n: 'Grille laser',
    d: 'Huit lasers tournent en permanence autour de toi.',
    req: ['beam4', 'las'],
    f: () => {}
  },
  {
    id: 'e_midas',
    n: 'Midas',
    d: 'Expérience et score doublés.',
    req: ['xpg', 'scorem'],
    f: () => {
      S.xpm *= 2;
      S.scorem *= 2;
    }
  },
  {
    id: 'e_berserk',
    n: 'Berserker',
    d: 'Fureur toujours active, ton combo booste encore tes dégâts.',
    req: ['fury', 'combo'],
    f: () => {}
  },
  {
    id: 'e_reson',
    n: 'Résonance',
    d: '50 % de double impact, marques trois fois plus fortes.',
    req: ['echo', 'mark'],
    f: () => {}
  },
  {
    id: 'e_return',
    n: 'Retour fatal',
    d: 'Boomerangs deux fois plus gros, dégâts ×3.',
    req: ['boom2', 'big'],
    f: () => {}
  },
  {
    id: 'e_rail',
    n: 'Canon rail',
    d: '+15 % dégâts. Toutes les 3,5 s, un tir rail traverse tout l’écran.',
    req: ['dmg', 'pierce'],
    f: () => {
      S.dmg *= 1.15;
    }
  },
  {
    id: 'e_shrap',
    n: 'Tempête d’éclats',
    d: 'Toutes les 3 s, 24 éclats d’acier jaillissent de toi en étoile.',
    req: ['frag', 'shot'],
    f: () => {
      S.multi += 1;
    }
  },
  {
    id: 'e_bulwark',
    n: 'Rempart vivant',
    d: '+40 PV max. Toutes les 5 s, des plaques blindées tournent autour de toi, repoussent et bloquent les balles.',
    req: ['hp', 'arm'],
    f: () => {
      P.mhp += 40;
    }
  },
  {
    id: 'e_tempo',
    n: 'Faille temporelle',
    d: 'Toutes les 6 s, une bulle de temps ralentit ennemis et balles autour de toi pendant 3 s.',
    req: ['chrono', 'haste'],
    f: () => {
      S.cdr *= 0.92;
    }
  },
  {
    id: 'e_hawk',
    n: 'Œil de faucon',
    d: '+20 % dégâts critiques. Toutes les 3 s, l’ennemi le plus résistant est verrouillé puis frappé d’un tir critique énorme.',
    req: ['range', 'crit'],
    f: () => {
      S.cdmg += 0.2;
    }
  },
  {
    id: 'e_ram',
    n: 'Bélier',
    d: 'Toutes les 3,5 s, une onde en cône balaie tout devant toi et projette les ennemis.',
    req: ['kb', 'dashc'],
    f: () => {}
  },
  {
    id: 'e_fortune',
    n: 'Roue de la fortune',
    d: 'Toutes les 5 s, une roue tourne au-dessus de toi : pluie d’or, onde critique ou soin.',
    req: ['luck', 'scorem'],
    f: () => {
      S.luck += 1;
    }
  },
  {
    id: 'e_titan',
    n: 'Démesure titanesque',
    d: '+15 % zone. Toutes les 4 s, une double onde de choc géante part de toi.',
    req: ['area', 'big'],
    f: () => {
      S.area *= 1.15;
    }
  },
  {
    id: 'e_trophy',
    n: 'Collectionneur',
    d: 'Toutes les 4 s, des crânes-trophées s’élèvent et libèrent 5 âmes chasseuses.',
    req: ['troph', 'soul'],
    f: () => {}
  },
  {
    id: 'e_crystal',
    n: 'Cristallisation',
    d: 'Toutes les 4 s, attire tous les éclats d’XP et fait jaillir des pointes de cristal autour de toi.',
    req: ['mag2', 'mag'],
    f: () => {
      S.mag *= 1.3;
    }
  },
  {
    id: 'e_cascade',
    n: 'Cascade',
    d: 'Toutes les 3,5 s, une cascade d’explosions saute d’ennemi en ennemi, six fois.',
    req: ['overk', 'chainex'],
    f: () => {}
  },
  {
    id: 'e_clap',
    n: 'Coup de tonnerre',
    d: 'Toutes les 4 s, un coup de tonnerre étourdit et électrocute tout autour de toi.',
    req: ['stun', 'nova'],
    f: () => {}
  },
  {
    id: 'e_overclock',
    n: 'Surcadençage',
    d: '+15 % vitesse. Toutes les 4 s, ton dash se recharge et trois images rémanentes explosent.',
    req: ['dcd', 'move'],
    f: () => {
      S.spd *= 1.15;
    }
  },
  {
    id: 'e_hail',
    n: 'Grêle',
    d: 'Toutes les 4 s, dix blocs de glace tombent du ciel sur les ennemis et les gèlent.',
    req: ['cryo', 'meteor'],
    f: () => {}
  },
  {
    id: 'e_cluster',
    n: 'Bombes à sous-munitions',
    d: 'Toutes les 3,5 s, trois bombes explosent puis se divisent en six petites explosions.',
    req: ['frag', 'boom'],
    f: () => {}
  },
  {
    id: 'e_phalanx',
    n: 'Phalange',
    d: 'Toutes les 3,5 s, un mur de sept javelots part en ligne et transperce tout.',
    req: ['pierce', 'spear'],
    f: () => {}
  },
  {
    id: 'e_bloodfield',
    n: 'Champ vampire',
    d: 'Toutes les 4 s, un champ de sang aspire la vie des ennemis autour de toi pendant 2 s et te soigne.',
    req: ['regen', 'leech'],
    f: () => {}
  },
  {
    id: 'e_crack',
    n: 'Claquement',
    d: 'Toutes les 3 s, un coup de fouet à 360° repousse et blesse tout autour de toi.',
    req: ['kb', 'whip'],
    f: () => {}
  },
  {
    id: 'e_clover',
    n: 'Trèfle',
    d: 'Toutes les 4 s, exécute les ennemis à l’écran sous 20 % de PV d’un éclair doré.',
    req: ['luck', 'exec'],
    f: () => {}
  },
  {
    id: 'e_barrage',
    n: 'Barrage d’artillerie',
    d: 'Toutes les 4 s, huit obus pilonnent une ligne devant toi.',
    req: ['range', 'art'],
    f: () => {}
  }
];
const UPM = Object.fromEntries(UP.map(u => [u.id, u.max])),
  UPN = Object.fromEntries(UP.map(u => [u.id, u.n]));
{
  const CUT = new Set(['fever', 'dashfire', 'dashkill']);
  for (let i = UP.length - 1; i >= 0; i--) if (CUT.has(UP[i].id)) UP.splice(i, 1);
}
const ORB = () => (EV.e_crown ? 112 : 74);
const ICON = {
  rate: 'gauge-high',
  dmg: 'hammer',
  multi: 'arrows-split-up-and-left',
  pierce: 'arrow-right-long',
  ric: 'shuffle',
  move: 'person-running',
  dcd: 'battery-full',
  ddmg: 'scissors',
  mag: 'magnet',
  hp: 'shield-halved',
  regen: 'heart-pulse',
  orb: 'circle-notch',
  arc: 'bolt',
  boom: 'bomb',
  crit: 'bullseye',
  vamp: 'droplet',
  mis: 'rocket',
  las: 'wave-square',
  mine: 'circle-dot',
  aura: 'sun',
  nova: 'circle-radiation',
  cryo: 'snowflake',
  shield: 'shield',
  frag: 'burst',
  drone: 'robot',
  sky: 'cloud-bolt',
  big: 'up-right-and-down-left-from-center',
  fury: 'face-angry',
  chrono: 'stopwatch',
  phoenix: 'dove',
  fever: 'temperature-high',
  hole: 'tornado',
  cdmg: 'skull',
  bspd: 'forward',
  range: 'location-crosshairs',
  xpg: 'book-open',
  arm: 'shield-heart',
  thorn: 'certificate',
  dodge: 'wind',
  kb: 'hand-back-fist',
  exec: 'skull-crossbones',
  haste: 'hourglass-half',
  dashc: 'forward-fast',
  ghost: 'ghost',
  combo: 'chart-line',
  luck: 'dice',
  area: 'expand',
  troph: 'trophy',
  mag2: 'gem',
  scorem: 'star',
  burn: 'fire',
  poison: 'flask',
  bleed: 'syringe',
  mark: 'eye',
  echo: 'clone',
  spore: 'virus',
  soul: 'feather',
  chainex: 'explosion',
  shatter: 'icicles',
  leech: 'hand-holding-droplet',
  overk: 'arrows-turn-right',
  stun: 'circle-exclamation',
  ring: 'ring',
  shot: 'gun',
  boom2: 'rotate',
  spiral: 'hurricane',
  art: 'crosshairs',
  meteor: 'meteor',
  turret: 'chess-rook',
  fire: 'fire-flame-curved',
  poisonc: 'biohazard',
  frostf: 'temperature-low',
  whip: 'khanda',
  moon: 'moon',
  beam4: 'circle-nodes',
  beat: 'music',
  spear: 'location-arrow',
  decoy: 'mask',
  tesla: 'bolt-lightning',
  blades: 'compact-disc',
  grav: 'atom',
  mirror: 'arrows-left-right',
  dashfire: 'shoe-prints',
  dashnova: 'person-burst',
  dashkill: 'paw',
  heal: 'heart',
  mega: 'infinity'
};
const ic = (id, c = '') => `<span class="ic ${c}"><i class="fa-solid fa-${ICON[id] || 'crown'}"></i></span>`;
function hudPowers() {
  const ne = EVO.filter(v => EV[v.id]).length,
    nm = MEGA.filter(v => EV[v.id]).length;
  $('pw').innerHTML =
    (nm
      ? `<span class="ic mg" title="${MEGA.filter(v => EV[v.id])
          .map(v => v.n + ' : ' + SDS(v))
          .slice(0, 30)
          .join('\n')}"><i class="fa-solid fa-infinity"></i><b>${nm}</b></span>`
      : '') +
    (ne
      ? `<span class="ic crown" title="${EVO.filter(v => EV[v.id])
          .map(v => v.n + ' : ' + SDS(v))
          .slice(0, 30)
          .join('\n')}"><i class="fa-solid fa-crown"></i><b>${ne}</b></span>`
      : '') +
    UP.filter(u => TK[u.id])
      .map(
        u =>
          `<span class="ic${TK[u.id] >= u.max ? ' mx' : ''}" title="${u.n} : ${u.d}"><i class="fa-solid fa-${ICON[u.id]}"></i><b>${TK[u.id]}</b></span>`
      )
      .join('');
}
const HEAL = {
  id: 'heal',
  n: 'Réparation',
  d: 'Soin complet.',
  max: 999,
  f: () => {
    P.hp = P.mhp;
  }
};

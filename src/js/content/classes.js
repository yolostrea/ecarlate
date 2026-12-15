/* classes */
const CLS = [
  {
    id: 'pilote',
    n: 'Pilote',
    ic: 'jet-fighter',
    c: 0,
    d: 'Équilibré, sans pouvoir de départ.',
    start: {},
    mod: () => {}
  },
  {
    id: 'artil',
    n: 'Artilleur',
    ic: 'rocket',
    c: 300,
    d: 'Démarre avec Missiles et Détonation. 10 % plus lent.',
    start: { mis: 1, boom: 1 },
    mod: () => {
      S.move *= 0.9;
    }
  },
  {
    id: 'spectre',
    n: 'Spectre',
    ic: 'ghost',
    c: 400,
    d: 'Esquive 2 et Fantôme. Dash 30 % plus fréquent, −20 PV.',
    start: { dodge: 2, ghost: 1 },
    mod: () => {
      S.dashCd *= 0.7;
      P.mhp -= 20;
    }
  },
  {
    id: 'pyro',
    n: 'Pyromane',
    ic: 'fire',
    c: 400,
    d: 'Incendiaire 2 et Traînée de feu.',
    start: { burn: 2, fire: 1 },
    mod: () => {}
  },
  {
    id: 'elec',
    n: 'Électron',
    ic: 'bolt',
    c: 500,
    d: 'Arc électrique 2 et Bobine Tesla.',
    start: { arc: 2, tesla: 1 },
    mod: () => {}
  },
  {
    id: 'titan',
    n: 'Titan',
    ic: 'shield-halved',
    c: 600,
    d: '+60 PV, Plaques 2 et Épines. Tire 15 % plus lentement.',
    start: { arm: 2, thorn: 1 },
    mod: () => {
      P.mhp += 60;
      S.rate *= 1.15;
    }
  },
  {
    id: 'necro',
    n: 'Nécromancien',
    ic: 'skull',
    c: 700,
    d: 'Âmes 2, Spores et Vampirisme.',
    start: { soul: 2, spore: 1, vamp: 1 },
    mod: () => {}
  },
  {
    id: 'chrono',
    n: 'Chronomancien',
    ic: 'hourglass-half',
    c: 800,
    d: 'Chronos 2, Hâte et Givre.',
    start: { chrono: 2, haste: 1, frostf: 1 },
    mod: () => {}
  },
  {
    id: 'dj',
    n: 'DJ',
    ic: 'music',
    c: 1000,
    d: 'Battement 2 et Onde de choc : tu frappes sur le kick.',
    start: { beat: 2, nova: 1 },
    mod: () => {}
  },
  {
    id: 'arsenal',
    n: 'Arsenal',
    ic: 'gun',
    c: 1200,
    d: 'Éventail, Chevrotine et Miroir. −30 PV.',
    start: { multi: 1, shot: 1, mirror: 1 },
    mod: () => {
      P.mhp -= 30;
    }
  }
];
CLS.push(
  {
    id: 'sniper',
    r: 'c',
    n: 'Tireur d’élite',
    ic: 'crosshairs',
    d: 'Longue portée 2, Point faible et Vélocité. +40 % de dégâts, tire 15 % plus lentement.',
    start: { range: 2, crit: 1, bspd: 1 },
    mod: () => {
      S.rate *= 1.15;
      S.dmg *= 1.4;
    }
  },
  {
    id: 'medic',
    r: 'c',
    n: 'Médecin',
    ic: 'kit-medical',
    d: 'Nanites 2 et Cristaux vitaux. +20 PV.',
    start: { regen: 2, mag2: 1 },
    mod: () => {
      P.mhp += 20;
    }
  },
  {
    id: 'eclair',
    r: 'c',
    n: 'Éclaireur',
    ic: 'person-running',
    d: 'Propulseurs 2 et Double dash. −10 PV.',
    start: { move: 2, dashc: 1 },
    mod: () => {
      P.mhp -= 10;
    }
  },
  {
    id: 'sapeur',
    r: 'c',
    n: 'Sapeur',
    ic: 'bomb',
    d: 'Mines 2 et Réaction en chaîne.',
    start: { mine: 2, chainex: 1 },
    mod: () => {}
  },
  {
    id: 'chasseur',
    r: 'c',
    n: 'Chasseur',
    ic: 'bullseye',
    d: 'Missiles traqueurs et Marque 2.',
    start: { mis: 1, mark: 2 },
    mod: () => {}
  },
  {
    id: 'gladia',
    r: 'c',
    n: 'Gladiateur',
    ic: 'shield',
    d: 'Fouet 2 et Impact. +20 PV.',
    start: { whip: 2, kb: 1 },
    mod: () => {
      P.mhp += 20;
    }
  },
  {
    id: 'alchi',
    r: 'r',
    n: 'Alchimiste',
    ic: 'flask',
    d: 'Venin 2 et Nuage toxique.',
    start: { poison: 2, poisonc: 1 },
    mod: () => {}
  },
  {
    id: 'cryo',
    r: 'r',
    n: 'Cryomancien',
    ic: 'snowflake',
    d: 'Cryo 2, Givre et Éclatement.',
    start: { cryo: 2, frostf: 1, shatter: 1 },
    mod: () => {}
  },
  {
    id: 'inge',
    r: 'r',
    n: 'Ingénieur',
    ic: 'screwdriver-wrench',
    d: 'Tourelle 2 et Drone.',
    start: { turret: 2, drone: 1 },
    mod: () => {}
  },
  {
    id: 'boucher',
    r: 'r',
    n: 'Boucher',
    ic: 'droplet',
    d: 'Hémorragie 2 et Sangsue.',
    start: { bleed: 2, leech: 1 },
    mod: () => {}
  },
  {
    id: 'lancier',
    r: 'r',
    n: 'Lancier',
    ic: 'location-arrow',
    d: 'Javelot 2 et Perforant.',
    start: { spear: 2, pierce: 1 },
    mod: () => {}
  },
  {
    id: 'orbit',
    r: 'r',
    n: 'Orbiteur',
    ic: 'circle-nodes',
    d: 'Satellites 2 et Lunes.',
    start: { orb: 2, moon: 1 },
    mod: () => {}
  },
  {
    id: 'flambeur',
    r: 'r',
    n: 'Flambeur',
    ic: 'dice',
    d: 'Chance 3 et Showman. +10 % de critique.',
    start: { luck: 3, scorem: 1 },
    mod: () => {
      S.crit += 0.1;
    }
  },
  {
    id: 'scies',
    r: 'e',
    n: 'Seigneur des scies',
    ic: 'gear',
    d: 'Scies 2, Boomerang et Ricochet.',
    start: { blades: 2, boom2: 1, ric: 1 },
    mod: () => {}
  },
  {
    id: 'orage',
    r: 'e',
    n: 'Invocateur d’orage',
    ic: 'cloud-bolt',
    d: 'Foudre céleste 2, Arc électrique et Bobine Tesla.',
    start: { sky: 2, arc: 1, tesla: 1 },
    mod: () => {}
  },
  {
    id: 'bourreau',
    r: 'e',
    n: 'Bourreau',
    ic: 'skull-crossbones',
    d: 'Exécution 2, Massacre et Surpuissance.',
    start: { exec: 2, cdmg: 1, overk: 1 },
    mod: () => {}
  },
  {
    id: 'lamedash',
    r: 'e',
    n: 'Lame-dash',
    ic: 'wind',
    d: 'Surcharge 2, Faucheuse 2 et Atterrissage. Dash 25 % plus fréquent.',
    start: { dcd: 2, ddmg: 2, dashnova: 1 },
    mod: () => {
      S.dashCd *= 0.75;
    }
  },
  {
    id: 'brasier',
    r: 'e',
    n: 'Prêtre du brasier',
    ic: 'fire-flame-curved',
    d: 'Cercle de feu 2 et Champ brûlant 2.',
    start: { ring: 2, aura: 2 },
    mod: () => {}
  },
  {
    id: 'gravi',
    r: 'e',
    n: 'Gravitomancien',
    ic: 'circle-half-stroke',
    d: 'Trou noir, Pulsar et Démesure.',
    start: { hole: 1, grav: 1, area: 1 },
    mod: () => {}
  },
  {
    id: 'archonte',
    r: 'l',
    n: 'Archonte',
    ic: 'crown',
    d: 'Rayon 2, Croix laser et Point faible 2.',
    start: { las: 2, beam4: 1, crit: 2 },
    mod: () => {}
  },
  {
    id: 'berserk',
    r: 'l',
    n: 'Berserker',
    ic: 'hand-fist',
    d: 'Fureur 2, Adrénaline 2 et Vampirisme. +25 % de dégâts, −30 PV.',
    start: { fury: 2, combo: 2, vamp: 1 },
    mod: () => {
      P.mhp -= 30;
      S.dmg *= 1.25;
    }
  },
  {
    id: 'marion',
    r: 'l',
    n: 'Marionnettiste',
    ic: 'masks-theater',
    d: 'Leurre 2, Âmes 2 et Fantôme.',
    start: { decoy: 2, soul: 2, ghost: 1 },
    mod: () => {}
  },
  {
    id: 'artif',
    r: 'l',
    n: 'Artificier',
    ic: 'burst',
    d: 'Artillerie 2, Météores et Fragmentation.',
    start: { art: 2, meteor: 1, frag: 1 },
    mod: () => {}
  },
  {
    id: 'avatar',
    r: 'm',
    n: 'Avatar écarlate',
    ic: 'star',
    d: 'Calibre 2, Cadence 2, Éventail et Spirale. +30 PV.',
    start: { dmg: 2, rate: 2, multi: 1, spiral: 1 },
    mod: () => {
      P.mhp += 30;
    }
  },
  {
    id: 'deusx',
    r: 'm',
    n: 'Dieu-machine',
    ic: 'robot',
    d: 'Drone 2, Tourelle 2, Missiles 2 et Bobine Tesla.',
    start: { drone: 2, turret: 2, mis: 2, tesla: 1 },
    mod: () => {}
  },
  {
    id: 'faucheur',
    r: 'm',
    n: 'Faucheuse',
    ic: 'skull',
    d: 'Âmes 2, Exécution 2, Vampirisme 2 et Hémorragie. −20 PV.',
    start: { soul: 2, exec: 2, vamp: 2, bleed: 1 },
    mod: () => {
      P.mhp -= 20;
    }
  }
);
{
  const CR = {
    pilote: 'c',
    artil: 'c',
    pyro: 'c',
    spectre: 'r',
    elec: 'r',
    titan: 'r',
    necro: 'e',
    chrono: 'e',
    dj: 'l',
    arsenal: 'l'
  };
  for (const c of CLS) {
    if (CR[c.id]) c.r = CR[c.id];
    if (c.c === undefined) c.c = 0;
  }
}

function cpTur(L, fol, rt, dm) {
  VX.push({
    x: P.x,
    y: P.y,
    l: L,
    m: L,
    fa: false,
    fol,
    c: 0,
    a: 0,
    d: v => {
      const px = v.fol ? P.x + Math.cos(time * 2) * 60 : v.x,
        py = v.fol ? P.y + Math.sin(time * 2) * 60 : v.y;
      ctx.translate(px - v.x, py - v.y);
      ctx.globalAlpha = Math.min(1, v.l * 3);
      ctx.rotate(v.a);
      ctx.fillStyle = '#0b0710';
      ctx.strokeStyle = bCol();
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = bCol();
      ctx.fillRect(4, -3, 16, 6);
    },
    u: (v, dt) => {
      const px = v.fol ? P.x + Math.cos(time * 2) * 60 : v.x,
        py = v.fol ? P.y + Math.sin(time * 2) * 60 : v.y;
      v.c -= dt;
      const e = nearest(px, py, 450);
      if (e) {
        v.a = Math.atan2(e.y - py, e.x - px);
        if (v.c <= 0) {
          v.c = rt;
          B.push({
            x: px,
            y: py,
            vx: Math.cos(v.a) * S.spd,
            vy: Math.sin(v.a) * S.spd,
            l: S.blife,
            p: 0,
            rc: 0,
            h: [],
            dm,
            r: 4
          });
        }
      }
    }
  });
}
function cpRing(dt, dr, hit) {
  if (!P.cpv || !VX.includes(P.cpv)) {
    P.cpv = {
      x: P.x,
      y: P.y,
      l: 1e9,
      m: 1e9,
      fa: false,
      d: v => {
        onP(v);
        dr();
      }
    };
    VX.push(P.cpv);
  }
  if ((P.cpt = (P.cpt || 0) - dt) <= 0) {
    P.cpt = 0.12;
    hit();
  }
}
const cpCd = (dt, t, f) => {
  if ((P.cpt = (P.cpt || 0) - dt) <= 0) {
    P.cpt = t;
    f();
  }
};
const PVS = {
  pilote: ['Une carte de plus à chaque passage de niveau.', { nc: 1 }],
  artil: [
    'Explosions 30 % plus grandes.',
    {
      st: () => {
        S.area *= 1.3;
      }
    }
  ],
  spectre: [
    'Après un dash, +50 % de dégâts pendant 1,2 s.',
    {
      dash: () => {
        P.cpb = 1.2;
      },
      dm: () => (P.cpb > 0 ? 1.5 : 1),
      tick: dt => {
        P.cpb = (P.cpb || 0) - dt;
      }
    }
  ],
  pyro: ['Les ennemis en feu subissent +30 % de dégâts.', { dm: e => (e.burn > 0 ? 1.3 : 1) }],
  elec: [
    'Toutes les 1,5 s, un éclair frappe l’ennemi le plus proche.',
    {
      tick: dt =>
        cpCd(dt, 1.5, () => {
          const e = nearest(P.x, P.y, 420);
          if (e) {
            BO.push({
              p: [
                [P.x, P.y],
                [e.x, e.y]
              ],
              l: 0.15,
              m: 0.15
            });
            hitE(e, S.dmg * 2.5, true);
            if (!e.dead) arc(e, S.dmg);
            sfx('zap');
          }
        })
    }
  ],
  titan: ['Subit 25 % de dégâts en moins.', { hurt: d => d * 0.75 }],
  necro: [
    '15 % des éliminations libèrent une âme chercheuse.',
    {
      kill: e => {
        if (R() < 0.15) {
          const a = R() * TAU;
          MS.push({ x: e.x, y: e.y, vx: Math.cos(a) * 250, vy: Math.sin(a) * 250, l: 3, tg: null });
        }
      }
    }
  ],
  chrono: [
    'Les ennemis à moins de 220 px sont ralentis.',
    {
      tick: dt =>
        cpCd(dt, 0.2, () => {
          for (const e of E)
            if (!e.dead && e.type !== 'boss' && hyp(e.x - P.x, e.y - P.y) < 220) e.slow = Math.max(e.slow || 0, 0.4);
        })
    }
  ],
  dj: [
    '+5 % de dégâts par tranche de 10 de combo (max +50 %).',
    { dm: () => 1 + Math.min(0.5, Math.floor(combo / 10) * 0.05) }
  ],
  arsenal: [
    'Tes balles ricochent une fois de plus.',
    {
      st: () => {
        S.ric++;
      }
    }
  ],
  sniper: [
    'Plus la cible est loin, plus tu frappes fort (jusqu’à +60 %).',
    { dm: e => 1 + Math.min(0.6, hyp(e.x - P.x, e.y - P.y) / 1000) }
  ],
  medic: [
    'Régénère 0,5 PV/s ; +5 PV par élite abattue.',
    {
      tick: dt => {
        P.hp = Math.min(P.mhp, P.hp + 0.5 * dt);
      },
      kill: e => {
        if (e.el) P.hp = Math.min(P.mhp, P.hp + 5);
      }
    }
  ],
  eclair: [
    '+15 % de vitesse et 12 % de chance d’esquiver un coup.',
    {
      st: () => {
        S.move *= 1.15;
      },
      hurt: d => (R() < 0.12 ? 0 : d)
    }
  ],
  sapeur: [
    'Toutes les 2,5 s, une charge explose là où tu te trouvais.',
    { tick: dt => cpCd(dt, 2.5, () => AR.push({ x: P.x, y: P.y, t: 1, m: 1, r: 110, d: S.dmg * 5 })) }
  ],
  chasseur: ['Élites et boss subissent +30 % de dégâts.', { dm: e => (e.el || e.type === 'boss' ? 1.3 : 1) }],
  gladia: [
    'Frappe en continu les ennemis à ton contact.',
    { tick: dt => cpCd(dt, 0.5, () => hitR(P.x, P.y, 75, S.dmg * 1.2)) }
  ],
  alchi: [
    'Les ennemis empoisonnés laissent un nuage toxique en mourant.',
    {
      kill: e => {
        if (e.psn > 0) ZN.push({ x: e.x, y: e.y, r: 55, l: 2, m: 2, d: S.dmg, k: 0, c: 'poison' });
      }
    }
  ],
  cryo: ['Les ennemis gelés ou ralentis subissent +35 % de dégâts.', { dm: e => (e.frz > 0 || e.slow > 0 ? 1.35 : 1) }],
  inge: ['Toutes les 8 s, pose une tourelle qui tire 6 s.', { tick: dt => cpCd(dt, 8, () => cpTur(6, 0, 0.35, 0.8)) }],
  boucher: [
    'Chaque élimination soigne 1 PV.',
    {
      kill: () => {
        P.hp = Math.min(P.mhp, P.hp + 1);
      }
    }
  ],
  lancier: [
    'Perforant +1 et balles 15 % plus rapides.',
    {
      st: () => {
        S.pierce++;
        S.spd *= 1.15;
      }
    }
  ],
  orbit: [
    'Trois lames tournent en permanence autour de toi.',
    {
      tick: dt =>
        cpRing(
          dt,
          () => {
            ctx.strokeStyle = bCol();
            ctx.fillStyle = '#0b0710';
            ctx.lineWidth = 2;
            for (let i = 0; i < 3; i++) {
              const a = time * 3 + (i * TAU) / 3;
              ctx.save();
              ctx.translate(Math.cos(a) * 90, Math.sin(a) * 90);
              ctx.rotate(time * 12);
              starP(4, 14, 5, 0);
              ctx.fill();
              ctx.stroke();
              ctx.restore();
            }
          },
          () => {
            for (let i = 0; i < 3; i++) {
              const a = time * 3 + (i * TAU) / 3;
              hitR(P.x + Math.cos(a) * 90, P.y + Math.sin(a) * 90, 16, S.dmg * 0.7);
            }
          }
        )
    }
  ],
  flambeur: ['5 % de chance qu’un coup inflige ×5 dégâts.', { dm: () => (R() < 0.05 ? 5 : 1) }],
  scies: ['+30 % de dégâts aux ennemis à moins de 160 px.', { dm: e => (hyp(e.x - P.x, e.y - P.y) < 160 ? 1.3 : 1) }],
  orage: ['Toutes les 4 s, la foudre frappe deux ennemis.', { tick: dt => cpCd(dt, 4, () => ACT2.sky(2)) }],
  bourreau: [
    'Achève d’un coup les ennemis (hors boss) sous 12 % PV.',
    { dm: e => (e.type !== 'boss' && e.hp < e.mhp * 0.12 ? 99 : 1) }
  ],
  lamedash: [
    'Ton dash tranche les ennemis traversés (×6 dégâts).',
    {
      dash: (dx, dy) => {
        hitL(P.x, P.y, P.x + dx * 230, P.y + dy * 230, 34, S.dmg * 6);
      }
    }
  ],
  brasier: [
    'Une aura de feu brûle les ennemis à moins de 130 px.',
    {
      tick: dt =>
        cpRing(
          dt,
          () => {
            ctx.strokeStyle = `rgba(255,106,61,${0.35 + pulse * 0.3})`;
            ctx.lineWidth = 3;
            ctx.setLineDash([10, 8]);
            ctx.lineDashOffset = time * 40;
            ctx.beginPath();
            ctx.arc(0, 0, 130, 0, TAU);
            ctx.stroke();
            ctx.setLineDash([]);
          },
          () => {
            for (const e of alive(130)) {
              e.burn = Math.max(e.burn || 0, 1.5);
              e.bd = Math.max(e.bd || 0, S.dmg * 0.4);
            }
            hitR(P.x, P.y, 130, S.dmg * 0.25);
          }
        )
    }
  ],
  gravi: [
    'Repousse les ennemis qui s’approchent à moins de 170 px.',
    {
      tick: dt => {
        for (const e of E)
          if (!e.dead && e.type !== 'boss') {
            const dx = e.x - P.x,
              dy = e.y - P.y,
              d = hyp(dx, dy);
            if (d < 170 && d > 1) {
              e.vx += (dx / d) * 900 * dt;
              e.vy += (dy / d) * 900 * dt;
            }
          }
      }
    }
  ],
  archonte: [
    '+15 % de critique, critiques 20 % plus forts.',
    {
      st: () => {
        S.crit += 0.15;
        S.cdm *= 1.2;
      }
    }
  ],
  berserk: ['+1 % de dégâts par % de PV manquant.', { dm: () => 1 + (1 - P.hp / P.mhp) }],
  marion: [
    'Quand tu es touché, un leurre fantôme explose 1 s plus tard.',
    {
      hurt: d => {
        fxv({
          l: 1,
          m: 1,
          fa: false,
          d: (v, k) => {
            ctx.globalAlpha = 0.7 - k * 0.4;
            ctx.rotate(P.a);
            ctx.scale(1.3, 1.3);
            ghostShip('#c9d3ea');
          },
          u: v => fx1(v, v => explode(v.x, v.y, 140, S.dmg * 8))
        });
        return d;
      }
    }
  ],
  artif: [
    '20 % des éliminations provoquent une explosion.',
    {
      kill: e => {
        if (R() < 0.2) explode(e.x, e.y, 75, S.dmg * 2.5);
      }
    }
  ],
  avatar: [
    'Tous les 10 niveaux : +10 % de dégâts et de cadence.',
    {
      st: () => {
        const k = 1 + 0.1 * Math.floor(lvl / 10);
        S.dmg *= k;
        S.rate /= k;
      }
    }
  ],
  deusx: [
    'Toutes les 6 s, un drone d’assaut t’escorte 6 s.',
    { tick: dt => cpCd(dt, 6, () => cpTur(6, 1, 0.25, 0.9)) }
  ],
  faucheur: [
    'Chaque élimination soigne 0,5 PV ; +40 % de dégâts sous 30 % PV.',
    {
      kill: () => {
        P.hp = Math.min(P.mhp, P.hp + 0.5);
      },
      dm: () => (P.hp < P.mhp * 0.3 ? 1.4 : 1)
    }
  ]
};
{
  const CC = { c: 300, r: 500, e: 800, l: 1200, m: 2000 };
  for (const c of CLS) {
    [c.pas, c.pv] = PVS[c.id];
    if (!c.c && c.id !== 'pilote') c.c = CC[c.r];
  }
}
const CLM = Object.fromEntries(CLS.map(c => [c.id, c]));

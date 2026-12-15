/* ---------- ÉVOLUTIONS GÉNÉRÉES + MÉGA-ÉVOLUTIONS ---------- */
const THM = Object.fromEntries(
  `rate|Rafale|de plomb|t|ring
dmg|Marteau|de guerre|h|boom
multi|Gerbe|d’éclats|t|ring
pierce|Percée|de pointe|h|spear
ric|Ricochet|de rebonds|h|blades
move|Course|du vent|d|nova
dcd|Surcharge|d’énergie|d|tesla
ddmg|Faux|de lames|d|blades
mag|Aimant|d’attraction|k|hole
hp|Rempart|d’acier|u|shield
regen|Sève|de vie|t|heal
orb|Orbite|de satellites|t|blades
arc|Arc|de foudre|h|tesla
boom|Détonation|de poudre|k|boom
crit|Œil|du tueur|h|laser
vamp|Soif|de sang|k|heal
mis|Salve|de missiles|t|mis
las|Rayon|de lumière|t|laser
mine|Piège|de mines|d|boom
aura|Halo|de braise|t|fire
nova|Onde|de choc|b|nova
cryo|Gel|de glace|h|ice
shield|Égide|du gardien|u|shield
frag|Éclat|de shrapnel|h|ring
drone|Escadron|de drones|t|mis
sky|Orage|du ciel|t|sky
big|Obus|de gros calibre|h|boom
fury|Rage|du berserker|u|nova
chrono|Horloge|du temps|u|ice
phoenix|Phénix|de cendres|u|fire
fever|Fièvre|du combo|k|ring
hole|Abîme|du néant|t|hole
cdmg|Massacre|de carnage|h|boom
bspd|Vélocité|de l’éclair|h|spear
range|Portée|du sniper|h|spear
xpg|Savoir|des anciens|k|souls
arm|Armure|de plaques|u|shield
thorn|Épine|de ronces|u|blades
dodge|Esquive|de brume|u|nova
kb|Poing|de titan|h|nova
exec|Couperet|du bourreau|k|blades
haste|Hâte|de l’instant|t|tesla
dashc|Élan|de l’ombre|d|blades
ghost|Spectre|des limbes|u|souls
combo|Frénésie|de l’adrénaline|k|nova
luck|Fortune|du hasard|k|meteor
area|Démesure|des géants|t|nova
troph|Trophée|du chasseur|k|heal
mag2|Cristal|de quartz|k|heal
scorem|Spectacle|des projecteurs|k|laser
burn|Brasier|de feu|h|fire
poison|Venin|de vipère|h|poison
bleed|Saignée|des veines|h|blades
mark|Marque|de la proie|h|laser
echo|Écho|de résonance|h|ring
spore|Spore|de la ruche|k|poison
soul|Âme|des défunts|k|souls
chainex|Réaction|de fission|k|boom
shatter|Éclatement|de cristal|k|ice
leech|Sangsue|du marais|h|heal
overk|Excès|de puissance|k|boom
stun|Choc|de tonnerre|h|tesla
ring|Cercle|de flammes|t|ring
shot|Chevrotine|de plombs|t|ring
boom2|Boomerang|du retour|t|blades
spiral|Spirale|du vortex|t|ring
art|Barrage|d’artillerie|t|meteor
meteor|Météore|des étoiles|t|meteor
turret|Bastion|de tourelles|t|mis
fire|Traînée|de flammes vives|d|fire
poisonc|Nuage|de toxines|t|poison
frostf|Blizzard|du nord|t|ice
whip|Fouet|de chaînes|t|blades
moon|Lune|de minuit|t|meteor
beam4|Croix|de lasers|t|laser
beat|Battement|des basses|b|nova
spear|Javelot|des dieux|t|spear
decoy|Leurre|du mirage|u|boom
tesla|Bobine|de Tesla|t|tesla
blades|Scie|de fer|t|blades
grav|Pulsar|de gravité|t|hole
mirror|Miroir|des reflets|h|ring
dashfire|Sillage|de braises|d|fire
dashnova|Impact|du météore|d|nova
dashkill|Prédateur|de la jungle|k|souls`
    .split('\n')
    .map(l => {
      const [k, n, g, tr, a] = l.split('|');
      return [k, { n, g, tr, a }];
    })
);
const TRT = {
  k: ['kill', 0.12, 0.35],
  h: ['hit', 0.04, 0.5],
  t: ['timer', 1, 5],
  d: ['dash', 1, 0.3],
  u: ['hurt', 1, 1],
  b: ['beat', 0.35, 0.3]
};
const TRS = { k: 'Élimination', h: 'Impact', t: 'Toutes les 5 s', d: 'Dash', u: 'Touché', b: 'Kick' },
  SDS = v => v.sd || v.d;
const trTxt = (t, m) =>
  ({
    k: `À chaque élimination (${Math.round(0.12 * m * 100)} %)`,
    h: `À l’impact (${Math.round(0.04 * m * 100)} %)`,
    t: `Toutes les ${m > 1 ? 3 : 5} s`,
    d: 'À chaque dash',
    u: 'Quand tu es touché',
    b: `Sur le kick (${Math.min(100, Math.round(0.35 * m * 100))} %)`
  })[t];
const ACTT = {
  nova: 'onde de choc',
  sky: 'foudre du ciel',
  mis: 'salve de missiles',
  ring: 'cercle de balles',
  meteor: 'pluie de météores',
  fire: 'brasier au sol',
  poison: 'nuage toxique',
  ice: 'vague de gel',
  boom: 'explosion',
  blades: 'scies rebondissantes',
  tesla: 'arc électrique',
  hole: 'mini trou noir',
  heal: 'soin',
  shield: 'bouclier',
  laser: 'croix laser',
  souls: 'âmes chasseuses',
  spear: 'javelots'
};
const BUFF = [
  ['+8 % de dégâts', () => (S.dmg *= 1.08)],
  ['tir 6 % plus rapide', () => (S.rate *= 0.94)],
  ['zones +8 %', () => (S.area *= 1.08)],
  [
    '+20 PV max',
    () => {
      P.mhp += 20;
      P.hp += 20;
    }
  ],
  ['+4 % de critique', () => (S.crit += 0.04)],
  ['pouvoirs 6 % plus rapides', () => (S.cdr *= 0.94)],
  ['+5 % de vitesse', () => (S.move *= 1.05)],
  ['aimant +15 %', () => (S.mag *= 1.15)]
];
const MBUFF = [
  ['+22 % de dégâts', () => (S.dmg *= 1.22)],
  ['tir 15 % plus rapide', () => (S.rate *= 0.85)],
  ['zones +20 %', () => (S.area *= 1.2)],
  [
    '+60 PV max',
    () => {
      P.mhp += 60;
      P.hp += 60;
    }
  ],
  ['+10 % de critique', () => (S.crit += 0.1)],
  ['pouvoirs 15 % plus rapides', () => (S.cdr *= 0.85)],
  ['+12 % de vitesse', () => (S.move *= 1.12)],
  ['+1 projectile', () => S.multi++]
];
function rng(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* skins */
const SHAPES = {
  arrow: [
    [17, 0],
    [-11, 11],
    [-6, 0],
    [-11, -11]
  ],
  delta: [
    [18, 0],
    [-12, 13],
    [-8, 0],
    [-12, -13]
  ],
  aile: [
    [16, 0],
    [2, 4],
    [-12, 14],
    [-6, 0],
    [-12, -14],
    [2, -4]
  ],
  dart: [
    [21, 0],
    [-8, 6],
    [-14, 0],
    [-8, -6]
  ],
  croix: [
    [16, 0],
    [4, 4],
    [0, 14],
    [-4, 4],
    [-12, 0],
    [-4, -4],
    [0, -14],
    [4, -4]
  ]
};
const SKN = {
  ecarlate: { n: 'Écarlate', c: 0, f: WHITE, s: RED, k: RED, sh: 'arrow', b: RED },
  nuit: { n: 'Nuit', c: 150, f: '#07040a', s: WHITE, k: WHITE, sh: 'arrow', b: '#8c93a8' },
  bordeaux: { n: 'Bordeaux', c: 200, f: BX, s: RED, k: WHITE, sh: 'delta', b: '#b0122e' },
  glace: { n: 'Glace', c: 300, f: '#e3f4ff', s: '#7cc7f2', k: '#ffffff', sh: 'dart', b: '#4fb4f0' },
  or: { n: 'Or blanc', c: 400, f: '#f3d98a', s: '#b8860b', k: '#ffffff', sh: 'aile', b: '#e0a92a' },
  acide: { n: 'Acide', c: 400, f: '#c8ff3d', s: '#4d7c0f', k: '#ffffff', sh: 'delta', b: '#8fe01f' },
  obsi: { n: 'Obsidienne', c: 500, f: '#000000', s: RED, k: RED, sh: 'aile', b: '#8a0016' },
  spectre: { n: 'Spectre', c: 600, f: 'rgba(255,255,255,.22)', s: '#ffffff', k: '#ffffff', sh: 'dart', b: '#c9d3ea' },
  etoile: { n: 'Étoile', c: 700, f: WHITE, s: '#ffd36b', k: '#ffd36b', sh: 'croix', b: '#ffd36b' },
  prisme: { n: 'Prisme', c: 1000, f: WHITE, s: 'hue', k: 'hue', sh: 'aile', b: 'hue' },
  roi: { n: 'Roi des boss', c: -1, f: WHITE, s: '#ffd36b', k: RED, sh: 'croix', b: '#ffd36b', ach: 'ball' },
  legende: { n: 'Légende', c: -1, f: RED, s: WHITE, k: '#000', sh: 'delta', b: '#ffffff', ach: 'w30' }
};
Object.assign(SHAPES, {
  needle: [
    [24, 0],
    [-10, 4],
    [-14, 0],
    [-10, -4]
  ],
  hex: [
    [20, 0],
    [8, 11],
    [-8, 11],
    [-14, 0],
    [-8, -11],
    [8, -11]
  ],
  stealth: [
    [18, 0],
    [-4, 6],
    [-12, 16],
    [-8, 4],
    [-14, 0],
    [-8, -4],
    [-12, -16],
    [-4, -6]
  ],
  manta: [
    [14, 0],
    [4, 8],
    [-6, 18],
    [-4, 6],
    [-14, 3],
    [-14, -3],
    [-4, -6],
    [-6, -18],
    [4, -8]
  ],
  claw: [
    [18, 0],
    [6, 5],
    [10, 14],
    [-4, 8],
    [-12, 12],
    [-8, 0],
    [-12, -12],
    [-4, -8],
    [10, -14],
    [6, -5]
  ],
  bat: [
    [14, 0],
    [0, 6],
    [-4, 16],
    [-8, 10],
    [-14, 14],
    [-10, 0],
    [-14, -14],
    [-8, -10],
    [-4, -16],
    [0, -6]
  ],
  shard: [
    [20, 0],
    [2, 9],
    [-4, 4],
    [-14, 8],
    [-8, 0],
    [-14, -8],
    [-4, -4],
    [2, -9]
  ],
  crown: [
    [16, 0],
    [6, 6],
    [2, 15],
    [-4, 8],
    [-10, 14],
    [-8, 0],
    [-10, -14],
    [-4, -8],
    [2, -15],
    [6, -6]
  ],
  fang: [
    [22, 0],
    [0, 5],
    [-6, 13],
    [-10, 4],
    [-14, 0],
    [-10, -4],
    [-6, -13],
    [0, -5]
  ],
  star: [
    [18, 0],
    [4, 4],
    [6, 14],
    [-2, 6],
    [-12, 8],
    [-6, 0],
    [-12, -8],
    [-2, -6],
    [6, -14],
    [4, -4]
  ]
});
{
  const SR = {
    ecarlate: 'c',
    nuit: 'c',
    bordeaux: 'c',
    glace: 'r',
    or: 'r',
    acide: 'r',
    obsi: 'e',
    spectre: 'e',
    etoile: 'e',
    prisme: 'l',
    roi: 'l',
    legende: 'm'
  };
  for (const k in SR) SKN[k].r = SR[k];
  SKN.obsi.fx = 'glow';
  SKN.etoile.fx = 'star';
  SKN.prisme.fx = 'ring';
  SKN.roi.fx = 'halo';
  SKN.legende.fx = 'myth';
  for (const [id, n, r, f, s, k, sh, b, fx, g, au] of [
    ['cendre', 'Cendre', 'c', '#3a3a40', '#9aa3b5', '#ffffff', 'arrow', '#9aa3b5'],
    ['acier', 'Acier', 'c', '#c8cdd6', '#5b6270', '#ffffff', 'delta', '#c8cdd6'],
    ['sable', 'Sable', 'c', '#e8d6a8', '#8a6a1c', '#ffffff', 'dart', '#e8d6a8'],
    ['olive', 'Olive', 'c', '#556b2f', '#c8d49a', '#ffffff', 'arrow', '#9bb04a'],
    ['marine', 'Marine', 'c', '#0d2340', '#4fa8e0', '#ffffff', 'delta', '#4fa8e0'],
    ['rouille', 'Rouille', 'c', '#7a3a1a', '#e07a3a', '#ffffff', 'aile', '#e07a3a'],
    ['craie', 'Craie', 'c', '#f6f1ee', '#9aa3b5', '#000000', 'needle', '#f6f1ee'],
    ['charbon', 'Charbon', 'c', '#111111', '#555555', '#ff6a3d', 'hex', '#ff6a3d'],
    ['jade', 'Jade', 'c', '#2e8b6a', '#9fe0c8', '#ffffff', 'dart', '#5fd0a8'],
    ['ardoise', 'Ardoise', 'c', '#2a3340', '#7c8aa0', '#c8d0dc', 'stealth', '#7c8aa0'],
    ['cuivre', 'Cuivre', 'c', '#b06a3a', '#ffd0a0', '#ffffff', 'delta', '#e09a5a'],
    ['brume', 'Brume', 'c', 'rgba(200,210,230,.4)', '#c8d0dc', '#ffffff', 'manta', '#c8d0dc'],
    ['cobalt', 'Cobalt', 'r', '#0a3aa0', '#6ea9ff', '#ffffff', 'needle', '#6ea9ff', '', '#02102e'],
    ['toxine', 'Toxine', 'r', '#1a2a05', '#8fe01f', '#c8ff3d', 'claw', '#8fe01f', '', '#8fe01f'],
    ['aurore', 'Aurore', 'r', '#ffb020', '#ffffff', '#ffffff', 'manta', '#ffb020', '', '#ff2340'],
    ['abysse', 'Abysse', 'r', '#02101e', '#2fd0e0', '#2fd0e0', 'bat', '#2fd0e0', '', '#0a3a4a'],
    ['lave', 'Lave', 'r', '#2a0500', '#ffb020', '#ffb020', 'claw', '#ff6a3d', '', '#ff6a3d'],
    ['foudre', 'Foudre', 'r', '#ffffff', '#6ea9ff', '#6ea9ff', 'shard', '#6ea9ff', '', '#bcd6ff'],
    ['emeraude', 'Émeraude', 'r', '#0f6a3a', '#c8ffe0', '#ffffff', 'hex', '#5fd0a8', '', '#5fd0a8'],
    ['crepuscule', 'Crépuscule', 'r', '#3a1a5a', '#ffd36b', '#ffd36b', 'aile', '#ffb020', '', '#ffb020'],
    ['banquise', 'Banquise', 'r', '#ffffff', '#2a6a9a', '#2a6a9a', 'stealth', '#7cc7f2', '', '#7cc7f2'],
    ['ecaille', 'Écaille de dragon', 'e', '#3a0008', '#ffb020', '#ffb020', 'claw', '#ff6a3d', 'flm', '#ff2340'],
    ['zenith', 'Zénith', 'e', '#ffffff', '#ffffff', '#ffd36b', 'crown', '#ffd36b', 'glow', '#ffd36b'],
    ['ombrelame', 'Ombre-lame', 'e', '#000000', '#a970ff', '#a970ff', 'fang', '#a970ff', 'glow'],
    ['tempete', 'Tempête', 'e', '#0a1a3a', '#ffffff', '#6ea9ff', 'shard', '#6ea9ff', 'orb', '#6ea9ff'],
    ['venin', 'Venin', 'e', '#0a1a00', '#c8ff3d', '#c8ff3d', 'bat', '#8fe01f', 'glow'],
    ['plasma', 'Plasma', 'e', '#ffffff', '#2fd0e0', '#2fd0e0', 'manta', '#2fd0e0', 'pul', '#2fd0e0'],
    ['cyber', 'Cyber', 'e', '#000000', '#2fd0e0', '#ff2340', 'hex', '#2fd0e0', 'ring'],
    ['phenix', 'Phénix', 'l', '#ffb020', '#fff6d0', '#ffffff', 'aile', '#ff8a3d', 'flm2', '#ff2340'],
    ['seraphin', 'Séraphin', 'l', '#ffffff', '#ffd36b', '#ffd36b', 'crown', '#ffd36b', 'halo', '#ffd36b'],
    ['nebuleuse', 'Nébuleuse', 'l', '#0a0420', '#a970ff', '#6ea9ff', 'star', '#6ea9ff', 'star', '#4fa8e0'],
    ['kraken', 'Kraken', 'l', '#02101e', '#2fd0e0', '#2fd0e0', 'bat', '#2fd0e0', 'orb', '#0a5a6a'],
    ['forge', 'Forge', 'l', '#1a1a1a', '#ffb020', '#ff6a3d', 'fang', '#ff6a3d', 'flm2', '#ff6a3d'],
    ['givre', 'Cœur de givre', 'l', '#e3f4ff', '#ffffff', '#4fa8e0', 'star', '#7cc7f2', 'star', '#4fa8e0'],
    ['eclipse', 'Éclipse', 'l', '#000000', '#ffd36b', '#000000', 'croix', '#ffd36b', 'halo'],
    [
      'absolue',
      'Écarlate absolue',
      'm',
      '#ff2340',
      '#ffffff',
      '#ffffff',
      'fang',
      '#ff2340',
      'myth',
      '#3a0008',
      '#ff2340'
    ],
    ['neant', 'Néant', 'm', '#000000', '#ffffff', '#ffffff', 'star', '#ffffff', 'void'],
    ['omega', 'Oméga', 'm', '#ffffff', 'hue', 'hue', 'crown', 'hue', 'myth', '', '#ffffff'],
    [
      'couronne',
      'Couronne de sang',
      'm',
      '#5a000c',
      '#ffd36b',
      '#ffd36b',
      'crown',
      '#ffd36b',
      'myth',
      '#ff2340',
      '#ff2340'
    ]
  ])
    SKN[id] = { n, c: 0, r, f, s, k, sh, b, fx, g, au };
}

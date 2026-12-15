/* menus */
const gem = n => `<span class="cost"><i class="fa-solid fa-gem"></i> ${fmt(n)}</span>`;
function refreshTitle() {
  {
    const mm = modMul(modsOf(PF.mods));
    $('bmods').textContent = mm > 1 ? 'MODIFICATEURS · FRAGMENTS ×' + mm.toFixed(2) : 'MODIFICATEURS';
    const c = dailyCfg(),
      D = PF.daily && PF.daily.dk === c.dk ? PF.daily : null;
    $('jourI').textContent =
      D && D.done ? 'Fait · record ' + fmt(D.best) : 'Classe et modificateurs imposés · récompense dispo';
  }
  if (st === 'title') runSkin = SKN[PF.skin] ? PF.skin : 'ecarlate';
  const r = loadRun();
  $('cont').hidden = !r;
  if (r) $('contI').textContent = `Vague ${r.wave} · ${CLM[r.cls || 'pilote'].n} · ${fmt(r.score)} pts`;
  $('mpts').innerHTML = `<i class="fa-solid fa-gem"></i>${fmt(PF.pts)} fragments`;
  $('mcls').innerHTML = `Classe : <b>${CLM[PF.cls].n}</b> · Skin : <b>${SKN[PF.skin].n}</b>`;
  const q = qReady();
  $('bq').hidden = !q;
  $('bq').textContent = q;
  const na = ACH.length - Object.keys(PF.ach).length;
  $('ba').hidden = false;
  $('ba').textContent = Object.keys(PF.ach).length + '/' + ACH.length;
  $('trec').textContent = best ? 'Record : ' + fmt(best) : '';
}
let MT = '',
  IT = 'p';
const MTN = {
  jour: 'Défi du jour',
  mods: 'Modificateurs',
  defis: 'Défis',
  classes: 'Classes',
  skins: 'Skins',
  gacha: 'Invocation',
  quetes: 'Quêtes',
  succes: 'Succès',
  index: 'Index',
  stats: 'Statistiques',
  options: 'Options',
  aide: 'Comment jouer'
};
function openMenu(t) {
  MT = t;
  $('mtitle').textContent = MTN[t];
  renderMenu();
  show('menu');
  $('mbody').scrollTop = 0;
}
function renderMenu() {
  const b = $('mbody');
  $('mpts2').innerHTML = `<i class="fa-solid fa-gem"></i>${fmt(PF.pts)}`;
  let h = '';
  if (MT === 'mods') {
    const on = new Set(PF.mods || []);
    h = `<p style="color:var(--dim);margin:0 0 14px">Rends tes parties plus dures pour gagner plus de fragments. S’applique aux nouvelles parties, pas aux défis. Total actuel : <b style="color:var(--ink)">fragments ×${modMul(modsOf(PF.mods)).toFixed(2)}</b></p><div class="cards">${MODS.map(m => `<div class="it${on.has(m[0]) ? ' on' : ''}"><b>${m[1]}</b><p>${m[2]}</p><p>+${Math.round(m[3] * 100)} % de fragments</p><div class="r2"><button class="mini" data-a="mod:${m[0]}">${on.has(m[0]) ? 'RETIRER' : 'ACTIVER'}</button></div></div>`).join('')}</div>`;
  } else if (MT === 'jour') {
    const c = dailyCfg(),
      D = PF.daily && PF.daily.dk === c.dk ? PF.daily : {},
      C = CLS.find(x => x.id === c.cls);
    h = `<div class="cards"><div class="it on"><span class="ic"><i class="fa-solid fa-${C.ic}"></i></span><b>${new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</b><p>Classe imposée : <b style="color:var(--ink)">${C.n}</b><br>${c.ms
      .map(k => {
        const m = MODS.find(x => x[0] === k);
        return `<b style="color:var(--red)">${m[1]}</b> · ${m[2]}`;
      })
      .join(
        '<br>'
      )}</p><p>Même défi pour tout le monde aujourd’hui. Première partie du jour : +100 à 400 fragments selon ton score, en plus du bonus des modificateurs.</p><p>${D.best ? 'Meilleur score aujourd’hui : <b style="color:var(--ink)">' + fmt(D.best) + '</b>' : 'Pas encore joué aujourd’hui'}${D.done ? ' · récompense obtenue' : ''}</p><div class="r2"><button class="mini" data-a="daily">JOUER</button></div></div></div>`;
  } else if (MT === 'defis') {
    const pd = PF.def || {};
    h = `<p style="color:var(--dim);margin:0 0 14px">Boss inédits, stats et pouvoirs imposés. Pas de vagues ni de niveaux : toi contre lui. Trois étoiles par défi : victoire, victoire rapide, victoire sans être touché.</p><div class="cards">${DEFS.map(
      D => {
        const r = pd[D.id] || {},
          K = BOSSK[D.bk],
          c = CLS.find(x => x.id === D.cls);
        return `<div class="it${r.done ? ' on' : ''}"><span class="ic"><i class="fa-solid fa-${D.ic}"></i></span><b>${D.n}</b><p><b style="color:var(--red)">${D.twin ? 'Sœur écarlate et sœur blanche' : K.n}</b> · ${D.d}</p><p>${c ? c.n : ''} · ${Object.keys(
          D.tk
        )
          .map(k => ic(k, 'sm'))
          .join(
            ' '
          )}${D.ev.length ? '<br>' + D.ev.map(v => EVN[v].n).join(', ') : ''}</p><p>${defStars(r)} ${r.best ? ' · Record ' + mmss(r.best) : ''}<br>${gem(D.r)} victoire · ${gem(D.r / 2)} sous ${mmss(D.par)} · ${gem(D.r)} intouché</p><div class="r2"><button class="mini" data-a="def:${D.id}">JOUER</button></div></div>`;
      }
    ).join('')}</div>`;
  } else if (MT === 'classes')
    h = `<p class="sub" style="text-align:left;margin:0 0 12px">${PF.own.cls.filter(i => CLM[i]).length} / ${CLS.length} classes</p><div class="cards">${[
      ...CLS
    ]
      .sort((a, b) => RO(b.r) - RO(a.r))
      .map(c => {
        const own = PF.own.cls.includes(c.id),
          on = PF.cls === c.id,
          q = RARM[c.r || 'c'];
        return `<div class="it${on ? ' on' : ''}${own ? '' : ' lock'}"${on ? '' : ` style="border-color:${q[2]}66"`}><span class="rb rt" style="color:${q[2]}">${q[1]}</span><span class="ic"><i class="fa-solid fa-${c.ic}"></i></span><b>${c.n}</b><p>${c.d}</p><p class="pvt"><b>Passif</b> · ${c.pas}</p>${
          Object.keys(c.start).length
            ? `<p>${Object.entries(c.start)
                .map(([k, v]) => ic(k, 'sm') + ' ' + UPN[k] + ' ' + v)
                .join('<br>')}</p>`
            : ''
        }
      <div class="r2">${own ? (on ? '<b style="font-size:13px">ÉQUIPÉE</b>' : `<button class="mini" data-a="cls:${c.id}">CHOISIR</button>`) : `${gem(c.c)}<button class="mini" data-a="bcls:${c.id}"${PF.pts < c.c ? ' disabled' : ''}>ACHETER</button>`}</div></div>`;
      })
      .join('')}</div>`;
  else if (MT === 'gacha') {
    const g = PF.gp || (PF.gp = { l: 0, n: 0 }),
      pool = gPool(),
      left = 50 - g.l,
      F = gFeat();
    h = `<p class="gpt" style="margin-bottom:8px"><b style="color:var(--ink)">BANNIÈRE DE LA SEMAINE</b> · la moitié des Légendaires et Épiques tirés sont ceux à la une</p><div class="gfe">${[F.l, F.e, 'absolue', 'neant', 'omega', 'couronne'].map((id, i) => `<div${i < 2 ? ` style="border-color:${RARM[SKN[id].r][2]};box-shadow:0 0 16px -4px ${RARM[SKN[id].r][2]}"` : ''}><canvas class="skc" width="168" height="168" data-s="${id}"></canvas><small style="color:${RARM[SKN[id].r][2]}">${i < 2 ? 'À LA UNE · ' : ''}${SKN[id].n}</small></div>`).join('')}</div><div class="grt">${RAR.map(
      q => {
        const L = pool.filter(x => x[2] === q[0]);
        return `<div style="--rc:${q[2]}"><i></i><b>${q[1]}</b><span>${q[3]} %</span><small>${L.filter(([t, id]) => (t === 'c' ? PF.own.cls : PF.own.skin).includes(id)).length} / ${L.length}</small></div>`;
      }
    ).join(
      ''
    )}</div><p class="gpt">Tu as <b>${PF.ecl || 0}</b> éclats (doublons), à dépenser dans Skins pour choisir un skin précis. Légendaire ou mieux garanti dans <b>${left}</b> invocation${left > 1 ? 's' : ''}. Une invocation ×10 contient au moins un Épique. </p><div class="gbt"><button class="mini" data-a="pull:1"${PF.pts < 100 ? ' disabled' : ''}>INVOQUER ×1 ${gem(100)}</button><button class="mini hot" data-a="pull:10"${PF.pts < 900 ? ' disabled' : ''}>INVOQUER ×10 ${gem(900)}</button></div>`;
  } else if (MT === 'skins') {
    const L = Object.entries(SKN).sort((a, b) => RO(b[1].r) - RO(a[1].r));
    h = `<p class="sub" style="text-align:left;margin:0 0 12px">${PF.own.skin.filter(i => SKN[i]).length} / ${L.length} skins · ${PF.ecl || 0} éclats · <button class="mini" data-a="go:gacha">INVOCATION</button></p><div class="cards">${L.map(
      ([id, k]) => {
        const own = PF.own.skin.includes(id),
          on = PF.skin === id,
          a = k.ach && ACH.find(x => x[0] === k.ach),
          q = RARM[k.r || 'c'];
        return `<div class="it${on ? ' on' : ''}${own ? '' : ' lock'}"${on ? '' : ` style="border-color:${q[2]}66"`}><span class="rb" style="color:${q[2]}">${q[1]}</span><canvas class="skc" width="168" height="168" data-s="${id}"></canvas><b>${k.n}</b><div class="r2">${own ? (on ? '<b style="font-size:13px">ÉQUIPÉ</b>' : `<button class="mini" data-a="skin:${id}">ÉQUIPER</button>`) : a ? `<p>Succès « ${a[1]} »</p>` : `<button class="mini" data-a="eskin:${id}"${(PF.ecl || 0) < ESC[k.r] ? ' disabled' : ''}>${ESC[k.r]} ÉCLATS</button>`}</div></div>`;
      }
    ).join('')}</div>`;
  } else if (MT === 'quetes') {
    syncQuests();
    const sec = (t, g, pool, info) =>
      `<h4 style="font:800 14px Unbounded,sans-serif;margin:6px 0 10px">${t} <span style="color:var(--dim);font:500 13px 'Chakra Petch'">${info}</span></h4><div class="cards">${g.l
        .map((q, i) => {
          const Q = pool[q.i],
            dn = q.p >= Q[1];
          return `<div class="it${dn && !q.c ? ' on' : ''}${q.c ? ' lock' : ''}"><b>${Q[3]}</b><p>${fmt(q.p)} / ${fmt(Q[1])}</p><div class="qb"><span style="width:${Math.min(100, (q.p / Q[1]) * 100)}%"></span></div>
      <div class="r2">${gem(Q[2])}${q.c ? '<b style="font-size:13px">RÉCUPÉRÉ</b>' : `<button class="mini" data-a="claim:${t === Q_D ? 'd' : 'w'}:${i}"${dn ? '' : ' disabled'}>RÉCUPÉRER</button>`}</div></div>`;
        })
        .join('')}</div>`;
    const now = new Date(),
      mid = new Date(now);
    mid.setHours(24, 0, 0, 0);
    const hl = Math.ceil((mid - now) / 36e5);
    h =
      sec(Q_D, PF.q.d, QD, `nouvelles dans ${hl} h`) +
      '<div style="height:18px"></div>' +
      sec(Q_W, PF.q.w, QW, 'renouvelées chaque lundi') +
      `<p class="sub" style="text-align:left;margin-top:14px">La progression compte à la fin de chaque partie.</p>`;
  } else if (MT === 'succes')
    h = `<p class="sub" style="text-align:left;margin:0 0 12px">${Object.keys(PF.ach).length} / ${ACH.length} débloqués</p><div class="cards">${ACH.map(
      a => {
        const ok = PF.ach[a[0]];
        return `<div class="it${ok ? ' on' : ' lock'}"><span class="ic"><i class="fa-solid fa-${ok ? 'trophy' : 'lock'}"></i></span><b>${a[1]}</b><p>${a[2]}</p><div class="r2">${gem(a[4])}${a[5] ? `<p>+ skin ${SKN[a[5]].n}</p>` : ''}${ok ? '<b style="font-size:13px">OBTENU</b>' : ''}</div></div>`;
      }
    ).join('')}</div>`;
  else if (MT === 'index') {
    const IC = idxC(),
      T = [
        ['p', 'Pouvoirs', UP.length, IC.p],
        ['e', 'Évolutions', EVO.length, IC.e],
        ['m', 'Méga', MEGA.length, IC.m],
        ['en', 'Ennemis', Object.keys(ENN).length, IC.en],
        ['b', 'Boss', BKO.length, IC.b]
      ];
    const it = (seen, icn, n, d, k, id) =>
      seen
        ? `<div class="ixd" data-a="demo:${k}:${id}" title="Voir en action">${icn}<span><b>${n}</b>${d}</span></div>`
        : `<div><span class="ic sm" style="filter:grayscale(1);opacity:.5"><i class="fa-solid fa-lock"></i></span><span><b>???</b>Pas encore découvert</span></div>`;
    let L = '';
    if (IT === 'p') L = UP.map(u => it(PF.seen.p[u.id], ic(u.id, 'sm'), u.n, u.d, 'p', u.id)).join('');
    else if (IT === 'e')
      L = EVO.map(v =>
        it(PF.seen.e[v.id], ic('x', 'sm crown'), v.n, SDS(v) + '<br>' + v.req.map(r => UPN[r]).join(' + '), 'e', v.id)
      ).join('');
    else if (IT === 'm') L = MEGA.map(v => it(PF.seen.m[v.id], ic('mega', 'sm mg'), v.n, SDS(v), 'm', v.id)).join('');
    else if (IT === 'en')
      L = Object.entries(ENN)
        .map(([k, v]) =>
          it(PF.seen.en[k], `<span class="ic sm"><i class="fa-solid fa-${v[2]}"></i></span>`, v[0], v[1], 'en', k)
        )
        .join('');
    else
      L =
        BKO.map(k =>
          it(
            PF.seen.b[k],
            '<span class="ic sm mg"><i class="fa-solid fa-skull"></i></span>',
            BOSSK[k].n,
            BOSSK[k].d,
            'b',
            k
          )
        ).join('') +
        DEFS.flatMap(D =>
          [D.bk, D.twin]
            .filter(Boolean)
            .map(k =>
              it(
                PF.def && PF.def[D.id] && PF.def[D.id].done,
                '<span class="ic sm mg"><i class="fa-solid fa-skull-crossbones"></i></span>',
                BOSSK[k].n + ' · défi',
                D.d,
                'b',
                k
              )
            )
        ).join('');
    h = `<p class="sub" style="text-align:left;margin:0 0 10px">Index complété à ${idxPct()} %</p><div class="tabs">${T.map(t => `<button class="tb${IT === t[0] ? ' on' : ''}" type="button" data-a="itab:${t[0]}">${t[1]} ${t[3]}/${t[2]}</button>`).join('')}</div><div class="ix">${L}</div>`;
  } else if (MT === 'stats') {
    const s = PF.st;
    h = [
      ['Parties jouées', fmt(s.runs)],
      [
        'Temps de jeu',
        Math.floor(s.time / 3600) + ' h ' + String(Math.floor((s.time % 3600) / 60)).padStart(2, '0') + ' min'
      ],
      ['Meilleur score', fmt(s.bestScore)],
      ['Meilleure vague', s.bestWave],
      ['Niveau max', s.maxLvl],
      ['Combo max', '×' + s.maxCombo],
      ['Éliminations', fmt(s.kills)],
      ['Élites abattues', fmt(s.elites)],
      ['Boss abattus', fmt(s.boss)],
      ['Boss différents vaincus', Object.keys(s.bossK).length + ' / 5'],
      ['Évolutions débloquées', fmt(s.evos)],
      ['Méga-évolutions', fmt(s.megas)],
      ['Dashs', fmt(s.dashes)],
      ['Éclats d’XP ramassés', fmt(s.shards)],
      ['Quêtes terminées', fmt(s.quests)],
      ['Succès', Object.keys(PF.ach).length + ' / ' + ACH.length],
      ['Index', idxPct() + ' %']
    ]
      .map(([k, v]) => `<div class="sl2"><span>${k}</span><b>${v}</b></div>`)
      .join('');
  } else if (MT === 'options') {
    const o = PF.opt,
      tg = (k, n) =>
        `<div class="sl2"><span>${n}</span><button class="mini${o[k] ? '' : ' off'}" data-a="opt:${k}">${o[k] ? 'OUI' : 'NON'}</button></div>`;
    h =
      `<div class="sl2"><span>Volume de la musique</span><input type="range" min="0" max="1" step=".05" value="${o.music}" data-o="music" style="accent-color:var(--red)"></div><div class="sl2"><span>Volume des effets</span><input type="range" min="0" max="1" step=".05" value="${o.sfx}" data-o="sfx" style="accent-color:var(--red)"></div>` +
      tg('shake', 'Tremblements de l’écran') +
      tg('dmgTxt', 'Chiffres de dégâts') +
      tg('bloom', 'Lueur (désactive pour gagner en fluidité)') +
      tg('vib', 'Vibrations sur téléphone') +
      `<div class="sl2"><span>Intensité de tes effets</span><button class="mini" data-a="opt:fxa">${Math.round((o.fxa || 1) * 100)} %</button></div>` +
      tg('lq', 'Mode basse qualité (téléphones lents)') +
      tg('fps', 'Afficher les FPS') +
      `<div class="sl2"><span>Réinitialiser toute la progression</span><button class="mini" data-a="wipe">EFFACER</button></div>`;
  } else
    h = `<div class="ctl" style="margin:0 0 16px"><div><b>ZQSD / flèches</b><span>bouger</span></div><div><b>Souris</b><span>viser (sinon visée auto)</span></div><div><b>Espace / clic droit</b><span>dash invincible</span></div><div><b>P · M</b><span>pause · son</span></div></div>
    <div class="ctl" style="margin:0 0 16px"><div><b>Pouce gauche</b><span>joystick</span></div><div><b>Tape à droite</b><span>dash</span></div><div><b>Visée</b><span>automatique</span></div></div>
    ${['Tu tires tout seul : concentre-toi sur le placement et le dash, qui rend invincible.', 'Ramasse les éclats blancs pour monter de niveau et choisir un pouvoir.', 'Deux pouvoirs au max d’une même recette débloquent une évolution, deux évolutions une méga-évolution. Les cartes de niveau affichent ta progression vers chaque recette.', 'Un boss arrive toutes les 4 vagues dans une arène verrouillée : Monolithe, Hydre, Tisseuse, Reine, Chronos, Archange, Néant, Reflet.', 'Élites (cercle pointillé coloré) : bleu rapide, gris blindé, orange explose en balles à sa mort, vert invoque des essaims.', 'Événements d’arène : pluie de feu, sanctuaire qui soigne, coffre qui fuit (40 fragments si tu l’attrapes).', 'Chaque partie rapporte des fragments : achète des classes et des skins.', 'Ta partie est sauvegardée à chaque vague et quand tu mets en pause : tu peux la reprendre depuis le menu.'].map(t => `<div class="sl2"><span>${t}</span></div>`).join('')}`;
  b.innerHTML = h;
  b.querySelectorAll('.skc').forEach(c => {
    const x = c.getContext('2d'),
      z = SKN[c.dataset.s].fx ? 1.9 : 3.2;
    x.setTransform(z, 0, 0, z, 84, 84);
    x.rotate(-Math.PI / 2);
    drawShip(x, SKN[c.dataset.s]);
  });
}
const Q_D = 'Quêtes du jour',
  Q_W = 'Quêtes de la semaine';
$('gch').addEventListener('pointerdown', gClick);
$('mbody').addEventListener('click', e => {
  const t = e.target.closest('[data-a]');
  if (!t || t.disabled) return;
  const [a, x, y] = t.dataset.a.split(':');
  if (a === 'def') {
    startDef(x);
    return;
  }
  if (a === 'demo') {
    startDemo(x, y);
    return;
  }
  if (a === 'daily') {
    startDaily();
    return;
  }
  if (a === 'mod') {
    PF.mods = PF.mods || [];
    const i = PF.mods.indexOf(x);
    i < 0 ? PF.mods.push(x) : PF.mods.splice(i, 1);
    saveProf();
    renderMenu();
    refreshTitle();
    return;
  }
  if (a === 'cls') {
    PF.cls = x;
  } else if (a === 'bcls') {
    const c = CLM[x];
    if (PF.pts >= c.c) {
      PF.pts -= c.c;
      PF.own.cls.push(x);
      PF.cls = x;
      sfx('lvl');
    }
  } else if (a === 'pull') {
    pull(+x);
    return;
  } else if (a === 'go') {
    openMenu(x);
    return;
  } else if (a === 'eskin') {
    const c = ESC[SKN[x].r];
    if ((PF.ecl || 0) >= c && !PF.own.skin.includes(x)) {
      PF.ecl -= c;
      PF.own.skin.push(x);
      PF.skin = x;
      sfx('lvl');
    }
  } else if (a === 'skin') {
    PF.skin = x;
  } else if (a === 'bskin') {
    const k = SKN[x];
    if (PF.pts >= k.c) {
      PF.pts -= k.c;
      PF.own.skin.push(x);
      PF.skin = x;
      sfx('lvl');
    }
  } else if (a === 'claim') {
    const g = x === 'd' ? PF.q.d : PF.q.w,
      pool = x === 'd' ? QD : QW,
      q = g.l[+y];
    if (q && !q.c && q.p >= pool[q.i][1]) {
      q.c = 1;
      PF.pts += pool[q.i][2];
      PF.st.quests++;
      sfx('lvl');
    }
  } else if (a === 'itab') {
    IT = x;
  } else if (a === 'opt' && x === 'fxa') {
    PF.opt.fxa = { 1: 0.7, 0.7: 0.4, 0.4: 1 }[PF.opt.fxa || 1] || 1;
  } else if (a === 'opt') {
    PF.opt[x] = PF.opt[x] ? 0 : 1;
    if (x === 'bloom') DB.bloom = !!PF.opt.bloom;
    if (x === 'lq') {
      LQ = !!PF.opt.lq;
      resize();
    }
  } else if (a === 'wipe') {
    if (t.dataset.ok) {
      try {
        localStorage.removeItem('ecarlate_profile');
        localStorage.removeItem('ecarlate_run');
        localStorage.removeItem('ecarlate_best');
      } catch (err) {}
      PF = defProf();
      best = 0;
      saveProf();
      DB.bloom = true;
    } else {
      t.dataset.ok = 1;
      t.textContent = 'CONFIRMER ?';
      return;
    }
  }
  checkAch();
  saveProf();
  renderMenu();
  refreshTitle();
});
$('mbody').addEventListener('input', e => {
  const k = e.target.dataset.o;
  if (!k) return;
  PF.opt[k] = +e.target.value;
  saveProf();
  if (ac) {
    if (k === 'music') musicG.gain.value = PF.opt.music;
    else sfxG.gain.value = PF.opt.sfx;
  }
});
document.querySelectorAll('.mtile').forEach(b => b.addEventListener('click', () => openMenu(b.dataset.m)));
$('mback').addEventListener('click', toTitle);

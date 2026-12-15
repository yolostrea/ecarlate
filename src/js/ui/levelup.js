function banUI() {
  const b = $('banb');
  b.textContent = BANM ? 'CLIQUE LA CARTE À BANNIR' : `BANNIR (${BANN})`;
  b.disabled = BANN <= 0;
  b.classList.toggle('on', BANM);
  $('cards').classList.toggle('banm', BANM);
}
function openLvl() {
  st = 'lvl';
  setMuffle(true);
  sfx('lvl');
  joy.id = null;
  const nC = 3 + (S.luck >= 2) + (S.luck >= 4) + (CP.nc || 0);
  let pool = UP.filter(u => (TK[u.id] || 0) < u.max && !BANS.includes(u.id));
  choices = [];
  const evs = EVO.filter(v => !EV[v.id] && !BANS.includes(v.id) && v.req.every(r => (TK[r] || 0) >= UPM[r]));
  const megs = MEGA.filter(m => !EV[m.id] && !BANS.includes(m.id) && m.req2.every(i => EV[i]));
  if (megs.length) choices.push(megs[(R() * megs.length) | 0]);
  while (evs.length && choices.length < 2) choices.push(evs.splice((R() * evs.length) | 0, 1)[0]);
  const bnd = v => BANS.includes(v.id) || (v.req || v.req2).some(r => BANS.includes(r));
  const wOf = u => {
    let w = 1;
    if (TK[u.id]) w += 2.5;
    for (const v of EVO) {
      if (EV[v.id] || !v.req.includes(u.id) || bnd(v)) continue;
      const o = v.req.find(r => r !== u.id);
      w += TK[o] ? 3 : 0.4;
      if (MEGA.some(m => !EV[m.id] && !bnd(m) && m.req2.includes(v.id) && m.req2.some(x => x !== v.id && EV[x])))
        w += 4;
    }
    return w;
  };
  while (choices.length < nC && pool.length) {
    const ws = pool.map(wOf),
      tot = ws.reduce((a, b) => a + b, 0);
    let t = R() * tot,
      i = 0;
    for (; i < pool.length - 1; i++) {
      t -= ws[i];
      if (t <= 0) break;
    }
    choices.push(pool.splice(i, 1)[0]);
  }
  {
    const OFF = new Set([
        'dmg',
        'rate',
        'multi',
        'crit',
        'cdmg',
        'pierce',
        'big',
        'bspd',
        'mis',
        'las',
        'arc',
        'boom',
        'nova',
        'orb',
        'sky',
        'ring',
        'shot',
        'spear',
        'art',
        'meteor',
        'blades',
        'tesla',
        'whip',
        'moon',
        'beam4',
        'turret',
        'drone',
        'hole',
        'burn',
        'poison',
        'fury',
        'exec',
        'ric',
        'frag',
        'boom2',
        'spiral',
        'mine',
        'aura',
        'echo',
        'chainex',
        'mark'
      ]),
      isP = u => u && !u.req && !u.req2 && u !== HEAL,
      slot = choices.map(isP).lastIndexOf(true),
      av = UP.filter(u => (TK[u.id] || 0) < u.max && !choices.includes(u) && !BANS.includes(u.id)),
      cal = av.find(u => u.id === 'dmg');
    if (slot >= 0) {
      if (cal && (TK.dmg || 0) < Math.min(8, Math.floor(wave / 3))) choices[slot] = cal;
      else if (!choices.some(u => u && OFF.has(u.id))) {
        const o = av.filter(u => OFF.has(u.id));
        if (o.length) choices[slot] = o[(R() * o.length) | 0];
      }
    }
  }
  if (choices.length < 3) choices.push(HEAL);
  $('lvt').textContent = 'NIVEAU ' + (lvl - pend + 1);
  $('cards').innerHTML = choices
    .map((u, i) => {
      const n = TK[u.id] || 0;
      if (u.req2)
        return `<button class="card evo mega" type="button" data-i="${i}"><span class="k">${i + 1}</span><div class="ch">${ic('mega', 'mg')}<em class="tag">MÉGA ÉVOLUTION</em></div><b>${u.n}</b><span>${u.d}</span><small class="pp">${u.req2.map(r => EVN[r].n).join(' + ')}</small></button>`;
      if (u.req) {
        const m = MEGA.find(m => m.req2.includes(u.id) && !bnd(m)),
          o = m && m.req2.find(x => x !== u.id);
        return `<button class="card evo" type="button" data-i="${i}"><span class="k">${i + 1}</span><div class="ch">${ic('x', 'crown')}<em class="tag">ÉVOLUTION</em></div><b>${u.n}</b><span>${u.d}</span>${m ? `<div class="rc" title="Méga ${m.n} : avec ${EVN[o].n}"><i class="fa-solid fa-infinity"></i><b>${m.n}</b><em>${EV[o] ? 'prête' : '+ ' + EVN[o].n}</em></div>` : ''}<small class="pp">${u.req.map(r => ic(r, 'sm') + ' ' + UPN[r]).join(' + ')}</small></button>`;
      }
      const lv = r => Math.min(UPM[r], (TK[r] || 0) + (r === u.id ? 1 : 0)),
        v = EVO.filter(v => v.req.includes(u.id) && !EV[v.id] && !bnd(v)).sort(
          (a, b) => b.req.reduce((s, r) => s + (TK[r] || 0), 0) - a.req.reduce((s, r) => s + (TK[r] || 0), 0)
        )[0],
        ev = v
          ? (() => {
              const pc = (v.req.reduce((s, r) => s + lv(r), 0) / v.req.reduce((s, r) => s + UPM[r], 0)) * 100,
                mg = MEGA.find(m => m.req2.includes(v.id) && !bnd(m));
              return `<div class="rc" title="${v.n} : ${v.req.map(r => UPN[r] + ' ' + lv(r) + '/' + UPM[r]).join(' + ')}${mg ? ' · mène à ' + mg.n : ''}"><i class="fa-solid fa-crown"></i><b>${v.n}</b>${mg ? '<i class="fa-solid fa-infinity"></i>' : ''}<u><s style="width:${pc}%"></s></u></div>`;
            })()
          : '';
      return `<button class="card" type="button" data-i="${i}"><span class="k">${i + 1}</span><div class="ch">${ic(u.id)}${n || u.max > 99 ? '' : '<em class="tag nw">NOUVEAU</em>'}</div><b>${u.n}</b><span>${u.d}</span>${ev}<small class="pp">${u.max < 99 ? '◆'.repeat(n) + '<em>◆</em>' + '◇'.repeat(u.max - n - 1) + (n + 1 >= u.max ? ' <em>MAX</em>' : '') : ''}</small></button>`;
    })
    .join('');
  $('rrb').textContent = `RELANCER (${RRL})`;
  $('rrb').disabled = RRL <= 0;
  BANM = false;
  banUI();
  show('lvl');
}
function evoFx(u, m) {
  if (m) {
    flash = 0.95;
    shake = 34;
    for (let i = 0; i < 6; i++)
      RG.push({ x: P.x, y: P.y, r: 10, v: 400 + i * 260, l: 1.4, m: 1.4, s: 2.4, c: i % 2 ? RED : WHITE });
    sfx('boom');
  }
  banner(m ? 'MÉGA ÉVOLUTION' : 'ÉVOLUTION', u.n);
  flash = 0.7;
  tscale = 0.15;
  zp = 0.22;
  shake = Math.max(shake, 22);
  sfx('boss');
  sfx('lvl');
  for (let i = 0; i < 4; i++)
    RG.push({ x: P.x, y: P.y, r: 10, v: 500 + i * 300, l: 1, m: 1, s: 2, c: i % 2 ? RED : WHITE });
  burst(P.x, P.y, 90, 2);
  debris(P.x, P.y, 30, 20);
}
function pick(i) {
  const u = choices[i];
  if (!u || st !== 'lvl') return;
  if (BANM) {
    if (u === HEAL || BANN <= 0) return;
    BANS.push(u.id);
    BANN--;
    sfx('hit');
    openLvl();
    return;
  }
  u.f();
  TK[u.id] = (TK[u.id] || 0) + 1;
  pend--;
  if (u.req2) {
    RS.megas++;
    PF.seen.m[u.id] = 1;
  } else if (u.req) {
    RS.evos++;
    PF.seen.e[u.id] = 1;
  } else PF.seen.p[u.id] = 1;
  dbgList();
  hudPowers();
  if (u.req || u.req2) {
    EV[u.id] = true;
    evoFx(u, !!u.req2);
    buildProcs();
    hudPowers();
  }
  RG.push({ x: P.x, y: P.y, r: 10, v: 900, l: 0.5, m: 0.5, s: 1.2, c: WHITE });
  if (pend > 0) openLvl();
  else {
    st = 'play';
    show(null);
    setMuffle(false);
  }
}
$('cards').addEventListener('click', e => {
  const b = e.target.closest('.card');
  if (b) pick(+b.dataset.i);
});
{
  let vc = 0,
    vt = 0;
  $('ver').addEventListener('click', () => {
    const n = performance.now();
    vc = n - vt < 1200 ? vc + 1 : 1;
    vt = n;
    if (vc >= 7) {
      vc = 0;
      PF.dev = PF.dev ? 0 : 1;
      saveProf();
      banner('MODE DÉVELOPPEUR', PF.dev ? 'Panneau admin disponible' : 'Panneau admin masqué');
    }
  });
}

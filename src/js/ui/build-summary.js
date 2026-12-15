function buildTxt() {
  const st2 = (k, f) => (S[k] !== undefined ? f(S[k]) : '—'),
    ow = UP.filter(u => TK[u.id]).map(u => `${u.n} ${TK[u.id]}/${u.max}`),
    ev = EVO.filter(v => EV[v.id]).map(v => v.n),
    mg = MEGA.filter(m => EV[m.id]).map(m => m.n),
    T = Object.entries(DMG)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6),
    tot = Object.values(DMG).reduce((a, b) => a + b, 0) || 1;
  return [
    `ÉCARLATE v2.5 · ${(CLM[runCls] || CLM.pilote).n} · vague ${wave} · niveau ${lvl} · ${mmss(time)} · score ${fmt(score)}`,
    `PV ${Math.ceil(P.hp)}/${P.mhp}${Object.keys(MOD).length ? ' · modificateurs : ' + Object.keys(MOD).join(', ') : ''}`,
    '',
    `POUVOIRS (${ow.length}) : ${ow.join(', ') || 'aucun'}`,
    '',
    `ÉVOLUTIONS (${ev.length}) : ${ev.join(', ') || 'aucune'}`,
    `MÉGA (${mg.length}) : ${mg.join(', ') || 'aucune'}`,
    '',
    `STATS : dégâts ${st2('dmg', v => v.toFixed(1))} (+${2 * Math.max(0, lvl - 1)} % niveau) · soins ×${healMul().toFixed(2)} · cadence ${st2('rate', v => (1 / v).toFixed(1))} tirs/s · projectiles ${st2('multi', v => v)} · critique ${st2('crit', v => Math.round(v * 100) + ' %')} · zone ×${st2('area', v => v.toFixed(2))} · recharge ×${st2('cdr', v => v.toFixed(2))} · vitesse ${st2('move', v => v.toFixed(2))} · vitesse des balles ${st2('spd', v => Math.round(v))}`,
    `DÉFENSE : plaques ${st2('arm', v => v)} · régén ${st2('regen', v => v)} · vampirisme ${st2('vamp', v => v)} · esquive ${st2('dodge', v => v)} · bouclier ${st2('shield', v => v)}`,
    '',
    'DÉGÂTS : ' + (T.map(([k, v]) => `${k} ${Math.round((v / tot) * 100)} %`).join(' · ') || '—')
  ].join('\n');
}
$('pbuild').addEventListener('click', () => {
  $('bldt').value = buildTxt();
  $('bldm').textContent = '';
  $('bld').classList.add('on');
});
$('bldx').addEventListener('click', () => $('bld').classList.remove('on'));
$('bldc').addEventListener('click', async () => {
  const t = $('bldt');
  try {
    await navigator.clipboard.writeText(t.value);
    $('bldm').textContent = 'Copié : colle-le dans la conversation.';
  } catch (err) {
    t.focus();
    t.select();
    try {
      document.execCommand('copy');
      $('bldm').textContent = 'Copié : colle-le dans la conversation.';
    } catch (e2) {
      $('bldm').textContent = 'Copie bloquée : sélectionne le texte et copie-le à la main.';
    }
  }
});

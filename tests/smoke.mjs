// Fait tourner chaque méga, évo, boss, classe et défi, plus le passage de niveau et le gacha.
// Échoue à la moindre erreur JavaScript.
import { open, report } from './lib.mjs';

const wait = (page, ms) => page.waitForTimeout(ms);
const run = async (name, fn, profile) => {
  const t = await open(profile);
  try {
    await fn(t);
  } catch (e) {
    t.errors.push('exception : ' + e.message);
  }
  report(name, t.errors);
  await t.browser.close();
};
const play = async ({ page, E }) => {
  await page.click('#play');
  await wait(page, 300);
  await E(`DB.god=true;DB.lvlock=true;DB.spawn=0`);
};
const clear = `for(const e of E)e.dead=true;boss=null;FG=null;for(const k in EV)delete EV[k];for(const k in SGC)delete SGC[k];`;

await run('méga-évolutions', async t => {
  await play(t);
  for (const id of await t.E('MEGA.map(m=>m.id)')) {
    await t.E(`${clear}EV['${id}']=true;rebuild();admSpawn('dard',6,'near');SGC['${id}']=.02`);
    await wait(t.page, 600);
  }
});
await run('évolutions', async t => {
  await play(t);
  for (const id of await t.E('EVO.map(v=>v.id)')) {
    await t.E(`${clear}EV['${id}']=true;rebuild();admSpawn('dard',5,'near');SGC['${id}']=.02`);
    await wait(t.page, 300);
  }
});
await run('boss', async t => {
  await play(t);
  for (const k of await t.E('BKO')) {
    await t.E(`${clear}admSpawn('boss:${k}',1,'near')`);
    await wait(t.page, 1500);
    await t.E(`for(const e of E)if(e.type==='boss')e.hp=e.mhp*.3`);
    await wait(t.page, 800);
  }
});
await run('classes', async t => {
  await play(t);
  for (const id of await t.E('CLS.map(c=>c.id)')) {
    await t.E(`runCls='${id}';rebuild();admSpawn('dard',4,'near');admSpawn('tireur',2,'near')`);
    await t.page.keyboard.press('Space');
    await wait(t.page, 350);
  }
});
await run('passage de niveau (relancer, bannir, choisir)', async t => {
  await play(t);
  await t.E(`DB.lvlock=false;pend=2;openLvl()`);
  await wait(t.page, 400);
  await t.page.click('#rrb');
  await t.page.click('#banb');
  await t.page.click('#cards .card >> nth=0');
  if ((await t.E('BANS.length')) !== 1) t.errors.push('le bannissement n’a pas retiré la carte');
  const leak = await t.E(
    `(()=>{const bad=new Set([...EVO,...MEGA].filter(v=>BANS.includes(v.id)||(v.req||v.req2).some(r=>BANS.includes(r))).map(v=>v.n));return [...document.querySelectorAll('#cards .rc b')].map(b=>b.textContent).filter(n=>bad.has(n))})()`
  );
  if (leak.length) t.errors.push('évolution d’un pouvoir banni encore affichée : ' + leak.join(', '));
  await t.page.keyboard.press('Digit1');
  await wait(t.page, 300);
});
await run('défis', async t => {
  for (const id of await t.E('DEFS.map(d=>d.id)')) {
    await t.E(`startDef('${id}');DB.god=true`);
    await wait(t.page, 1500);
  }
});
await run(
  'gacha',
  async t => {
    await t.page.click('[data-m="gacha"]');
    await t.page.click('[data-a="pull:10"]');
    await t.page.mouse.click(500, 300);
    await t.page.mouse.click(500, 300);
    await t.page.click('[data-a="pull:1"]');
    await wait(t.page, 3500);
    await t.page.mouse.click(500, 300);
    if ((await t.E('PF.gp.n')) !== 11) t.errors.push('le nombre de tirages est faux');
    await t.page.click('#mback');
    await t.page.click('[data-m="skins"]');
    await t.page.click('#mback');
    await t.page.click('[data-m="classes"]');
    await t.page.click('#mback');
    await t.page.click('[data-m="index"]');
  },
  { pts: 5000, ecl: 300 }
);

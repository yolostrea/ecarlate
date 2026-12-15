// Cohérence des données : identifiants, recettes, classes, skins, boss, défis.
import { open, report } from './lib.mjs';

const { browser, errors, E } = await open();
const problems = await E(`(()=>{const err=[],seen=new Set();
for(const x of [...UP,...EVO,...MEGA]){if(seen.has(x.id))err.push('id en double : '+x.id);seen.add(x.id)}
const U=new Set(UP.map(u=>u.id)),V=new Set(EVO.map(v=>v.id));
for(const v of EVO){for(const r of v.req)if(!U.has(r))err.push(v.id+' : ingrédient inconnu '+r);if(!SIGE[v.id])err.push(v.id+' : pas d’attaque visuelle (SIGE)')}
for(const m of MEGA)for(const r of m.req2)if(!V.has(r))err.push(m.id+' : évolution inconnue '+r);
for(const m of MG){if(!MCOL[m[0]])err.push('méga '+m[0]+' : pas de couleur (MCOL)');if(!MPAL[m[0]])err.push('méga '+m[0]+' : pas de palette (MPAL)')}
for(const c of CLS){for(const k in c.start)if(!U.has(k))err.push('classe '+c.id+' : pouvoir inconnu '+k);if(!c.pas||!c.pv)err.push('classe '+c.id+' : pas de passif');if(!RARM[c.r])err.push('classe '+c.id+' : rareté inconnue')}
for(const [id,k] of Object.entries(SKN)){if(!RARM[k.r])err.push('skin '+id+' : rareté inconnue');if(!SHAPES[k.sh])err.push('skin '+id+' : forme inconnue '+k.sh)}
for(const r of RAR)if(!gPool().some(x=>x[2]===r[0]))err.push('gacha : aucun skin '+r[1]);
for(const k of BKO)if(!BOSSK[k])err.push('boss '+k+' sans fiche');
for(const D of DEFS)for(const k of [D.bk,D.twin].filter(Boolean))if(!BAI[k])err.push('défi '+D.id+' : boss '+k+' sans IA');
return err})()`);
report('données', [...problems, ...errors]);
await browser.close();

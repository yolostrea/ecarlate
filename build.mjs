// Assemble src/ en un seul index.html.
// node build.mjs            -> dist/index.html   (artifact)
// node build.mjs --pwa      -> dist/pwa/index.html (GitHub Pages + APK : manifeste + service worker)
// node build.mjs --test     -> dist/test.html    (expose window.__E pour les tests)
import fs from 'node:fs';
import path from 'node:path';

const args = new Set(process.argv.slice(2));
const pwa = args.has('--pwa'),
  test = args.has('--test');
const read = f => fs.readFileSync(path.join('src', f), 'utf8');

const html = read('page.html').replace(/^<!--@include(-pwa|-test)? (.+?)-->\n/gm, (_, kind, file) => {
  if (kind === '-pwa') return pwa ? read(file) : '';
  if (kind === '-test') return test ? read(file) : '';
  if (pwa && file === 'head.html') file = 'head-pwa.html';
  return read(file);
});
if (html.includes('<!--@include')) throw new Error('include non résolu');

const out = test ? 'dist/test.html' : pwa ? 'dist/pwa/index.html' : 'dist/index.html';
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log(`${out} · ${(html.length / 1024).toFixed(0)} Ko`);

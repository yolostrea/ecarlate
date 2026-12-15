// Ouvre dist/test.html dans Chromium headless et donne accès au code du jeu via window.__E.
import { chromium } from 'playwright';
import path from 'node:path';

export async function open(profile) {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const page = await browser.newPage({ viewport: { width: 1100, height: 760 } });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror : ' + e.message));
  page.on('console', m => {
    if (m.type() === 'error' && !/Failed to load resource|net::ERR/.test(m.text()))
      errors.push('console : ' + m.text());
  });
  await page.route('**/*', r => (r.request().url().startsWith('file:') ? r.continue() : r.abort()));
  if (profile) await page.addInitScript(p => localStorage.setItem('ecarlate_profile', JSON.stringify(p)), profile);
  await page.goto('file://' + path.resolve('dist/test.html'));
  await page.waitForTimeout(500);
  const E = code => page.evaluate(c => window.__E(c), code);
  return { browser, page, errors, E };
}

export function report(name, errors) {
  const uniq = [...new Set(errors)];
  if (uniq.length) {
    console.error(`✗ ${name} : ${uniq.length} erreur(s)`);
    for (const e of uniq.slice(0, 20)) console.error('  ' + e);
    process.exitCode = 1;
  } else console.log(`✓ ${name}`);
}

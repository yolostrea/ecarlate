# Écarlate

Jeu de tir d'arène (survie à vagues) en HTML5 canvas.

## Organisation

Le jeu est livré en un seul `index.html`, assemblé depuis `src/` par `build.mjs`.

- `src/page.html` : squelette HTML et ordre d'assemblage (`<!--@include ...-->`)
- `src/css/` : styles
- `src/js/core/` : démarrage, audio, entrées, état, flux de partie, sauvegarde, boucle
- `src/js/content/` : données (ennemis, pouvoirs, évolutions, méga, boss, classes, skins, défis, succès)
- `src/js/engine/` : mécaniques, combat, IA des boss, procs, moteur des méga, mise à jour
- `src/js/render/` : rendu, vaisseaux, dessin des boss
- `src/js/meta/` : menus, gacha, modes, défis du jour, démo de l'index, admin, Android
- `src/js/ui/` : HUD, passage de niveau, résumé du build, boutons

Tous les fichiers JS partagent la même portée (ils sont recollés dans un seul bloc), l'ordre d'inclusion compte.

## Commandes

```
npm install
npm test          # données + chaque méga, évo, boss, classe, défi, passage de niveau, gacha
npm run build     # dist/index.html (artifact) et dist/pwa/index.html (Pages + APK)
npm run release   # build puis copie dist/pwa/index.html vers index.html
npm run format    # Prettier sur src/
```

À chaque push sur `main`, GitHub Actions lance les tests, vérifie que `index.html` est à jour, puis compile l'APK.

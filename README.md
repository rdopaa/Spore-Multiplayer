# Spore Multiplayer

Website for Spore Multiplayer (SPOREMP), a fan-made online multiplayer mod for Spore.
Spanish and English, switchable from the top-right corner (the choice is remembered;
`?lang=en` or `?lang=es` in the URL forces one).

## GitHub Pages

Upload `index.html`, `styles.css`, `script.js`, `.nojekyll`, `README.md` and the `assets/`
folder to the root of the `main` branch. Keep the existing LICENSE. Open Settings > Pages,
choose Deploy from a branch, select main and / (root), then Save.

Expected URL: https://rdopaa.github.io/Spore-Multiplayer/

## Editing text

Spanish text is written in `index.html`; English text is in the `en` table at the top of
`script.js`. Every translatable element has a `data-i18n` key that appears in both places.

## Assets

`assets/` holds the SPORE logo and menu art used by the launcher, and screenshots taken from
the development build. Spore and its logo are trademarks of Electronic Arts; this is an
independent fan project, not affiliated with or endorsed by EA or Maxis.

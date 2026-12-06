# infingardo.github.io: dashboard / PWA portal

Portal that links the tool repos (siblings in `../`). Not a diagnostic tool itself. Shared tool rules are in `../CLAUDE.md`.

- Root `/` is only a redirect page plus an `sw.js` that unregisters itself and deletes `dashboard-*` caches. Do not register a service worker or manifest at the root. The PWA lives in `/dashboard/` (own manifest, scope `/dashboard/`, own `sw.js`).
- The dashboard is plain HTML/CSS/JS, no framework and no build: `dashboard/index.html` (page + style), `dashboard/apps.js` (the only place to add/remove an app: name, url, description, `cat`, `sub`), `dashboard/app.js` (render, search, filter). No external script/stylesheet/fetch URLs (offline-first). DOM is built with `textContent`, never `innerHTML`.
- `lib/` (react, react-dom, babel, tailwind) is no longer used by the dashboard; kept only until it is verified that no sibling tool references `/lib/`, then it can be deleted.
- Test: from the repo root, `node tests/pwa-scopes.test.mjs` (no package.json). It also reads `../Enigmistica` and `../sinonimi-dizionario`, so those must be cloned next to this repo. It also validates the app list in `dashboard/apps.js` (unique URLs, known categories). It asserts exact strings (cache name `pwa-dashboard-v2`, manifest id/start_url/scope): update the test together with any intentional change.
- Design notes: `docs/superpowers/` (spec and plan of 2026-09-26 on PWA scopes).
- `AGENTS.md` is a copy of this file for Codex: keep the two aligned when you edit either.

## Note for Codex
- `/verify-agent` exists only in Claude Code. For the independent review, do a separate review pass against the cited source and report the result and any open items.

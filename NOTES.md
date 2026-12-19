# Wibble Wings: project notes

A single-file flappy-bird style game (a mallard drake, not a bird) that runs in any browser, including iPhone home screen installs.

## Where things live
- Game: `index.html` (everything inline: canvas, input, audio blips, high score table).
- Offline: `sw.js` (service worker, cache-first), `manifest.webmanifest`, icons `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`.
- Live copy (GitHub Pages): https://pete-222.github.io/wibble-wings/ (enabled by the user; not verified from the sandbox).
- Repo: https://github.com/pete-222/wibble-wings (branch `main`).
- Claude artifact (private to the owner): https://claude.ai/artifact/PzxSUhnAAedWSXChf4rYRS (slug `ba409c6f-51c0-46d8-8da5-fca4978974fd`). Its copy of the page is the source of truth for quick edits, but the repo copy adds the Pages-only lines (manifest and icon links, service worker registration).

## Current behaviour
- Controls: click, tap or Space / Up Arrow to flap. Touch scrolling and zoom are blocked.
- Scoring: +1 per pipe passed. Top 5 runs saved in `localStorage` key `wibble-scores` (per browser, not shared).
- Difficulty ramp: over the first 15 points, the gap shrinks from 190px to 150px, the pipe speed rises from 2.0 to 2.6, and pipe spacing shrinks from 260px to 190px. From 15 points on it's the original difficulty, so it never gets harder than that.
- The mallard look is drawn in `drawBird()`. Themes live in `THEMES` / `THEME_ORDER` in `index.html` (sky, sun, ground colours plus `snow` and `hat` flags). The picker is state `themes`, opened by the LOOK button on the title screen. The choice is saved in `localStorage` key `wibble-theme`.
- QR sharing: when a run beats the previous best, the game-over panel shows SHARE QR. It makes a QR code of `WIBBLE1:<score>:<id>:<sig>[:<name>]`. The name box on the share panel is saved in `localStorage` key `wibble-name`, so it is only typed once. Shared scores show the sender's name in place of the date. The ready screen has SCAN A QR, which reads a friend's code and adds it to the local table (marked `from: 'qr'`, duplicates ignored by `id`).
- Touch: the global touchstart/touchmove handlers skip anything inside `.ov` panels, otherwise iOS will not focus the name box. Tested locally with Chrome in mouse and touch emulation (test copy with a debug hook, QR libraries served from npm because the CDN is blocked in the sandbox).
- Storage: scores in `localStorage` key `wibble-scores` (top 5, per browser and per web address). Shared name in `wibble-name`. Both survive reloads. They are lost when site data is cleared or in private browsing. An installed home screen app may keep separate storage from Safari (not verified on a phone).
- QR libraries load on demand from jsDelivr (`qrcode-generator` 1.4.4 and `jsqr` 1.4.0), so sharing and scanning need internet access. The `sig` check only catches typos. It does not stop forged scores.

## Things to remember
- Versions follow semver (see `CHANGELOG.md`). Current: 1.5.0. `APP_VERSION` in `index.html`, `CACHE` in `sw.js` (`wibble-wings-<version>`) and `version.json` must all match. The update check reads `version.json`, which `sw.js` never caches. Bump the cache name on every change that should reach installed phones, which is every release.
- Bump rules: MAJOR for breaking changes (old saved data or payloads no longer work), MINOR for compatible features, PATCH for fixes.
- Tags: `v<version>` on the release commit.
- Tests: `npm test` (Node's built-in runner, no install needed). Pure game logic lives in `lib.js`; `tests/` covers it, plus version agreement, offline asset list and the game script's syntax. Turn on the pre-push check once per clone with `git config core.hooksPath .githooks`. It runs the tests and blocks the push if they fail.
- The shared/online high score table was dropped on purpose. Options considered: Supabase or Firebase, with the user creating the account.
- Untested: the live Pages site and the iPhone home screen install and offline play.

## Next ideas (not started)
- Verify Pages and offline play on a real iPhone.
- Shared high scores (needs a backend account the user would create).

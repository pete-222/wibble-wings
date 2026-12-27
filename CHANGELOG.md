# Changelog

All notable changes to Wibble Wings. Versions follow [Semantic Versioning](https://semver.org/):
MAJOR for breaking changes (for example, a change to saved score data that old copies can't read),
MINOR for new features that stay compatible, PATCH for fixes.

## [1.6.2]
### Changed
- Stars in the Midnight Moon and New Year looks are scattered at random sizes and brightnesses, instead of forming a regular grid. The pattern is fixed, so the sky looks the same on every load.

## [1.6.1]
### Fixed
- The LOOK button label shrinks to fit its box, so long look names such as Midnight Moon no longer overflow.

## [1.6.0]
### Added
- New Year look: a night sky with rockets that climb and burst into fading fireworks, gold ground edge and gold, pink, cyan and white pipes. Chosen from the Pick a look screen, which now lists four looks.

## [1.5.1]
### Changed
- After a run ends (splat and high scores), tapping goes back to the title screen instead of starting straight away, so you can change the look. Tap again to play.
- The update button (↻) now shows only on the title screen. It is hidden during play, on the splat and high score screen, and on the look picker.

## [1.5.0]
### Added
- Theme selector: a LOOK button on the title screen opens a "Pick a look" screen. Choose Christmas (snow, snowy grass, Santa hat), Original (no snow or hat) or Midnight Moon (night sky, moon, stars, cool pipes). The choice is saved in this browser.
- Themes are data (`THEMES` and `THEME_ORDER` in `index.html`), so new looks can be added without touching the drawing code.

## [1.4.0]
### Added
- Christmas theme: the mallard wears a red Santa hat with a white fur brim and pompom.
- Snow falls over the game, and snow sits on the grass along the ground.

## [1.3.0]
### Added
- Update button (small, bottom-left of the title screen). It reloads the game with a fresh copy of the files. High scores and your name are kept.
- Automatic version check on start, when the app comes back into view, and hourly. The button lights up when a newer version is available.

### Changed
- Scoring, difficulty, share-code and version helpers moved into `lib.js`, which has unit tests (`npm test`). A pre-push hook runs them.

## [1.2.0]
### Added
- Clear scores button on the title screen (shown when there are scores). It asks for confirmation first and keeps your saved name.

## [1.1.1]
### Changed
- Version number moved to a small, faint tag on the title screen.

## [1.1.0]
### Added
- Share a new best score as a QR code (`WIBBLE1:<score>:<id>:<sig>[:<name>]`).
- Scan a friend's QR code from the title screen to add their score to your table.
- Optional name, typed once on the share panel and saved in the browser.
- Version number shown on the title screen.

### Fixed
- The name box could not be focused on touch devices, because touch handlers blocked it.

## [1.0.0]
- Original game: flappy-style mallard drake, local high score table, difficulty ramp, offline install (service worker, manifest and icons).

# Changelog

All notable changes to Wibble Wings. Versions follow [Semantic Versioning](https://semver.org/):
MAJOR for breaking changes (for example, a change to saved score data that old copies can't read),
MINOR for new features that stay compatible, PATCH for fixes.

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

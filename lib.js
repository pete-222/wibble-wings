// Wibble Wings core logic: pure functions with no DOM access.
// index.html loads this as a plain script (window.WibbleCore); the unit tests load it with require().
(function (root) {
  'use strict';

  // difficulty ramp: starts easy and reaches the original difficulty at RAMP_SCORE
  const RAMP_SCORE = 15;
  const lerp = (a, b, k) => a + (b - a) * k;

  function difficulty(score) {
    const k = Math.min(1, score / RAMP_SCORE);
    return { gap: lerp(190, 150, k), speed: lerp(2.0, 2.6, k), spacing: lerp(260, 190, k) };
  }

  // light check against typos and casual edits. It is not real security.
  const sigOf = score => (score * 7919 + 1337) % 65521;

  const cleanName = s => String(s || '').replace(/[^A-Za-z0-9 ]/g, '').trim().slice(0, 12);

  // Payload: WIBBLE1:<score>:<id>:<sig>[:<name>]. The name is optional.
  function parsePayload(text) {
    const m = /^WIBBLE1:(\d{1,6}):([a-z0-9]{1,12}):(\d{1,5})(?::([A-Za-z0-9 ]{1,12}))?$/.exec(String(text).trim());
    if (!m) return null;
    const score = +m[1], id = m[2], sig = +m[3];
    if (score < 1 || sig !== sigOf(score)) return null;
    return { score, id, name: cleanName(m[4]) };
  }

  // true when the server's version is different from the running one
  const isNewer = (latest, current) => !!latest && latest !== current;

  const api = { RAMP_SCORE, difficulty, sigOf, cleanName, parsePayload, isNewer };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.WibbleCore = api;
})(typeof self !== 'undefined' ? self : this);

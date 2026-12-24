// Runs before first paint, so a saved colour mode never flashes and the logo's intro starts from its dot.
// A file, not inline, because of the CSP. Same rule as resolveMode() in src/theme/mode.ts (a test compares them):
// a saved mode wins, anything else is light.
(function () {
  var html = document.documentElement;
  var get = function (area, key) { try { return window[area].getItem(key); } catch (e) { return null; } };
  var mode = get('localStorage', 'mode');
  if (!/^(light|dark|neon|terminal)$/.test(mode || '')) mode = 'light';
  html.setAttribute('data-mode', mode);
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  html.setAttribute('data-motion', reduced ? 'off' : 'on');
  if (!reduced && !get('sessionStorage', 'intro-seen')) html.setAttribute('data-intro', '');
})();

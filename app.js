'use strict';
var APP_VERSION = 'v1';
(function () {
  var $ = function (s) { return document.querySelector(s); };
  function syncTheme() {
    var dark = document.documentElement.classList.contains('dark'), b = $('#themeBtn');
    b.setAttribute('aria-pressed', dark); b.textContent = dark ? 'Light mode' : 'Dark mode';
    document.querySelector('meta[name=theme-color]').content = dark ? '#0b0b0b' : '#0b6b34';
  }
  $('#themeBtn').addEventListener('click', function () {
    var dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('mp-theme', dark ? 'dark' : 'light'); } catch (e) {}
    syncTheme();
  });
  syncTheme();
  $('#ver').textContent = 'App version ' + APP_VERSION;

  function fromHash() { var m = /^#\/(jmmb|house|debts|sync)/.exec(location.hash); return m ? m[1] : ''; }
  MasterPlan.mount($('#mp-root'), { host: 'plan' });
  if (fromHash()) MasterPlan.openView(fromHash());
  window.addEventListener('hashchange', function () { if (fromHash()) MasterPlan.openView(fromHash()); });

  /* Update banner: shows when a newer version has been installed in the background. */
  function showUpdate() { $('#upd').hidden = false; }
  $('#updBtn').addEventListener('click', function () { location.reload(); });
  if ('serviceWorker' in navigator) {
    var had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (had) showUpdate(); had = true; });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        if (reg.waiting && navigator.serviceWorker.controller) showUpdate();
        reg.addEventListener('updatefound', function () {
          var w = reg.installing; if (!w) return;
          w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) showUpdate(); });
        });
        setInterval(function () { reg.update().catch(function () {}); }, 30 * 60 * 1000);
      }).catch(function () {});
    });
  }
})();

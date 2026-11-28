/* Common Pace: page-change helpers.
   1. Links to a section on the same page glide there and stop below the sticky header.
   2. Tabs, folds, filters and panels cross-fade instead of cutting (where view transitions exist).
   3. A view transition cut short (a fast reload or double tap) is harmless, so its promises are caught. */
(function () {
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function quietVT(vt) {
    if (!vt) return;
    ['ready', 'finished', 'updateCallbackDone'].forEach(function (k) { if (vt[k] && vt[k].catch) vt[k].catch(function () {}); });
  }
  window.addEventListener('pagereveal', function (e) { quietVT(e.viewTransition); });
  window.addEventListener('pageswap', function (e) { quietVT(e.viewTransition); });

  function headerOffset() {
    var h = document.querySelector('.tn-root');
    return h ? Math.ceil(h.getBoundingClientRect().height) + 12 : 12;
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var t = e.target && e.target.closest ? e.target : null; if (!t) return;

    // 1. Same-page section links
    var a = t.closest('a[href^="#"]');
    if (a) {
      var id = decodeURIComponent(a.getAttribute('href').slice(1));
      var el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      var top = el.getBoundingClientRect().top + window.pageYOffset - (id === 'top' ? 0 : headerOffset());
      window.scrollTo({ top: Math.max(0, top), behavior: reduce.matches ? 'auto' : 'smooth' });
      if (history.pushState) history.pushState(null, '', '#' + id);
      return;
    }

    // 2. Soft in-page state changes
    if (cpReplaying || reduce.matches || !document.startViewTransition) return;
    var b = t.closest('button[aria-pressed], button[aria-expanded], [data-soft]');
    if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
    e.preventDefault(); e.stopImmediatePropagation();
    var root = document.documentElement; root.classList.add('cp-soft');
    var vt = document.startViewTransition(function () {
      cpReplaying = true; try { b.click(); } finally { cpReplaying = false; }
      return new Promise(function (r) { requestAnimationFrame(function () { requestAnimationFrame(r); }); });
    });
    quietVT(vt);
    vt.finished.then(done, done);
    function done() { root.classList.remove('cp-soft'); }
  }, true);
  var cpReplaying = false;
})();

/* Common Pace: page-change helpers. A view transition cut short (a fast reload or double tap)
   is harmless, so its rejected promises are caught instead of reported as errors. */
(function () {
  function quiet(e) {
    var vt = e && e.viewTransition; if (!vt) return;
    ['ready', 'finished', 'updateCallbackDone'].forEach(function (k) { if (vt[k] && vt[k].catch) vt[k].catch(function () {}); });
  }
  window.addEventListener('pagereveal', quiet);
  window.addEventListener('pageswap', quiet);
})();

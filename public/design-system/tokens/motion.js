/* tokens/motion.js: what CSS can't do for motion (Lesson 11 step 3, 2026-12-07; DESIGN.md → Motion,
   animations/motion-inventory.md). Loaded in each screen's <head>, before first paint, not deferred: the new page must
   name its transition before it is first drawn. No duration or curve is written here; every one is the CSS's, read from
   the tokens, so reduced motion reaches this file too.

   1. Page transitions (cross-document View Transitions, a progressive enhancement; base.css draws them). On every
      navigation the old page notes where it was (pageswap); the new page (pagereveal) names the moment on <html
      data-vt> or skips the transition, so a navigation the inventory keeps instant stays instant:
      - "fade": a loading page → its content (race-browse-loading → race-browse), at any width;
      - "push": a list → its detail on a phone or a tablet (Race browse → Race detail, Results list → Result detail,
        Sign in → Reset password), the loading page landing with the push;
      - "pop": the way back (‹ Discover, ‹ Results, ‹ Sign in): links, not the browser's Back, so the direction is read
        from the two pages, not from the history.
      A browser without pageswap/pagereveal or cross-document View Transitions changes the page at once, as before.
      Under reduced motion they run as dissolves: the tokens take the moves to zero and keep a short fade (Lesson 11
      follow-ups). A history traversal (Back, Forward, a swipe) is skipped: the browser may have drawn its own slide (Safari's
      swipe back, Android's back gesture), which a page can't detect on a cross-document navigation, so no second one is drawn.
   2. window.onraceLeave(el, then): marks el data-leaving, waits until its leaving animation ends (the CSS's duration; at
      once under reduced motion), then runs then() and clears the mark. window.onraceClose(dialog) closes an alert or an
      action sheet that way, and Escape does too.
   3. window.onraceAfterMotion(els, then): runs then() once the transitions and animations running on els have ended (a
      sheet going down before it is hidden). Loops (the spinner) are never waited for.
   4. window.onraceSwap(change): a change on the same page as a quiet crossfade (List ↔ Map, Sort), through same-document
      View Transitions where the browser has them (under reduced motion too: it is a fade); elsewhere at once.
   5. window.onraceReplay(el, attr): sets a data attribute so its arrival animation runs again (a pane's new detail). */
(function () {
  var html = document.documentElement, KEY = 'onrace-from';

  // ---------------------------------------------------------------- 1. page transitions
  var PUSH = { 'race-browse': 'race-detail', 'results-list': 'result-detail', 'sign-in-sign-up': 'reset-password' };   // a list → its detail
  function page(path) { return String(path || '').split('/').pop().replace(/\.html$/, ''); }
  function folder(path) { return String(path || '').replace(/[^/]*$/, ''); }
  function screen(name) { return name.replace(/-(loading|error|empty|check-inbox)$/, ''); }
  function wide() {
    var bp = getComputedStyle(html).getPropertyValue('--bp-desktop').trim();
    return !!bp && matchMedia('(min-width: ' + bp + ')').matches;   // a desktop: the detail opens in its pane, no push
  }
  function kind(fromPath, toPath) {
    var a = page(fromPath), b = page(toPath);
    if (!a || !b || a === b || folder(fromPath) !== folder(toPath)) return null;
    if (/-loading$/.test(a) && screen(a) === b) return 'fade';   // loading → content; to -empty or -error stays instant
    if (wide()) return null;
    if (PUSH[screen(a)] === screen(b)) return 'push';
    if (PUSH[screen(b)] === screen(a)) return 'pop';
    return null;
  }
  function traversal() {   // Back, Forward or a swipe through the history: the Navigation API where the browser has it
    try { if (window.navigation && navigation.activation && navigation.activation.navigationType) return navigation.activation.navigationType === 'traverse'; } catch (e) {}
    try { var n = performance.getEntriesByType('navigation')[0]; return !!n && n.type === 'back_forward'; } catch (e) { return false; }
  }
  window.addEventListener('pageswap', function () {
    try { sessionStorage.setItem(KEY, location.pathname); } catch (e) {}
  });
  window.addEventListener('pagereveal', function (e) {
    var vt = e.viewTransition;
    if (!vt) return;
    vt.ready.catch(function () {});   // a skipped transition rejects ready: expected, not an error
    var from = null;
    try { from = sessionStorage.getItem(KEY); } catch (err) {}
    var k = traversal() ? null : kind(from, location.pathname);
    if (!k) { vt.skipTransition(); return; }
    html.setAttribute('data-vt', k);
    vt.finished.then(done, done);
    function done() { if (html.getAttribute('data-vt') === k) html.removeAttribute('data-vt'); }
  });

  // ---------------------------------------------------------------- 3. after the motion on some elements ends
  function running(els) {
    var all = [];
    els.forEach(function (el) {
      if (!el || !el.getAnimations) return;
      el.getAnimations({ subtree: true }).forEach(function (a) {
        var t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : null;
        if (t && t.iterations !== Infinity) all.push(a);   // a loop is status, never waited for
      });
    });
    return all;
  }
  window.onraceAfterMotion = function (els, then) {
    var anims = running(els), called = false;
    var go = function () { if (!called) { called = true; then(); } };
    if (!anims.length) { go(); return; }
    Promise.all(anims.map(function (a) { return a.finished.catch(function () {}); })).then(go);
  };

  // ---------------------------------------------------------------- 2. leaving
  window.onraceLeave = function (el, then) {
    if (!el || el.hasAttribute('data-leaving')) return;
    el.setAttribute('data-leaving', '');
    window.onraceAfterMotion([el], function () { then(); el.removeAttribute('data-leaving'); });
  };
  window.onraceClose = function (dialog) {
    if (!dialog || !dialog.open) return;
    window.onraceLeave(dialog, function () { dialog.close(); });
  };
  document.addEventListener('cancel', function (e) {   // Escape on an alert or an action sheet leaves as Cancel does
    var d = e.target;
    if (!d || !d.matches || !d.matches('dialog.alert, dialog.action-sheet')) return;
    e.preventDefault();
    window.onraceClose(d);
  }, true);

  // ---------------------------------------------------------------- 4. a crossfade on the same page
  window.onraceSwap = function (change) {
    if (!document.startViewTransition) { change(); return; }   // under reduced motion too: a crossfade is a fade
    html.setAttribute('data-vt', 'fade');
    var vt = document.startViewTransition(change);
    vt.ready.catch(function () {});
    var done = function () { if (html.getAttribute('data-vt') === 'fade') html.removeAttribute('data-vt'); };
    vt.finished.then(done, done);
  };

  // ---------------------------------------------------------------- 5. an arrival, again
  window.onraceReplay = function (el, attr) {
    if (!el) return;
    el.removeAttribute(attr);
    void el.offsetWidth;   // the next set starts its animation afresh
    el.setAttribute(attr, '');
  };
})();

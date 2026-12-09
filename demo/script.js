// Demo bootstrap. All DOM mutations happen BEFORE freeze(). Once the body is
// frozen, programmatic edits to text or children inside it get reverted too.
// Text, elements and attributes inside <body> are all reverted, so anything
// that must change after load lives on <html>, which is outside the frozen
// <body>.
(function () {
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var root = document.documentElement;

    // DevTools hint. Phones and tablets have no DevTools, so point those
    // visitors at the "make the edit for me" button instead.
    var isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    var tryEl = document.getElementById('label-try');
    if (isTouch && tryEl) {
      tryEl.textContent = 'On a computer, open DevTools and change any text here. On this device, scroll down to the fake bank page and tap the button there.';
    } else {
      var kbd = document.getElementById('kbd-devtools');
      if (kbd) {
        var isMac = /Mac/.test(navigator.platform || navigator.userAgent || '');
        kbd.textContent = isMac ? '⌘⌥I' : 'Ctrl+Shift+I';
      }
    }

    // Freezer-label timestamp: the second this page froze. Set once.
    var t = document.getElementById('frozen-time');
    if (t) {
      var now = new Date();
      var pad = function (n) { return String(n).padStart(2, '0'); };
      t.textContent = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
    }

    // Assemble the contact email at runtime to slow naive scrapers.
    var slot = document.getElementById('email-slot');
    if (slot) {
      var addr = 'dan' + '@' + 'scamfreezer.com';
      var a = document.createElement('a');
      a.href = 'mailto:' + addr;
      a.textContent = addr;
      slot.replaceChildren(a);
    }

    // Copy-to-clipboard. Delegated from document because a structural revert
    // replaces body.innerHTML, which drops listeners bound to the old nodes.
    // Feedback is a data-copied attribute on <html> (CSS swaps the icon).
    document.addEventListener('click', function (e) {
      // "Make the scammer's edit for me": rewrite the balance exactly the way
      // DevTools would. The freeze reverts it before the next paint.
      if (e.target.closest && e.target.closest('[data-fake-edit]')) {
        var bal = document.getElementById('balance');
        if (bal && bal.firstChild) bal.firstChild.textContent = '$1,011,348.52';
        return;
      }
      var btn = e.target.closest && e.target.closest('[data-copy]');
      if (!btn || !navigator.clipboard) return;
      navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(function () {
        root.setAttribute('data-copied', '');
        setTimeout(function () { root.removeAttribute('data-copied'); }, 1600);
      });
    });

    // Revert indicator. A second, separate observer notices edit attempts and
    // flashes the page. Its state lives on <html> (a class and a CSS custom
    // property rendered with counter()), outside the frozen body, so the
    // library never fights it. One burst of mutations (the edit plus the
    // library's revert) counts as one attempt.
    var reverts = 0;
    var burst = null;
    var thawTimer = null;
    new MutationObserver(function () {
      if (burst) return;
      burst = setTimeout(function () { burst = null; }, 400);
      reverts += 1;
      root.style.setProperty('--reverts', String(reverts));
      root.classList.remove('is-thawing');
      void root.offsetWidth; // restart the flash animation
      root.classList.add('is-thawing');
      clearTimeout(thawTimer);
      thawTimer = setTimeout(function () { root.classList.remove('is-thawing'); }, 2400);
    }).observe(document.body, { characterData: true, childList: true, attributes: true, subtree: true });

    // Freeze the whole document body as a single root. Section-level freezes
    // leave a deletion attack open: a section-scoped observer can't see its
    // own detachment from the parent.
    window.textfreezer.freeze(document.body);
  });
})();

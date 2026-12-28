/* ==========================================================================
   Oneness Alchemy — Accessible Form Validation & Lead Magnet UX
   Syncs ARIA invalid/describedby states with :user-invalid and provides
   gentle instant feedback for the 7-Day Reset Guide opt-in.
   ========================================================================== */
(() => {
  const form = document.getElementById('oa-guide-form');
  if (!form) return;

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  // Single polite live region for screen-reader error announcements
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('oa-visually-hidden');
  document.body.append(announcer);

  let announceTimer;
  let announcedField;

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute('aria-label')}: `);
    });
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 450);
  };

  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const syncAria = (el, announce = false, forceInvalidCheck = false) => {
    if (!el.matches?.('input, select, textarea')) return;
    const invalid = supportsUserInvalid
      ? el.matches(':user-invalid')
      : (forceInvalidCheck && !el.validity.valid);

    if (!supportsUserInvalid && forceInvalidCheck) {
      el.classList.toggle('user-invalid-fallback', invalid);
      el.classList.toggle('user-valid-fallback', !invalid);
    }

    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  form.querySelectorAll('input').forEach((el) => syncAria(el));

  form.addEventListener('blur', (e) => syncAria(e.target, true, true), true);
  form.addEventListener('input', (e) => {
    if (e.target.hasAttribute('aria-invalid')) syncAria(e.target, false, flagged.has(e.target));
  });
  form.addEventListener('invalid', (e) => {
    announced.add(e.target);
    syncAria(e.target, false, true);
  }, true);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = form.querySelector('#oa-guide-email');
    if (!form.checkValidity()) {
      syncAria(emailInput, true, true);
      emailInput?.focus();
      return;
    }
    const successEl = document.getElementById('oa-guide-success');
    if (successEl) {
      successEl.hidden = false;
      announcer.textContent = 'Thank you. Your 7-Day Inner Child and Nervous System Reset Guide is ready.';
    }
    form.reset();
    setTimeout(() => form.querySelectorAll('input').forEach((el) => syncAria(el)), 0);
  });
})();

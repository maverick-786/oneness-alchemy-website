/* ==========================================================================
   Oneness Alchemy — Stage 3 & Stage 4 Interactive Runtime
   - Auto-measuring responsive Popover Navigation + accessible Services submenu
   - GPU-composited scroll reveals respecting prefers-reduced-motion
   - Accessible :user-invalid + ARIA live-region form validation
   ========================================================================== */
(() => {
  /* ---- 1. Responsive Site Navigation (Modern Web Guidance) ---- */
  const header = document.querySelector('.site-header');
  const inner = header?.querySelector('.header-inner');
  const menu = document.getElementById('site-menu');
  const dropdownLi = header?.querySelector('.nav-dropdown');
  const trigger = dropdownLi?.querySelector('.dropdown-trigger');
  const submenu = dropdownLi?.querySelector('.dropdown-list');

  if (header && inner && menu) {
    let lastWidth = 0;
    let hoverPreview = false;
    const supportsPositionArea = CSS.supports('position-area', 'block-end');

    const positionSubmenuFallback = () => {
      if (supportsPositionArea || !trigger || !submenu) return;
      const rect = trigger.getBoundingClientRect();
      const sRect = submenu.getBoundingClientRect();
      let top = rect.bottom + 8;
      if (top + sRect.height > window.innerHeight - 12) {
        top = Math.max(12, rect.top - sRect.height - 8);
      }
      const left = Math.max(12, Math.min(rect.left, window.innerWidth - sRect.width - 12));
      submenu.style.top = `${top}px`;
      submenu.style.left = `${left}px`;
    };

    const syncLayout = (force = false) => {
      const currentWidth = header.clientWidth;
      const currentlyWide = header.classList.contains('is-wide');
      if (!force && !currentlyWide && currentWidth <= lastWidth) {
        lastWidth = currentWidth;
        return;
      }
      lastWidth = currentWidth;

      const wasOpen = !currentlyWide && menu.matches(':popover-open');
      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fits = inner.scrollWidth <= inner.clientWidth + 1;
      header.classList.toggle('is-wide', fits);

      if (fits) {
        menu.removeAttribute('popover');
        if (submenu) {
          submenu.setAttribute('popover', 'auto');
          submenu.hidden = false;
        }
      } else {
        menu.setAttribute('popover', 'auto');
        if (submenu) {
          submenu.removeAttribute('popover');
          submenu.hidden = true;
        }
        if (wasOpen) {
          try { menu.showPopover(); } catch (_) {}
        }
      }

      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      hoverPreview = false;

      requestAnimationFrame(() => header.classList.remove('is-measuring'));
    };

    if (submenu && trigger) {
      // Narrow inline disclosure toggle
      trigger.addEventListener('click', (e) => {
        if (header.classList.contains('is-wide')) {
          if (hoverPreview) {
            hoverPreview = false;
            e.preventDefault();
          }
          return;
        }
        e.preventDefault();
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        submenu.hidden = expanded;
        trigger.setAttribute('aria-expanded', String(!expanded));
      });

      // Wide popover state sync + fallback positioning
      submenu.addEventListener('toggle', (e) => {
        if (!header.classList.contains('is-wide')) return;
        const isOpen = e.newState === 'open';
        trigger.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) positionSubmenuFallback();
        else hoverPreview = false;
      });

      // Wide hover preview (mouse/pen only)
      dropdownLi.addEventListener('pointerenter', (e) => {
        if (!header.classList.contains('is-wide')) return;
        if (e.pointerType === 'touch' || !window.matchMedia('(hover: hover)').matches) return;
        if (!submenu.matches(':popover-open')) {
          hoverPreview = true;
          try { submenu.showPopover({ source: trigger }); } catch (_) {
            try { submenu.showPopover(); } catch (_) {}
          }
        }
      });

      dropdownLi.addEventListener('pointerleave', () => {
        if (hoverPreview && submenu.matches(':popover-open')) {
          hoverPreview = false;
          try { submenu.hidePopover(); } catch (_) {}
        }
      });

      // Close submenu when keyboard focus leaves the entire dropdown <li>
      dropdownLi.addEventListener('focusout', (e) => {
        if (!header.classList.contains('is-wide')) return;
        if (e.relatedTarget && !dropdownLi.contains(e.relatedTarget) && submenu.matches(':popover-open')) {
          try { submenu.hidePopover(); } catch (_) {}
        }
      });
    }

    const ro = new ResizeObserver(() => syncLayout(false));
    ro.observe(header);
    ro.observe(menu);
    document.fonts?.ready?.then(() => syncLayout(true));
    syncLayout(true);
  }

  /* ---- 2. Stage 4 GPU-Composited Scroll Reveals ---- */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  if (prefersReduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  }

  /* ---- 3. Accessible :user-invalid + ARIA Form Validation ---- */
  const forms = document.querySelectorAll('form[data-oa-form]');
  if (forms.length) {
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.classList.add('visually-hidden');
    document.body.append(announcer);

    let announceTimer;
    let announcedField;
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const flagged = new WeakSet();
    const announced = new WeakSet();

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

    const spokenText = (node) => {
      const copy = node.cloneNode(true);
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
        n.replaceWith(`${n.getAttribute('aria-label')}: `);
      });
      return copy.textContent.replace(/\s+/g, ' ').trim();
    };

    const announceError = (el) => {
      const err = document.getElementById(el.dataset.error);
      if (!err) return;
      const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
      clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = label + spokenText(err);
      }, 450);
    };

    const syncAria = (el, announce = false, forceCheck = false) => {
      if (!el?.matches?.('input, select, textarea')) return;
      const invalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : (forceCheck && !el.validity.valid);

      if (!supportsUserInvalid && forceCheck) {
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

    forms.forEach((form) => {
      form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

      form.addEventListener('blur', (e) => syncAria(e.target, true, true), true);
      form.addEventListener('input', (e) => {
        if (e.target.hasAttribute('aria-invalid')) syncAria(e.target, false, flagged.has(e.target));
      });
      form.addEventListener('change', (e) => syncAria(e.target, true, true), true);
      form.addEventListener('invalid', (e) => {
        announced.add(e.target);
        syncAria(e.target, false, true);
      }, true);

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
          let firstBad = null;
          form.querySelectorAll('input, select, textarea').forEach((el) => {
            if (!el.validity.valid) {
              if (!firstBad) firstBad = el;
              syncAria(el, false, true);
            }
          });
          firstBad?.focus();
          return;
        }
        const statusId = form.dataset.status;
        const statusEl = statusId ? document.getElementById(statusId) : null;
        if (statusEl) {
          statusEl.hidden = false;
          announcer.textContent = statusEl.textContent.trim();
        }
        form.reset();
        setTimeout(() => {
          form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));
        }, 0);
      });
    });
  }
})();

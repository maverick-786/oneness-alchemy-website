/* ==========================================================================
   Oneness Alchemy — Interactive Runtime (Wave 1 Polished)
   - Safe WhatsApp activation + smart scroll hide (never overlaps hero/footer)
   - Auto-measuring Popover Navigation + Escape key close on Services dropdown
   - GPU-composited scroll reveals respecting prefers-reduced-motion
   - Honest accessible :user-invalid + ARIA form handling + instant PDF unlock
   - Interactive 4-Question Pathway Quiz with clean button layout
   - Accessible INR / USD Currency Switcher
   - Interactive 4·4·6 Calm Breathwork Pacer
   ========================================================================== */
(() => {
  const cfg = window.ONENESS_CONFIG || {};
  const hasRealWa = Boolean(cfg.whatsappNumber && /^\d{10,15}$/.test(String(cfg.whatsappNumber).trim()));

  /* ---- 0. Safe WhatsApp Hydration & Smart Overlap Prevention ---- */
  document.querySelectorAll('a[data-wa-link]').forEach((a) => {
    if (!hasRealWa) {
      // Hide floating pill / footer WhatsApp link; convert secondary CTA buttons cleanly to Contact page
      if (a.classList.contains('wa-float') || a.closest('.footer-links')) {
        a.hidden = true;
        if (a.closest('.footer-links')) a.parentElement.hidden = true;
      } else if (a.dataset.waFallbackHref) {
        a.href = a.dataset.waFallbackHref;
        a.removeAttribute('target');
        a.textContent = a.dataset.waFallbackLabel || 'Send a Confidential Enquiry';
      } else {
        a.hidden = true;
      }
      return;
    }

    const customMsg = a.dataset.waMessage || cfg.defaultWhatsappMessage || 'Hi Kusumaa, I visited Oneness Alchemy.';
    a.href = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(customMsg)}`;
  });

  // When WhatsApp IS enabled, hide the floating pill while Hero or Footer is visible so it never overlaps text
  const waFloat = document.querySelector('.wa-float');
  if (waFloat && hasRealWa && 'IntersectionObserver' in window) {
    const avoidTargets = document.querySelectorAll('.hero, .page-hero, .site-footer, .cta-banner');
    const visibleSet = new Set();
    const waIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) visibleSet.add(e.target);
          else visibleSet.delete(e.target);
        });
        waFloat.classList.toggle('is-hidden-smart', visibleSet.size > 0);
      },
      { threshold: 0.15 }
    );
    avoidTargets.forEach((t) => waIo.observe(t));
  }

  /* ---- 1. Responsive Site Navigation + Escape Key Support ---- */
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

      submenu.addEventListener('toggle', (e) => {
        if (!header.classList.contains('is-wide')) return;
        const isOpen = e.newState === 'open';
        trigger.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) positionSubmenuFallback();
        else hoverPreview = false;
      });

      // Explicit Escape dismissal for keyboard users in both wide & narrow layouts
      document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (header.classList.contains('is-wide') && submenu.matches(':popover-open')) {
          hoverPreview = false;
          try { submenu.hidePopover(); } catch (_) {}
          trigger.setAttribute('aria-expanded', 'false');
          trigger.focus();
        } else if (!header.classList.contains('is-wide') && !submenu.hidden) {
          submenu.hidden = true;
          trigger.setAttribute('aria-expanded', 'false');
          trigger.focus();
        }
      });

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

  /* ---- 2. GPU-Composited Scroll Reveals ---- */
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
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  }

  /* ---- 3. Accessible :user-invalid + Honest Form Handling ---- */
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);

  const forms = document.querySelectorAll('form[data-oa-form]');
  if (forms.length) {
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

      form.addEventListener('submit', async (e) => {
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

        const submitBtn = form.querySelector('button[type="submit"]');
        const origLabel = submitBtn?.textContent;
        if (submitBtn) {
          submitBtn.setAttribute('aria-busy', 'true');
          submitBtn.textContent = 'Sending…';
        }

        let delivered = false;
        if (cfg.formEndpoint) {
          try {
            const fd = new FormData(form);
            if (cfg.web3formsAccessKey) fd.append('access_key', cfg.web3formsAccessKey);
            const res = await fetch(cfg.formEndpoint, {
              method: 'POST',
              body: fd,
              headers: { Accept: 'application/json' }
            });
            delivered = res.ok;
          } catch (_) {}
        }

        if (submitBtn) {
          submitBtn.removeAttribute('aria-busy');
          submitBtn.textContent = origLabel;
        }

        const fdPreview = new FormData(form);
        const senderName = String(fdPreview.get('name') || '').trim();
        const senderEmail = String(fdPreview.get('email') || '').trim();
        const topicEl = form.querySelector('select[name="topic"]');
        const senderTopic = topicEl?.selectedOptions?.[0]?.textContent?.trim() || String(fdPreview.get('topic') || '').trim();
        const senderMsg = String(fdPreview.get('message') || '').trim();

        const statusId = form.dataset.status;
        const statusEl = statusId ? document.getElementById(statusId) : null;
        if (statusEl) {
          const deliveredMsg = statusEl.querySelector('[data-delivered-msg]');
          const fallbackMsg = statusEl.querySelector('[data-fallback-msg]');
          if (deliveredMsg && fallbackMsg) {
            deliveredMsg.hidden = !delivered;
            fallbackMsg.hidden = delivered;
          }
          const waEnquiryBtn = statusEl.querySelector('[data-wa-enquiry-btn]');
          if (waEnquiryBtn && hasRealWa) {
            const composed = [
              `Hi Kusumaa, I'm ${senderName || 'reaching out'} via Oneness Alchemy.`,
              senderTopic ? `Focus Area: ${senderTopic}` : '',
              senderEmail ? `Email: ${senderEmail}` : '',
              senderMsg ? `Message: ${senderMsg}` : ''
            ].filter(Boolean).join('\n');
            waEnquiryBtn.href = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(composed)}`;
            waEnquiryBtn.hidden = false;
          }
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

  /* ---- 4. Interactive 2-Minute Healing Pathway Self-Check Quiz ---- */
  const quizEl = document.getElementById('oa-pathway-quiz');
  if (quizEl) {
    const QUESTIONS = [
      {
        q: 'Which feeling visits you most often right now?',
        opts: [
          { text: 'I feel like I have to earn love, please everyone, or prove I am enough.', key: 'inner-child' },
          { text: 'A relentless inner voice criticises my mistakes and pushes me toward perfectionism.', key: 'inner-critic' },
          { text: 'I feel constantly on edge, exhausted, or emotionally numb after difficult experiences.', key: 'trauma' },
          { text: 'I second-guess my reality, walk on eggshells, or feel drained by a controlling relationship.', key: 'narcissistic' },
          { text: 'I react or snap at my child when stressed, and then drown in parent guilt.', key: 'parenting' }
        ]
      },
      {
        q: 'When conflict or stress arises, what does your body usually do first?',
        opts: [
          { text: 'I over-give, apologize quickly, or worry someone will pull away.', key: 'inner-child' },
          { text: 'My mind races nonstop with overthinking, worry, and difficulty slowing down.', key: 'mindfulness' },
          { text: 'I freeze, shut down emotionally, or feel suddenly flooded by past pain.', key: 'trauma' },
          { text: 'I feel confused, blamed, and unsure whether my own feelings are valid.', key: 'narcissistic' },
          { text: 'I lose patience with my family even though I deeply want to stay calm and connected.', key: 'parenting' }
        ]
      },
      {
        q: 'What feels hardest for you in everyday life lately?',
        opts: [
          { text: 'Saying no without guilt or letting myself rest without feeling lazy.', key: 'inner-critic' },
          { text: 'Feeling truly safe, grounded, and present in my own body.', key: 'mindfulness' },
          { text: 'Trusting my own clarity and holding firm emotional boundaries.', key: 'narcissistic' },
          { text: 'Breaking out of limiting beliefs to create the career, abundance, or future I envision.', key: 'manifestation' },
          { text: 'Parenting consciously without repeating patterns from my own childhood.', key: 'parenting' }
        ]
      },
      {
        q: 'Which quiet longing resonates most with your heart today?',
        opts: [
          { text: 'To feel whole, loved, and emotionally safe inside myself.', key: 'inner-child' },
          { text: 'To silence harsh self-judgment and become my own compassionate ally.', key: 'inner-critic' },
          { text: 'To move beyond survival mode into deep nervous-system peace.', key: 'trauma' },
          { text: 'To bring calm presence and joy back into my daily rhythm.', key: 'mindfulness' },
          { text: 'To align my mindset, self-belief, and inspired action with my next chapter.', key: 'manifestation' }
        ]
      }
    ];

    const PATHWAYS = {
      'inner-child': {
        name: 'Inner Child Healing',
        href: 'inner-child-healing/',
        desc: 'Your reflections point gently toward unmet childhood needs still shaping how you seek safety, approval, and love today. Reparenting your younger self restores quiet, effortless self-worth.'
      },
      'inner-critic': {
        name: 'Inner Critic Healing',
        href: 'inner-critic-healing/',
        desc: 'You carry a heavy internal standard that rarely lets you rest. Softening that protective inner critic into grounded self-compassion brings huge relief and steady confidence.'
      },
      trauma: {
        name: 'Trauma Recovery Healing',
        href: 'trauma-recovery-healing/',
        desc: 'Your nervous system has been working overtime to keep you safe. Gentle, body-aware trauma-informed sessions help you move steadily out of survival mode into calm resilience.'
      },
      narcissistic: {
        name: 'Narcissistic Abuse Coaching',
        href: 'narcissistic-abuse-coaching/',
        desc: 'Emotional manipulation erodes self-trust slowly. Specialized trauma-informed support will help you restore clarity, untangle trauma bonds, and rebuild firm, peaceful boundaries.'
      },
      parenting: {
        name: 'Conscious Parenting',
        href: 'conscious-parenting/',
        desc: 'Your love for your child is deep—and your triggers are simply old nervous-system wounds asking for care. Healing your triggers transforms guilt into calm, connected leadership.'
      },
      mindfulness: {
        name: 'Mindfulness Coaching',
        href: 'mindfulness-coaching/',
        desc: 'An overactive mind and relentless pace have disconnected you from stillness. Practical breath and presence tools will anchor your nervous system back into daily clarity.'
      },
      manifestation: {
        name: 'Manifestation Coaching',
        href: 'manifestation/',
        desc: 'You are ready to move from hesitation into intentional creation—clearing subconscious blocks around worth and taking aligned, confident action toward your vision.'
      }
    };

    let step = 0;
    const scores = {};

    const renderStep = () => {
      const qObj = QUESTIONS[step];
      const pct = Math.round(((step + 1) / QUESTIONS.length) * 100);
      quizEl.innerHTML = `
        <div class="quiz-progress-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Self-check progress">
          <div class="quiz-progress-fill" style="width:${pct}%"></div>
        </div>
        <p class="quiz-step-meta">Reflection ${step + 1} of ${QUESTIONS.length}</p>
        <h3 class="quiz-question">${qObj.q}</h3>
        <div class="quiz-options">
          ${qObj.opts.map((o) => `<button type="button" class="quiz-opt-btn" data-key="${o.key}">${o.text}</button>`).join('')}
        </div>
      `;
      quizEl.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.key;
          scores[k] = (scores[k] || 0) + 1;
          step += 1;
          if (step < QUESTIONS.length) {
            renderStep();
            quizEl.querySelector('.quiz-opt-btn')?.focus();
          } else {
            renderResult();
          }
        });
      });
    };

    const renderResult = () => {
      const bestKey = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] || 'inner-child';
      const rec = PATHWAYS[bestKey];
      const secondaryBtn = hasRealWa
        ? `<a href="https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(`Hi Kusumaa, I took the Oneness Alchemy self-check and it recommended ${rec.name}. I'd love to explore a session.`)}" target="_blank" rel="noopener" class="btn btn--whatsapp">Discuss on WhatsApp</a>`
        : `<a href="${cfg.calendlyUrl || 'https://calendly.com/onenessalchemy/30min'}" target="_blank" rel="noopener" class="btn btn--secondary">Book Free 30-Min Call</a>`;

      const basePrefix = quizEl.dataset.basePrefix || '';
      quizEl.innerHTML = `
        <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:100%"></div></div>
        <div class="quiz-result">
          <p class="eyebrow" style="margin-bottom:0.45rem;">✦ Your Gentle Starting Pathway</p>
          <h3 class="h2" style="font-size:clamp(1.45rem,2.6vw,2rem);margin-bottom:0.7rem;">${rec.name}</h3>
          <p style="margin:0 0 1.4rem;color:var(--oa-ink-body);">${rec.desc}</p>
          <div class="btn-row">
            <a href="${basePrefix}${rec.href}" class="btn btn--primary">Explore ${rec.name} &rarr;</a>
            ${secondaryBtn}
          </div>
          <div>
            <button type="button" class="quiz-retake-btn" id="oa-quiz-reset">&larr; Retake Self-Check</button>
          </div>
        </div>
      `;
      announcer.textContent = `Recommended starting pathway: ${rec.name}.`;
      document.getElementById('oa-quiz-reset')?.addEventListener('click', () => {
        step = 0;
        Object.keys(scores).forEach((k) => delete scores[k]);
        renderStep();
      });
    };

    renderStep();
  }

  /* ---- 5. INR / USD Currency Switcher ---- */
  const currencyBtns = document.querySelectorAll('.currency-btn[data-currency]');
  if (currencyBtns.length && cfg.pricing) {
    const applyCurrency = (code) => {
      const p = cfg.pricing[code];
      if (!p) return;
      currencyBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.currency === code)));
      document.querySelectorAll('[data-price-key]').forEach((el) => {
        const key = el.dataset.priceKey;
        if (p[key]) el.textContent = p[key];
      });
      announcer.textContent = `Showing session fees in ${code === 'INR' ? 'Indian Rupees' : 'US Dollars'}.`;
    };
    currencyBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyCurrency(btn.dataset.currency));
    });
  }

  /* ---- 6. Interactive 4-4-6 Calm Breathwork Pacer ---- */
  const breathWidget = document.querySelector('[data-breath-widget]');
  if (breathWidget) {
    const orb = breathWidget.querySelector('.breath-orb');
    const phaseEl = breathWidget.querySelector('.breath-phase-label');
    const countEl = breathWidget.querySelector('.breath-count');
    const toggleBtn = breathWidget.querySelector('[data-breath-toggle]');
    const resetBtn = breathWidget.querySelector('[data-breath-reset]');

    const PHASES = [
      { key: 'inhale', label: 'Inhale', secs: 4 },
      { key: 'hold', label: 'Hold Softly', secs: 4 },
      { key: 'exhale', label: 'Exhale Slowly', secs: 6 }
    ];

    let running = false;
    let phaseIdx = 0;
    let remaining = PHASES[0].secs;
    let timerId = null;

    const renderBreath = () => {
      const cur = PHASES[phaseIdx];
      orb.dataset.phase = running ? cur.key : 'idle';
      phaseEl.textContent = running ? cur.label : 'Ready';
      countEl.textContent = running ? `${remaining}s` : '4·4·6';
      toggleBtn.textContent = running ? 'Pause Practice' : 'Begin 60s Calm Breath';
    };

    const tick = () => {
      if (!running) return;
      remaining -= 1;
      if (remaining <= 0) {
        phaseIdx = (phaseIdx + 1) % PHASES.length;
        remaining = PHASES[phaseIdx].secs;
      }
      renderBreath();
    };

    toggleBtn.addEventListener('click', () => {
      running = !running;
      if (running) {
        renderBreath();
        timerId = setInterval(tick, 1000);
      } else {
        clearInterval(timerId);
        renderBreath();
      }
    });

    resetBtn.addEventListener('click', () => {
      running = false;
      clearInterval(timerId);
      phaseIdx = 0;
      remaining = PHASES[0].secs;
      renderBreath();
    });

    renderBreath();
  }
})();

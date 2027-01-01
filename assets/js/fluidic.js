/* ==========================================================================
   Oneness Alchemy 2.0 — Fluidic UI/UX Runtime (Sacred Terracotta & Emerald)
   Powers:
   1. Living Watercolor Aurora Canvas (Misty Eucalyptus, Sand Silk, Terracotta & Gold)
   2. 4·4·6 Breath-Sync Halo Toggle
   3. Hero Emotional State Morphing Switcher (wired to live +91 93926 75156 WhatsApp)
   4. Interactive Blooming Lotus -> Phoenix Stage Dial (Heal · Align · Manifest)
   5. Tactile Emotional Alchemy Slider (Old Survival Pattern -> Grounded Alchemy)
   ========================================================================== */
(() => {
  const cfg = window.ONENESS_CONFIG || {};
  const waNum = cfg.whatsappNumber && /^\d{10,15}$/.test(String(cfg.whatsappNumber).trim())
    ? String(cfg.whatsappNumber).trim()
    : '919392675156';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- 1. Emotional State Morphing Engine ---- */
  const STATES = {
    'inner-child': {
      eyebrow: '✦ Welcome to Oneness Alchemy · Inner Child & Reparenting',
      title: 'Heal the Root. Reclaim Your Calm. <em>Rise Into Wholeness.</em>',
      desc: 'Guided by Kusumaa Kanumuri (M.A. Psychology, BCPA Life Member UK, Complex IFS Coach)—a calm, deeply confidential sanctuary to unwind childhood wounds, align your inner world, and manifest with grounded clarity.',
      shift: 'From <strong>people-pleasing &amp; feeling never enough</strong> &rarr; to <strong>unconditional self-worth &amp; calm boundaries</strong>.',
      phase: 'Phase I · Heal',
      caption: 'Inner Child Safety',
      waMsg: 'Hi Kusumaa, I resonated with Inner Child Healing on Oneness Alchemy and would love to ask about a clarity call.',
      blobBg: 'radial-gradient(circle at 30% 25%, #FFFFFF, #DCE8E0 56%, #F1E6D6 100%)',
      orbs: ['rgba(220,232,224,0.68)', 'rgba(241,230,214,0.64)', 'rgba(243,217,198,0.46)']
    },
    'nervous-system': {
      eyebrow: '✦ Pathway · Trauma Recovery & Somatic Calm',
      title: 'Let Your Nervous System Finally <em>Exhale &amp; Feel Safe</em>',
      desc: 'When you have lived in survival mode, even rest can feel unsafe. Using gentle IFS parts-work and somatic mindfulness, we help your body step out of hypervigilance at your own pace.',
      shift: 'From <strong>overthinking, tension &amp; emotional exhaustion</strong> &rarr; to <strong>grounded safety &amp; nervous-system steadiness</strong>.',
      phase: 'Phase I–II · Heal & Align',
      caption: 'Somatic Grounding',
      waMsg: 'Hi Kusumaa, I am feeling exhausted and constantly on edge and would like to explore Trauma Recovery / Mindfulness Coaching.',
      blobBg: 'radial-gradient(circle at 30% 25%, #FFFFFF, #D6E6DB 58%, #EBF2ED 100%)',
      orbs: ['rgba(214,230,219,0.74)', 'rgba(220,232,224,0.58)', 'rgba(232,201,126,0.34)']
    },
    'inner-critic': {
      eyebrow: '✦ Pathway · Inner Critic & Self-Worth Alchemy',
      title: 'Soften the Harsh Voice That Says <em>It&rsquo;s Never Enough</em>',
      desc: 'Your inner critic isn&rsquo;t your enemy—it&rsquo;s an exhausted protector trying to shield you from judgment. Together we transform perfectionism and shame into quiet, steady self-trust.',
      shift: 'From <strong>harsh perfectionism &amp; chronic guilt</strong> &rarr; to <strong>warm self-compassion &amp; peaceful confidence</strong>.',
      phase: 'Phase II · Align',
      caption: 'Compassionate Ally',
      waMsg: 'Hi Kusumaa, I struggle with harsh self-criticism and perfectionism and would love to know more about Inner Critic Healing.',
      blobBg: 'radial-gradient(circle at 30% 25%, #FFFFFF, #F3D9C6 56%, #F1E6D6 100%)',
      orbs: ['rgba(243,217,198,0.68)', 'rgba(241,230,214,0.62)', 'rgba(232,201,126,0.40)']
    },
    'conscious-rise': {
      eyebrow: '✦ Pathway · Conscious Parenting & Manifestation',
      title: 'Break Generational Cycles &amp; <em>Rise Into Your Next Chapter</em>',
      desc: 'When you heal the child within you, you stop reacting from old triggers—transforming how you parent, how you choose relationships, and what you allow yourself to manifest with ease.',
      shift: 'From <strong>repeating inherited family reactions</strong> &rarr; to <strong>conscious parenting &amp; aligned manifestation</strong>.',
      phase: 'Phase III · Manifest',
      caption: 'Phoenix Expansion',
      waMsg: 'Hi Kusumaa, I want to break generational patterns and explore Conscious Parenting / Manifestation Coaching.',
      blobBg: 'radial-gradient(circle at 30% 25%, #FFFFFF, #F1E6D6 46%, #E8C97E 100%)',
      orbs: ['rgba(232,201,126,0.48)', 'rgba(220,232,224,0.62)', 'rgba(243,217,198,0.52)']
    }
  };

  let activeOrbs = STATES['inner-child'].orbs;
  const pillGroup = document.querySelector('[data-emotion-pills]');
  const morphCopy = document.querySelector('[data-morph-copy]');
  const morphBlob = document.querySelector('[data-morph-blob]');

  if (pillGroup) {
    pillGroup.querySelectorAll('[data-emotion-state]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const data = STATES[btn.dataset.emotionState];
        if (!data) return;

        pillGroup.querySelectorAll('[data-emotion-state]').forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        activeOrbs = data.orbs;
        if (morphBlob) morphBlob.style.background = data.blobBg;

        const applyCopy = () => {
          const eyebrowEl = document.querySelector('[data-morph-eyebrow]');
          const titleEl = document.querySelector('[data-morph-title]');
          const descEl = document.querySelector('[data-morph-desc]');
          const shiftEl = document.querySelector('[data-morph-shift]');
          const phaseEl = document.querySelector('[data-vessel-phase]');
          const captionEl = document.querySelector('[data-vessel-caption]');
          const waEl = document.querySelector('[data-morph-wa]');

          if (eyebrowEl) eyebrowEl.innerHTML = data.eyebrow;
          if (titleEl) titleEl.innerHTML = data.title;
          if (descEl) descEl.innerHTML = data.desc;
          if (shiftEl) shiftEl.innerHTML = data.shift;
          if (phaseEl) phaseEl.textContent = data.phase;
          if (captionEl) captionEl.textContent = data.caption;
          if (waEl) waEl.href = `https://wa.me/${waNum}?text=${encodeURIComponent(data.waMsg)}`;
        };

        if (morphCopy && !prefersReduced) {
          morphCopy.classList.add('is-swapping');
          setTimeout(() => {
            applyCopy();
            morphCopy.classList.remove('is-swapping');
          }, 190);
        } else {
          applyCopy();
        }
      });
    });
  }

  /* ---- 2. 4·4·6 Breath-Sync Halo Toggle ---- */
  const breathStage = document.querySelector('[data-breath-stage]');
  const breathToggle = document.querySelector('[data-breath-toggle]');
  const breathLabel = document.querySelector('[data-breath-label]');
  const breathCue = document.querySelector('[data-vessel-cue]');
  let breathEnabled = !prefersReduced;
  let breathTimer = null;
  let phaseIdx = 0;

  const BREATH_PHASES = [
    { cls: 'breath-inhale', label: 'Breath Sync: On (Inhale 4s)', cue: 'Breathe in gently…', ms: 4000 },
    { cls: 'breath-hold', label: 'Breath Sync: On (Hold 4s)', cue: 'Rest in stillness…', ms: 4000 },
    { cls: 'breath-exhale', label: 'Breath Sync: On (Exhale 6s)', cue: 'Release slowly…', ms: 6000 }
  ];

  const tickBreath = () => {
    if (!breathEnabled) return;
    const p = BREATH_PHASES[phaseIdx];
    if (breathStage) {
      breathStage.classList.remove('breath-inhale', 'breath-hold', 'breath-exhale');
      breathStage.classList.add(p.cls);
    }
    if (breathLabel) breathLabel.textContent = p.label;
    if (breathCue) breathCue.textContent = p.cue;
    phaseIdx = (phaseIdx + 1) % BREATH_PHASES.length;
    breathTimer = setTimeout(tickBreath, p.ms);
  };

  if (breathStage || breathToggle) {
    if (breathEnabled) {
      tickBreath();
    } else if (breathToggle) {
      breathToggle.setAttribute('aria-pressed', 'false');
      if (breathLabel) breathLabel.textContent = 'Breath Sync: Still Mode';
      if (breathCue) breathCue.textContent = 'Still mode active';
    }

    breathToggle?.addEventListener('click', () => {
      breathEnabled = !breathEnabled;
      clearTimeout(breathTimer);
      breathToggle.setAttribute('aria-pressed', String(breathEnabled));
      if (breathEnabled) {
        tickBreath();
      } else {
        if (breathLabel) breathLabel.textContent = 'Breath Sync: Paused';
        if (breathCue) breathCue.textContent = 'Still mode active';
      }
    });
  }

  /* ---- 3. Living Watercolor Aurora Canvas ---- */
  const canvas = document.getElementById('oa-aurora-canvas');
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext('2d');
    let W = 0;
    let H = 0;
    const pointer = { x: 0.5, y: 0.35, tx: 0.5, ty: 0.35 };
    const orbs = [
      { bx: 0.16, by: 0.22, r: 0.42, speed: 0.00042, phase: 0 },
      { bx: 0.84, by: 0.26, r: 0.38, speed: 0.00036, phase: 2.1 },
      { bx: 0.52, by: 0.80, r: 0.44, speed: 0.00030, phase: 4.2 }
    ];

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', (e) => {
      pointer.tx = e.clientX / Math.max(1, W);
      pointer.ty = e.clientY / Math.max(1, H);
    }, { passive: true });

    const draw = (t) => {
      ctx.clearRect(0, 0, W, H);
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      const scale = breathEnabled ? 1 + 0.055 * Math.sin(t * 0.00045) : 1;

      orbs.forEach((o, i) => {
        const cx = (o.bx + 0.07 * Math.sin(t * o.speed + o.phase) + (pointer.x - 0.5) * (0.08 + i * 0.025)) * W;
        const cy = (o.by + 0.06 * Math.cos(t * o.speed * 1.1 + o.phase) + (pointer.y - 0.5) * (0.07 + i * 0.02)) * H;
        const rad = Math.min(W, H) * o.r * scale;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grad.addColorStop(0, activeOrbs[i % activeOrbs.length]);
        grad.addColorStop(1, 'rgba(250, 245, 238, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      });

      const gx = pointer.x * W;
      const gy = pointer.y * H;
      const gRad = Math.min(W, H) * 0.2;
      const gGrad = ctx.createRadialGradient(gx, gy, 0, gx, gy, gRad);
      gGrad.addColorStop(0, 'rgba(232, 201, 126, 0.22)');
      gGrad.addColorStop(1, 'rgba(232, 201, 126, 0)');
      ctx.fillStyle = gGrad;
      ctx.beginPath();
      ctx.arc(gx, gy, gRad, 0, Math.PI * 2);
      ctx.fill();

      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  /* ---- 4. Interactive Blooming Lotus -> Phoenix Stage Dial ---- */
  const lotusShell = document.querySelector('[data-lotus-dial]');
  if (lotusShell) {
    const LOTUS_STAGES = [
      {
        kicker: 'Stage 01 · Heal (The Root)',
        heading: 'Create Safety Beneath the Surface Before Anything Else',
        body: 'Like a lotus seed resting quietly in calm water, healing begins with safety—not force. We soothe your nervous system, hold space for trauma recovery and narcissistic abuse healing, and help protective parts feel seen without judgment.',
        badge: 'Stage I · Grounded Roots & Safety',
        chips: ['Trauma Recovery Healing', 'Narcissistic Abuse Coaching', 'Nervous System Calm'],
        bg: 'linear-gradient(135deg, rgba(255,255,255,0.96), rgba(220,232,224,0.58))',
        wa: 'Hi Kusumaa, I resonate with Stage 1 (Heal) and would love to book a complimentary 30-min call.',
        rot: { ol: -8, or: 8, ml: -4, mr: 4, center: 0.94, wOp: 0.08, wTr: 'scale(0.72) translateY(22px)' }
      },
      {
        kicker: 'Stage 02 · Align (The Opening Bud)',
        heading: 'Befriend Your Inner Child & Quiet the Harsh Inner Critic',
        body: 'As safety grows, old conditioning softens naturally. Through compassionate IFS reparenting and everyday mindfulness, we dissolve perfectionism, people-pleasing, and parent guilt so your choices come from self-trust.',
        badge: 'Stage II · Unfolding Inner Alignment',
        chips: ['Inner Child Healing', 'Inner Critic Healing', 'Mindfulness Coaching'],
        bg: 'linear-gradient(135deg, rgba(255,255,255,0.96), rgba(241,230,214,0.62))',
        wa: 'Hi Kusumaa, I resonate with Stage 2 (Align — Inner Child & Inner Critic) and would love to chat.',
        rot: { ol: -36, or: 36, ml: -18, mr: 18, center: 1.0, wOp: 0.45, wTr: 'scale(0.88) translateY(10px)' }
      },
      {
        kicker: 'Stage 03 · Manifest (Full Bloom & Phoenix Ascent)',
        heading: 'Rise With Clarity, Conscious Parenting & Aligned Expansion',
        body: 'When your inner world is no longer fighting the past, your energy returns home. You parent from calm presence instead of inherited triggers, hold steady boundaries, and manifest a life aligned with who you truly are.',
        badge: 'Stage III · Radiant Bloom & Phoenix Rise',
        chips: ['Conscious Parenting', 'Manifestation Coaching', 'Aligned Self-Leadership'],
        bg: 'linear-gradient(135deg, rgba(255,255,255,0.96), rgba(243,217,198,0.52), rgba(220,232,224,0.52))',
        wa: 'Hi Kusumaa, I resonate with Stage 3 (Manifest & Conscious Parenting) and would love to explore coaching.',
        rot: { ol: -62, or: 62, ml: -34, mr: 34, center: 1.06, wOp: 1, wTr: 'scale(1.04) translateY(-6px)' }
      }
    ];

    const applyStage = (idx) => {
      const s = LOTUS_STAGES[idx];
      if (!s) return;
      lotusShell.style.background = s.bg;
      lotusShell.querySelectorAll('[data-lotus-tab]').forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      const setTxt = (sel, txt) => {
        const el = lotusShell.querySelector(sel);
        if (el) el.textContent = txt;
      };
      setTxt('[data-lotus-kicker]', s.kicker);
      setTxt('[data-lotus-heading]', s.heading);
      setTxt('[data-lotus-body]', s.body);
      setTxt('[data-lotus-badge]', s.badge);

      const chipsEl = lotusShell.querySelector('[data-lotus-chips]');
      if (chipsEl) {
        chipsEl.innerHTML = s.chips.map((c) => `<span class="chip">${c}</span>`).join('');
      }
      const waEl = lotusShell.querySelector('[data-lotus-wa]');
      if (waEl) waEl.href = `https://wa.me/${waNum}?text=${encodeURIComponent(s.wa)}`;

      const setT = (id, tf) => {
        const el = lotusShell.querySelector(id);
        if (el) el.style.transform = tf;
      };
      setT('#oa-petal-ol', `rotate(${s.rot.ol}deg)`);
      setT('#oa-petal-or', `rotate(${s.rot.or}deg)`);
      setT('#oa-petal-ml', `rotate(${s.rot.ml}deg)`);
      setT('#oa-petal-mr', `rotate(${s.rot.mr}deg)`);
      setT('#oa-petal-center', `scale(${s.rot.center})`);
      const wings = lotusShell.querySelector('#oa-phoenix-wings');
      if (wings) {
        wings.style.opacity = s.rot.wOp;
        wings.style.transform = s.rot.wTr;
      }
    };

    lotusShell.querySelectorAll('[data-lotus-tab]').forEach((btn) => {
      btn.addEventListener('click', () => applyStage(Number(btn.dataset.lotusTab)));
    });
    applyStage(0);
  }

  /* ---- 5. Tactile Emotional Alchemy Slider ---- */
  const sliderPanel = document.querySelector('[data-alchemy-slider]');
  if (sliderPanel) {
    const range = sliderPanel.querySelector('input[type="range"]');
    const badge = sliderPanel.querySelector('[data-slider-badge]');
    const cDialogue = sliderPanel.querySelector('[data-slider-dialogue]');
    const cRelations = sliderPanel.querySelector('[data-slider-relations]');
    const cBody = sliderPanel.querySelector('[data-slider-body]');

    const renderSlider = (val) => {
      const v = Number(val);
      if (v < 34) {
        sliderPanel.style.background = 'linear-gradient(135deg, #F5E6DC, #FAF2EC)';
        if (badge) badge.textContent = 'Old Survival Pattern';
        if (cDialogue) cDialogue.textContent = '“If I say no or make one mistake, people will pull away or judge me.”';
        if (cRelations) cRelations.textContent = '“I over-give, walk on eggshells, or snap at my child when overwhelmed—then drown in guilt.”';
        if (cBody) cBody.textContent = '“Tight jaw, racing thoughts at 2 AM, exhausted yet unable to truly rest.”';
      } else if (v < 70) {
        sliderPanel.style.background = 'linear-gradient(135deg, #F6EDE2, #FAF5EE)';
        if (badge) badge.textContent = `Gentle Shift (${v}%)`;
        if (cDialogue) cDialogue.textContent = '“I notice my inner critic activating—and I can pause with curiosity instead of shame.”';
        if (cRelations) cRelations.textContent = '“I catch old triggers before reacting, taking one calm breath before responding.”';
        if (cBody) cBody.textContent = '“My shoulders soften, my exhale lengthens, and I begin trusting my own pace.”';
      } else {
        sliderPanel.style.background = 'linear-gradient(135deg, #E5F0E8, #FAF5EE, #F8EFE0)';
        if (badge) badge.textContent = 'Grounded Alchemy';
        if (cDialogue) cDialogue.textContent = '“I am inherently worthy—even when I rest, set a firm boundary, or choose myself.”';
        if (cRelations) cRelations.textContent = '“I parent and love from calm presence, breaking generational patterns with warmth.”';
        if (cBody) cBody.textContent = '“Deep steady breath, emotional resilience, and clear creative energy for what matters.”';
      }
    };

    range?.addEventListener('input', (e) => renderSlider(e.target.value));
    renderSlider(range?.value ?? 50);
  }
})();

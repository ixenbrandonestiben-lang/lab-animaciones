// Motor de animaciones cinematográficas UI con GSAP 3.15 + partículas ambientales Canvas (100% offline).
(() => {
  'use strict';

  const prefersReduced = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hasGsap = () => typeof window !== 'undefined' && typeof window.gsap === 'object' && window.gsap;

  let activeTweens = [];
  let particleRaf = null;
  let activeCanvas = null;

  function killMapTweens() {
    activeTweens.forEach(t => { try { t.kill(); } catch {} });
    activeTweens = [];
    if (particleRaf) {
      cancelAnimationFrame(particleRaf);
      particleRaf = null;
    }
    activeCanvas = null;
  }

  function animateHomeEntrance() {
    if (!hasGsap() || prefersReduced()) return;
    const gsap = window.gsap;
    gsap.fromTo(
      '#home .hero',
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.48, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
    const cards = document.querySelectorAll('#home .world-tab');
    if (cards.length) {
      gsap.fromTo(
        cards,
        { y: 20, scale: 0.94, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.44, stagger: 0.06, ease: 'back.out(1.4)', clearProps: 'transform,opacity' }
      );
    }
    const rules = document.querySelectorAll('#rulesSection:not(.rules-collapsed) .method-card');
    if (rules.length) {
      gsap.fromTo(
        rules,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.07, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  function animateTheoryEntrance() {
    if (!hasGsap() || prefersReduced()) return;
    const gsap = window.gsap;
    gsap.fromTo(
      '#theoryLeftPanel, #mentorBox, #conceptCardsHost .concept-card, .analogy-card-v6, #theoryCompareBar, #goR2Btn',
      { y: 20, opacity: 0, scale: 0.97 },
      { y: 0, opacity: 1, scale: 1, duration: 0.46, stagger: 0.065, ease: 'back.out(1.25)', clearProps: 'transform,opacity' }
    );
    const notebook = document.querySelector('#analogyIconHost svg');
    if (notebook) {
      activeTweens.push(
        gsap.to(notebook, { y: -4, rotation: 3, duration: 2.1, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      );
    }
    const mentorSvg = document.querySelector('#mentorAvatar svg.bit-mascot');
    if (mentorSvg) {
      activeTweens.push(
        gsap.to(mentorSvg, { y: -4, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      );
    }
  }

  function animatePracticeEntrance() {
    if (!hasGsap() || prefersReduced()) return;
    const gsap = window.gsap;
    gsap.fromTo(
      '#level .panel.editor, #level .panel.preview',
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.42, stagger: 0.09, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
    const chips = document.querySelectorAll('#symbolBar .sym-btn--puzzle');
    if (chips.length) {
      gsap.fromTo(
        chips,
        { y: 12, scale: 0.88, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.36, stagger: 0.04, ease: 'back.out(1.65)', clearProps: 'transform,opacity' }
      );
    }
  }

  function animateIslandMap(mapRoot, worldId = 1) {
    killMapTweens();
    if (!mapRoot) return;

    if (hasGsap() && !prefersReduced()) {
      const gsap = window.gsap;

      const nodes = mapRoot.querySelectorAll('.island-node');
      if (nodes.length) {
        activeTweens.push(
          gsap.fromTo(
            nodes,
            { scale: 0.45, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.44, stagger: 0.045, ease: 'back.out(1.8)', clearProps: 'opacity' }
          )
        );
      }

      const mascot = mapRoot.querySelector('.island-node.current .island-mascot-wrap');
      if (mascot) {
        activeTweens.push(
          gsap.to(mascot, { y: -8, duration: 1.3, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        );
      }

      const currentRing = mapRoot.querySelector('.island-node.current .island-active-ring');
      if (currentRing) {
        activeTweens.push(
          gsap.fromTo(
            currentRing,
            { scale: 0.9, opacity: 0.92 },
            { scale: 1.55, opacity: 0, duration: 1.55, repeat: -1, ease: 'power1.out' }
          )
        );
      }

      const flags = mapRoot.querySelectorAll('.island-flag-svg');
      if (flags.length) {
        activeTweens.push(
          gsap.to(flags, {
            rotation: 7,
            transformOrigin: '25% 95%',
            duration: 1.35,
            stagger: 0.12,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
        );
      }

      const readyChests = mapRoot.querySelectorAll('.island-chest.ready');
      if (readyChests.length) {
        activeTweens.push(
          gsap.to(readyChests, { y: -5, scale: 1.08, duration: 0.9, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        );
      }
    }

    const canvas = mapRoot.querySelector('.map-fx-canvas');
    if (canvas && !prefersReduced()) {
      mountMapParticles(canvas, worldId);
    }
  }

  function mountMapParticles(canvas, worldId = 1) {
    activeCanvas = canvas;
    const ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;

    const paletteByWorld = {
      1: ['rgba(255,255,255,0.72)', 'rgba(103,232,249,0.78)', 'rgba(253,224,71,0.75)'],
      2: ['rgba(244,114,182,0.75)', 'rgba(192,132,252,0.8)', 'rgba(34,211,238,0.75)'],
      3: ['rgba(56,189,248,0.82)', 'rgba(129,140,248,0.75)', 'rgba(224,242,254,0.75)'],
      4: ['rgba(251,146,60,0.85)', 'rgba(250,204,21,0.8)', 'rgba(34,211,238,0.78)'],
      5: ['rgba(253,224,71,0.9)', 'rgba(52,245,197,0.8)', 'rgba(216,180,254,0.8)'],
    };
    const colors = paletteByWorld[worldId] || paletteByWorld[1];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(240, Math.round(rect.width || 420));
      canvas.height = Math.max(320, Math.round(rect.height || 620));
    };
    resize();

    const dots = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.3 + Math.random() * 2.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: worldId === 4 ? -(0.28 + Math.random() * 0.5) : (Math.random() - 0.5) * 0.25,
      phase: i * 0.45,
      color: colors[i % colors.length],
    }));

    function tick() {
      if (activeCanvas !== canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        d.phase += 0.045;
        if (d.x < -8) d.x = canvas.width + 8;
        if (d.x > canvas.width + 8) d.x = -8;
        if (d.y < -8) d.y = canvas.height + 8;
        if (d.y > canvas.height + 8) d.y = -8;
        const alpha = 0.35 + 0.6 * (0.5 + 0.5 * Math.sin(d.phase));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      particleRaf = requestAnimationFrame(tick);
    }
    particleRaf = requestAnimationFrame(tick);
  }

  function burstConfetti(anchorEl, count = 22) {
    if (!anchorEl || !hasGsap() || prefersReduced() || typeof document === 'undefined') return;
    const gsap = window.gsap;
    const rect = anchorEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ['#34f5c5', '#38bdf8', '#fbbf24', '#f472b6', '#a78bfa', '#fb923c'];

    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'fx-confetti-dot';
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.background = colors[i % colors.length];
      p.style.width = `${6 + (i % 4) * 2}px`;
      p.style.height = `${6 + ((i + 1) % 3) * 3}px`;
      document.body.appendChild(p);
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const dist = 65 + Math.random() * 115;
      gsap.fromTo(
        p,
        { x: 0, y: 0, scale: 0.4, opacity: 1, rotation: 0 },
        {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist - 30,
          scale: 1,
          opacity: 0,
          rotation: (Math.random() - 0.5) * 520,
          duration: 0.72 + Math.random() * 0.35,
          ease: 'power2.out',
          onComplete: () => p.remove(),
        }
      );
    }
  }

  function animateVictoryModal(modalEl) {
    if (!modalEl || !hasGsap() || prefersReduced()) return;
    const gsap = window.gsap;
    const card = modalEl.querySelector('.modal-card');
    if (card) {
      gsap.fromTo(card, { scale: 0.86, y: 24, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.45, ease: 'back.out(1.5)', clearProps: 'transform,opacity' });
    }
    const bit = modalEl.querySelector('#winMascot svg');
    if (bit) {
      gsap.fromTo(bit, { scale: 0.5, y: 18 }, { scale: 1, y: 0, duration: 0.52, delay: 0.1, ease: 'elastic.out(1, 0.55)', clearProps: 'transform' });
    }
    const stars = modalEl.querySelectorAll('#winStars svg path, #winStars svg polygon');
    if (stars.length) {
      gsap.fromTo(stars, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, stagger: 0.08, delay: 0.16, ease: 'back.out(2)', transformOrigin: '50% 50%', clearProps: 'transform,opacity' });
    }
    const badges = modalEl.querySelectorAll('.win-badges > *:not(.hidden)');
    if (badges.length) {
      gsap.fromTo(badges, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.36, stagger: 0.08, delay: 0.28, ease: 'back.out(1.6)', clearProps: 'transform,opacity' });
    }
    if (card) setTimeout(() => burstConfetti(card, 28), 160);
  }

  function animateChestModal(modalEl) {
    if (!modalEl || !hasGsap() || prefersReduced()) return;
    const gsap = window.gsap;
    const card = modalEl.querySelector('.modal-card');
    const chest = modalEl.querySelector('#chestIcon');
    if (card) {
      gsap.fromTo(card, { scale: 0.84, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.42, ease: 'back.out(1.6)', clearProps: 'transform,opacity' });
    }
    if (chest) {
      const tl = gsap.timeline();
      tl.to(chest, { rotation: -8, duration: 0.08 })
        .to(chest, { rotation: 8, duration: 0.08 })
        .to(chest, { rotation: -5, duration: 0.07 })
        .to(chest, { rotation: 0, scale: 1.14, duration: 0.18, ease: 'back.out(2.2)' })
        .to(chest, { scale: 1, duration: 0.22, ease: 'power2.out', clearProps: 'transform' });
      setTimeout(() => burstConfetti(chest, 30), 230);
    }
  }

  function animateGrimorioCards(gridEl) {
    if (!gridEl || !hasGsap() || prefersReduced()) return;
    const cards = Array.from(gridEl.querySelectorAll('.spell-card')).slice(0, 18);
    if (!cards.length) return;
    window.gsap.fromTo(
      cards,
      { y: 16, scale: 0.94, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 0.34, stagger: 0.028, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }

  function popElement(el) {
    if (!el || !hasGsap() || prefersReduced()) return;
    window.gsap.fromTo(
      el,
      { scale: 0.88, opacity: 0.75 },
      { scale: 1, opacity: 1, duration: 0.34, ease: 'back.out(2.1)', clearProps: 'transform,opacity' }
    );
  }

  function shakeElement(el) {
    if (!el || !hasGsap() || prefersReduced()) return;
    window.gsap.fromTo(
      el,
      { x: -6 },
      { x: 0, duration: 0.36, ease: 'elastic.out(1.2, 0.25)', clearProps: 'transform' }
    );
  }

  window.LAB = window.LAB || {};
  window.LAB.fx = {
    animateHomeEntrance,
    animateTheoryEntrance,
    animatePracticeEntrance,
    animateIslandMap,
    animateVictoryModal,
    animateChestModal,
    animateGrimorioCards,
    burstConfetti,
    killMapTweens,
    popElement,
    shakeElement,
  };
})();

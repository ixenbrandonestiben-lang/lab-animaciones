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
      '#home .hero, #home .rules-section, #home .world-tab',
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.48, stagger: 0.055, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }

  function animateTheoryEntrance() {
    if (!hasGsap() || prefersReduced()) return;
    const gsap = window.gsap;
    gsap.fromTo(
      '#theoryLeftPanel, #mentorBox, #conceptCardsHost .concept-card, .analogy-card-v6, #theoryCompareBar, #goR2Btn',
      { y: 18, opacity: 0, scale: 0.98 },
      { y: 0, opacity: 1, scale: 1, duration: 0.45, stagger: 0.06, ease: 'back.out(1.2)', clearProps: 'transform,opacity' }
    );
  }

  function animatePracticeEntrance() {
    if (!hasGsap() || prefersReduced()) return;
    const gsap = window.gsap;
    gsap.fromTo(
      '#level .panel.editor, #level .panel.preview',
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
    const chips = document.querySelectorAll('#symbolBar .sym-btn--puzzle');
    if (chips.length) {
      gsap.fromTo(
        chips,
        { y: 10, scale: 0.92, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.34, stagger: 0.035, ease: 'back.out(1.5)', clearProps: 'transform,opacity' }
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
            { scale: 0.55, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.42, stagger: 0.04, ease: 'back.out(1.7)', clearProps: 'opacity' }
          )
        );
      }

      const mascot = mapRoot.querySelector('.island-node.current .island-mascot-wrap, .island-node.current > svg.bit-mascot');
      if (mascot) {
        activeTweens.push(
          gsap.to(mascot, {
            y: -7,
            duration: 1.35,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
        );
      }

      const currentRing = mapRoot.querySelector('.island-node.current .island-active-ring');
      if (currentRing) {
        activeTweens.push(
          gsap.fromTo(
            currentRing,
            { scale: 0.92, opacity: 0.9 },
            { scale: 1.48, opacity: 0, duration: 1.6, repeat: -1, ease: 'power1.out' }
          )
        );
      }

      const flags = mapRoot.querySelectorAll('.island-flag-svg');
      if (flags.length) {
        activeTweens.push(
          gsap.to(flags, {
            rotation: 6,
            transformOrigin: '25% 95%',
            duration: 1.4,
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
          gsap.to(readyChests, {
            y: -5,
            scale: 1.07,
            duration: 0.95,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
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
      1: ['rgba(255,255,255,0.65)', 'rgba(103,232,249,0.72)', 'rgba(253,224,71,0.7)'],
      2: ['rgba(244,114,182,0.72)', 'rgba(192,132,252,0.75)', 'rgba(34,211,238,0.7)'],
      3: ['rgba(56,189,248,0.78)', 'rgba(129,140,248,0.72)', 'rgba(224,242,254,0.7)'],
      4: ['rgba(251,146,60,0.8)', 'rgba(250,204,21,0.75)', 'rgba(34,211,238,0.75)'],
      5: ['rgba(253,224,71,0.85)', 'rgba(52,245,197,0.75)', 'rgba(216,180,254,0.75)'],
    };
    const colors = paletteByWorld[worldId] || paletteByWorld[1];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(240, Math.round(rect.width || 420));
      canvas.height = Math.max(320, Math.round(rect.height || 620));
    };
    resize();

    const dots = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.2 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.28,
      vy: worldId === 4 ? -(0.25 + Math.random() * 0.45) : (Math.random() - 0.5) * 0.25,
      phase: i * 0.5,
      color: colors[i % colors.length],
    }));

    function tick() {
      if (activeCanvas !== canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        d.phase += 0.04;
        if (d.x < -8) d.x = canvas.width + 8;
        if (d.x > canvas.width + 8) d.x = -8;
        if (d.y < -8) d.y = canvas.height + 8;
        if (d.y > canvas.height + 8) d.y = -8;
        const alpha = 0.32 + 0.58 * (0.5 + 0.5 * Math.sin(d.phase));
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

  function popElement(el) {
    if (!el || !hasGsap() || prefersReduced()) return;
    window.gsap.fromTo(
      el,
      { scale: 0.9, opacity: 0.7 },
      { scale: 1, opacity: 1, duration: 0.36, ease: 'back.out(2)', clearProps: 'transform,opacity' }
    );
  }

  window.LAB = window.LAB || {};
  window.LAB.fx = {
    animateHomeEntrance,
    animateTheoryEntrance,
    animatePracticeEntrance,
    animateIslandMap,
    killMapTweens,
    popElement,
  };
})();

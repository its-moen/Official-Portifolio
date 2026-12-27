/* site-shell.js: shared page shell (particles, loader, cursor, header, scroll progress) */

function safely(step) {
  try { step(); } catch (err) { console.error(err); }
}

function initSiteShell() {
  safely(initLoader);
  safely(initProtect);
  safely(() => {
    const canvas = document.getElementById("pageParticles");
    if (!canvas) return;
    const isNarrow = window.innerWidth < 700;
    initParticleField(canvas, isNarrow ? { count: 50, maxSize: 10, maxAlpha: 0.4 } : {});
  });
  safely(initCustomCursor);
  safely(initHeaderAndNav);
  safely(initScrollProgress);
  safely(initRevealOnScroll);
}

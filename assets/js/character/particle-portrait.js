const portraitParticleCleanups = new WeakMap();

const PARTICLE_SETTINGS = {
  gridSize: 4,
  contrast: 1,
  sizeVariation: 0.3,
  mouseRadius: 20,
  repulsion: 0.3,
  returnSpeed: 0.3,
  accentColor: '#00d9ff',
  accentProbability: 0.02,
  damping: 0.85
};

export function mountParticlePortrait(canvas, src) {
  if (!canvas) {
    return () => {};
  }

  portraitParticleCleanups.get(canvas)?.();

  const context = canvas.getContext('2d');
  const offscreen = (canvas.ownerDocument ?? document).createElement('canvas');
  const offscreenContext = offscreen.getContext('2d', { willReadFrequently: true });
  if (!context || !offscreenContext) {
    const still = canvas.ownerDocument.createElement('img');
    still.src = src;
    still.alt = 'Thomas Yao';
    canvas.replaceWith(still);
    return () => still.replaceWith(canvas);
  }

  const image = new Image();
  const particles = [];
  const mouse = { x: -9999, y: -9999, active: false };
  const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const panel = canvas.closest('[data-slide]');
  const stage = canvas.closest('[data-active-slide]');
  let frameId = 0;
  let resizeFrame = 0;
  let disposed = false;
  let logicalWidth = 0;
  let logicalHeight = 0;
  let quietFrames = 0;

  const isActive = () => (
    !document.hidden
    && (!panel || !stage || stage.dataset.activeSlide === panel.dataset.slide)
  );

  const cancelDraw = () => {
    cancelAnimationFrame(frameId);
    frameId = 0;
  };

  const requestDraw = () => {
    if (disposed || frameId || !isActive()) {
      return;
    }

    frameId = requestAnimationFrame(draw);
  };

  const scheduleBuild = () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      if (disposed || !image.complete || !image.width || !image.height) {
        return;
      }

      const bounds = canvas.getBoundingClientRect();
      logicalWidth = Math.max(1, Math.round(bounds.width));
      logicalHeight = Math.max(1, Math.round(bounds.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(logicalWidth * dpr));
      canvas.height = Math.max(1, Math.round(logicalHeight * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      offscreen.width = logicalWidth;
      offscreen.height = logicalHeight;
      offscreenContext.clearRect(0, 0, logicalWidth, logicalHeight);

      const scale = Math.max(logicalWidth / image.width, logicalHeight / image.height);
      const drawWidth = image.width * scale;
      const drawHeight = image.height * scale;

      const drawX = (logicalWidth - drawWidth) / 2;
      const drawY = (logicalHeight - drawHeight) / 2;
      offscreenContext.drawImage(image, drawX, drawY, drawWidth, drawHeight);

      const pixelData = offscreenContext.getImageData(0, 0, logicalWidth, logicalHeight).data;
      particles.length = 0;

      for (let y = 0; y < logicalHeight; y += PARTICLE_SETTINGS.gridSize) {
        for (let x = 0; x < logicalWidth; x += PARTICLE_SETTINGS.gridSize) {
          const index = ((y * logicalWidth) + x) * 4;
          const alpha = pixelData[index + 3] / 255;

          if (alpha < 0.08) {
            continue;
          }

          const brightness = Math.min(
            255,
            (((pixelData[index] + pixelData[index + 1] + pixelData[index + 2]) / 3) * PARTICLE_SETTINGS.contrast)
          );
          const sizeBase = (brightness / 255) * PARTICLE_SETTINGS.gridSize * 0.9;
          const size = sizeBase * (1 - PARTICLE_SETTINGS.sizeVariation + (Math.random() * PARTICLE_SETTINGS.sizeVariation * 2));

          if (size < 0.5) {
            continue;
          }

          particles.push({
            x,
            y,
            baseX: x,
            baseY: y,
            vx: 0,
            vy: 0,
            size,
            color: Math.random() < PARTICLE_SETTINGS.accentProbability ? PARTICLE_SETTINGS.accentColor : '#f3fbff'
          });
        }
      }

      requestDraw();
    });
  };

  function draw() {
    frameId = 0;

    if (disposed || !isActive() || !logicalWidth || !logicalHeight) {
      return;
    }

    context.clearRect(0, 0, logicalWidth, logicalHeight);
    context.fillStyle = '#02070d';
    context.fillRect(0, 0, logicalWidth, logicalHeight);

    let isMoving = false;

    for (const particle of particles) {
      if (mouse.active) {
        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;
        if (Math.abs(dx) < PARTICLE_SETTINGS.mouseRadius && Math.abs(dy) < PARTICLE_SETTINGS.mouseRadius) {
          const distance = Math.hypot(dx, dy) || 1;

          if (distance < PARTICLE_SETTINGS.mouseRadius) {
            const force = (1 - (distance / PARTICLE_SETTINGS.mouseRadius)) * PARTICLE_SETTINGS.repulsion * 1.8;
            particle.vx += (dx / distance) * force;
            particle.vy += (dy / distance) * force;
          }
        }
      }

      particle.vx += (particle.baseX - particle.x) * PARTICLE_SETTINGS.returnSpeed * 0.04;
      particle.vy += (particle.baseY - particle.y) * PARTICLE_SETTINGS.returnSpeed * 0.04;
      particle.vx *= PARTICLE_SETTINGS.damping;
      particle.vy *= PARTICLE_SETTINGS.damping;
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (
        Math.abs(particle.vx) > 0.01
        || Math.abs(particle.vy) > 0.01
        // Under a stationary pointer the equilibrium is displaced from the base.
        || (!mouse.active && Math.abs(particle.baseX - particle.x) > 0.05)
        || (!mouse.active && Math.abs(particle.baseY - particle.y) > 0.05)
      ) {
        isMoving = true;
      }

      context.fillStyle = particle.color;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fill();
    }

    quietFrames = isMoving ? 0 : quietFrames + 1;
    if (isMoving || (mouse.active && quietFrames < 4)) {
      requestDraw();
    }
  }

  const pointerMove = (event) => {
    if (motion?.matches) return;
    const bounds = canvas.getBoundingClientRect();
    mouse.x = event.clientX - bounds.left;
    mouse.y = event.clientY - bounds.top;
    mouse.active = true;
    quietFrames = 0;
    requestDraw();
  };

  const pointerLeave = () => {
    if (!mouse.active) return;
    mouse.active = false;
    mouse.x = -9999;
    mouse.y = -9999;
    requestDraw();
  };

  const syncMotion = () => {
    if (!motion.matches) return;
    pointerLeave();
    for (const particle of particles) {
      particle.x = particle.baseX;
      particle.y = particle.baseY;
      particle.vx = particle.vy = 0;
    }
    requestDraw();
  };

  const handleLoad = () => {
    scheduleBuild();
  };

  const syncActiveState = () => {
    if (isActive()) {
      requestDraw();
    } else {
      cancelDraw();
    }
  };

  const stageObserver = stage && typeof MutationObserver !== 'undefined'
    ? new MutationObserver(syncActiveState)
    : null;
  const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleBuild) : null;

  image.addEventListener('load', handleLoad);
  image.src = src;
  canvas.addEventListener('pointermove', pointerMove);
  canvas.addEventListener('pointerleave', pointerLeave);
  canvas.addEventListener('pointercancel', pointerLeave);
  motion?.addEventListener?.('change', syncMotion);
  if (resizeObserver) resizeObserver.observe(canvas);
  else window.addEventListener('resize', scheduleBuild);
  document.addEventListener('visibilitychange', syncActiveState);
  stageObserver?.observe(stage, { attributes: true, attributeFilter: ['data-active-slide'] });

  const cleanup = () => {
    disposed = true;
    cancelDraw();
    cancelAnimationFrame(resizeFrame);
    image.removeEventListener('load', handleLoad);
    canvas.removeEventListener('pointermove', pointerMove);
    canvas.removeEventListener('pointerleave', pointerLeave);
    canvas.removeEventListener('pointercancel', pointerLeave);
    motion?.removeEventListener?.('change', syncMotion);
    window.removeEventListener('resize', scheduleBuild);
    resizeObserver?.disconnect();
    document.removeEventListener('visibilitychange', syncActiveState);
    stageObserver?.disconnect();
  };

  portraitParticleCleanups.set(canvas, cleanup);
  return cleanup;
}

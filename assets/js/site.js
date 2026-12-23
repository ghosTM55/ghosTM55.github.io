const INTRO_DURATION_MS = 900;
const CHARACTER_VISIT_KEY = 'thomas:visited-console';
const CHARACTER_RESOURCES = [
  ['/character/', 'document'],
  ['/assets/css/main.css?v=8ed266881308', 'style'],
  ['/assets/js/character-site.js?v=36d976931d0e', 'script'],
  ['/assets/portrait.webp?v=ef76605c729f', 'image']
];

function hasVisitedConsole() {
  try {
    return sessionStorage.getItem(CHARACTER_VISIT_KEY) === '1';
  } catch {
    return false;
  }
}

function preloadCharacterResources() {
  if (navigator.connection?.saveData) return;

  for (const [href, as] of CHARACTER_RESOURCES) {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = as;
    link.href = href;
    document.head.appendChild(link);
  }
}

function initializeEnterTransition(link, dialog, motion) {
  const skip = dialog?.querySelector('#skip-transition');
  if (!link || !skip || !dialog.showModal) return;

  let timer;
  let visited = hasVisitedConsole();
  let primed = false;

  const prime = () => {
    if (primed) return;
    primed = true;
    try {
      preloadCharacterResources();
    } catch {
      // An optional resource hint must never block a normal link.
    }
  };

  const remember = () => {
    visited = true;
    try {
      sessionStorage.setItem(CHARACTER_VISIT_KEY, '1');
    } catch {
      // Browsers may deny storage. The in-memory flag still survives a cached return.
    }
  };

  const reset = () => {
    window.clearTimeout(timer);
    timer = undefined;
    if (dialog.open) dialog.close();
  };

  const navigate = () => {
    if (!dialog.open) return;
    remember();
    reset();
    window.location.href = link.href;
  };

  link.addEventListener('pointerenter', prime, { once: true });
  link.addEventListener('focus', prime, { once: true });
  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (dialog.open) {
      event.preventDefault();
      navigate();
      return;
    }
    if (motion.matches || visited || event.detail === 0) {
      remember();
      return;
    }

    prime();
    dialog.style.setProperty('--intro-duration', INTRO_DURATION_MS + 'ms');
    // Leave the native navigation intact if modal activation fails.
    try {
      dialog.showModal();
    } catch {
      return;
    }
    event.preventDefault();
    timer = window.setTimeout(navigate, INTRO_DURATION_MS);
  });

  skip.addEventListener('click', navigate);
  dialog.addEventListener('cancel', reset);
  motion.addEventListener?.('change', () => {
    if (motion.matches) navigate();
  });
  window.addEventListener('pagehide', reset);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) reset();
  });
}

function playSplitFlap(words, motion) {
  if (!words.length || motion.matches || document.hidden || hasVisitedConsole()) return;

  // Keep the readable text and its intrinsic dimensions in place throughout.
  const letters = [];
  const rows = [];
  for (const word of words) {
    const row = document.createElement('span');
    row.className = 'flap-row';
    row.setAttribute('aria-hidden', 'true');
    for (const char of word.textContent) {
      const slot = document.createElement('span');
      slot.textContent = char;
      slot.dataset.glyph = char;
      row.appendChild(slot);
      if (char !== ' ') letters.push(slot);
    }
    rows.push(row);
    word.appendChild(row);
    word.classList.add('is-flipping');
  }

  let frame;
  let lastStep = -1;
  const start = performance.now();
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

  const finish = () => {
    cancelAnimationFrame(frame);
    for (const row of rows) {
      row.parentNode.classList.remove('is-flipping');
      row.remove();
    }
    document.removeEventListener('visibilitychange', finish);
    document.removeEventListener('focusin', finish);
    motion.removeEventListener?.('change', finish);
  };

  const tick = (now) => {
    const elapsed = now - start;
    if (elapsed >= 760) return finish();

    const step = Math.floor(elapsed / 45);
    if (step !== lastStep) {
      lastStep = step;
      letters.forEach((slot, index) => {
        const age = elapsed - (500 * index / letters.length);
        const scrambling = age >= 0 && age < 260;
        const glyph = scrambling
          ? glyphs[Math.floor(Math.random() * glyphs.length)]
          : slot.textContent;
        if (slot.dataset.glyph !== glyph) slot.dataset.glyph = glyph;
      });
    }
    frame = requestAnimationFrame(tick);
  };

  document.addEventListener('visibilitychange', finish);
  document.addEventListener('focusin', finish);
  motion.addEventListener?.('change', finish);
  frame = requestAnimationFrame(tick);
}

function initializeShader(frame, motion) {
  if (!frame?.dataset.src || navigator.connection?.saveData) return;
  let ready = false;
  let pending = 0;
  let pointer = null;

  const sendPointer = () => {
    pending = 0;
    if (!ready) return;
    const bounds = frame.getBoundingClientRect();
    // A sandbox without allow-same-origin has an opaque origin. Only send fractions.
    frame.contentWindow?.postMessage({
      type: 'wave-pointer',
      x: pointer ? (pointer.x - bounds.left) / bounds.width : -1,
      y: pointer ? 1 - (pointer.y - bounds.top) / bounds.height : -1
    }, '*');
  };

  const queuePointer = (event) => {
    if (!ready) return;
    pointer = event.type === 'pointermove' ? { x: event.clientX, y: event.clientY } : null;
    if (!pending) pending = requestAnimationFrame(sendPointer);
  };

  const sync = () => {
    if (motion.matches) {
      ready = false;
      frame.classList.remove('is-ready');
      frame.removeAttribute('src');
    } else if (!frame.hasAttribute('src')) {
      frame.src = frame.dataset.src;
    }
  };

  window.addEventListener('message', (event) => {
    if (event.source !== frame.contentWindow || event.origin !== 'null' || motion.matches) return;
    if (event.data !== 'wave-ready' && event.data !== 'wave-unavailable') return;
    ready = event.data === 'wave-ready';
    frame.classList.toggle('is-ready', ready);
  });
  document.addEventListener('pointermove', queuePointer, { passive: true });
  document.documentElement.addEventListener('pointerleave', queuePointer);
  document.addEventListener('pointercancel', queuePointer);
  document.addEventListener('pointerup', (event) => {
    if (event.pointerType !== 'mouse') queuePointer(event);
  });
  window.addEventListener('blur', queuePointer);
  motion.addEventListener?.('change', sync);

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(sync, { timeout: 800 });
  } else {
    window.setTimeout(sync, 220);
  }
}

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
initializeEnterTransition(
  document.getElementById('enter-world'),
  document.getElementById('page-transition'),
  motionPreference
);
initializeShader(document.getElementById('cover-shader'), motionPreference);
playSplitFlap(document.querySelectorAll('.bio li > span'), motionPreference);

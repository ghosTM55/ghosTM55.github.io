export const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');

export const toClassSlug = (value) => String(value)
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '') || 'item';

// One listener set per mount point, including observers and scheduled work.
const mounted = new WeakMap();

export function createScope(root) {
  mounted.get(root)?.();
  const cleanups = [];
  const dispose = () => {
    if (mounted.get(root) !== dispose) return;
    mounted.delete(root);
    for (const cleanup of cleanups.reverse()) cleanup();
  };
  mounted.set(root, dispose);
  return {
    dispose,
    add(cleanup) {
      cleanups.push(cleanup);
    },
    listen(target, event, callback, options) {
      target.addEventListener(event, callback, options);
      cleanups.push(() => target.removeEventListener?.(event, callback, options));
    }
  };
}

export function setPressed(button, pressed) {
  button.classList?.toggle?.('is-active', pressed);
  button.setAttribute('aria-pressed', String(pressed));
}

export function setupHint(root, name) {
  const hint = root.querySelector?.('[data-hint]');
  if (!hint) return () => {};
  hint.id = name + '-hint';
  const key = 'character.hint.' + name;
  // Storage can be unavailable in private or embedded contexts.
  let storage;
  try {
    storage = root.ownerDocument?.defaultView?.localStorage;
    hint.hidden = storage?.getItem(key) === 'seen';
  } catch {
    storage = null;
  }
  if (!hint.hidden) root.setAttribute('aria-describedby', hint.id);
  return () => {
    if (hint.hidden) return;
    hint.hidden = true;
    root.removeAttribute('aria-describedby');
    try {
      storage?.setItem(key, 'seen');
    } catch {
      // The hint stays dismissed for this visit.
    }
  };
}

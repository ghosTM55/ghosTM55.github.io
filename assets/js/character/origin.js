import { originNarrative } from '../character-site-data.js?v=29ac521bad88';
import { createScope, escapeHtml, setPressed, setupHint } from './utils.js?v=9d2c30b9d997';

const getOriginNodes = (narrative = originNarrative) => (narrative.layers ?? []).flatMap((layer) => layer.nodes ?? []);

export { getOriginNodes };

export const renderOriginTechTree = (layers = []) => `
  <p class="origin-tech-hint" data-hint>Select a node to see what it unlocked</p>
  <div class="origin-tech-tree" aria-label="Foundation tech tree">
    ${layers.map((layer) => `
      <section class="origin-tech-layer" data-origin-layer="${escapeHtml(layer.id)}">
        <header class="origin-tech-layer__header">
          <span>${escapeHtml(layer.code)}</span>
          <strong>${escapeHtml(layer.label)}</strong>
        </header>
        <div class="origin-tech-layer__nodes">
          ${(layer.nodes ?? []).map((node) => `
            <div class="origin-branch-cluster">
              <button
                class="origin-tech-node"
                type="button"
                data-origin-node="${escapeHtml(node.id)}"
                aria-haspopup="dialog"
                aria-controls="starting-stats-detail"
                aria-pressed="false"
              >
                <i class="origin-tech-node__icon ${escapeHtml(node.iconClass ?? 'fas fa-circle')}" aria-hidden="true"></i>
                <span class="origin-tech-node__type">${escapeHtml(node.type)}</span>
                <strong>${escapeHtml(node.label)}</strong>
              </button>
              <div class="origin-tech-branches" aria-label="${escapeHtml(node.label)} unlock branches">
                ${(node.branches ?? []).map((branch) => `
                  <span class="origin-branch-node" data-branch-node>
                    <span class="origin-branch-node__code">PERK</span>
                    <strong>${escapeHtml(branch)}</strong>
                  </span>
                `.trim()).join('')}
              </div>
            </div>
          `.trim()).join('')}
        </div>
      </section>
    `.trim()).join('')}
  </div>
`.trim();

export const renderOriginDetail = (node) => {
  if (!node) {
    return '';
  }

  const layers = [
    { label: 'SOURCE', text: node.source },
    { label: 'TRAINING EFFECT', text: node.trainingEffect },
    { label: 'UNLOCKED PRIMITIVE', tags: node.unlockedPrimitives },
    { label: 'LATER COMBINES INTO', tags: node.laterCombinesInto }
  ];

  return `
    <article class="origin-detail__panel terminal-pane" tabindex="0" aria-labelledby="origin-detail-title">
      <button class="origin-detail__close" type="button" data-origin-close aria-label="Close node details">
        <span aria-hidden="true">×</span>
      </button>
      <p class="origin-detail__type">INSPECTING ${escapeHtml(node.type)}</p>
      <h3 id="origin-detail-title">${escapeHtml(node.label)}</h3>
      <div class="origin-detail__layers">
        ${layers.map((layer) => `
          <section class="origin-detail__layer">
            <span>${escapeHtml(layer.label)}</span>
            ${layer.tags ? `
              <div class="origin-detail__tag-list">
                ${layer.tags.map((tag) => `<span class="origin-detail__tag">${escapeHtml(tag)}</span>`).join('')}
              </div>
            `.trim() : `<p>${escapeHtml(layer.text)}</p>`}
          </section>
        `.trim()).join('')}
      </div>
    </article>
  `.trim();
};

export function createStartingStatsController({
  narrative = originNarrative,
  variablesEl,
  detailEl,
  onChange
} = {}) {
  const nodes = getOriginNodes(narrative);
  if (!variablesEl || !detailEl || !nodes.length) return null;
  const scope = createScope(variablesEl);
  variablesEl.innerHTML = renderOriginTechTree(narrative.layers);
  const dismissHint = setupHint(variablesEl, 'origin');
  const buttons = Array.from(variablesEl.querySelectorAll('[data-origin-node]'));
  const documentRef = detailEl.ownerDocument;
  let trigger;

  const close = ({ restoreFocus = true } = {}) => {
    detailEl.classList.remove('is-visible');
    detailEl.dataset.activeOriginNode = '';
    detailEl.innerHTML = '';
    variablesEl.inert = false;
    if (trigger) {
      setPressed(trigger, false);
      if (restoreFocus) trigger.focus?.();
      trigger = null;
    }
  };

  const select = (id) => {
    const node = nodes.find((item) => item.id === id);
    if (!node) return;
    dismissHint();
    if (trigger) setPressed(trigger, false);
    trigger = buttons.find((button) => button.dataset.originNode === id);
    if (trigger) setPressed(trigger, true);
    variablesEl.inert = true;
    detailEl.innerHTML = renderOriginDetail(node);
    detailEl.dataset.activeOriginNode = id;
    detailEl.classList.add('is-visible');
    detailEl.querySelector?.('[data-origin-close]')?.focus({ preventScroll: true });
  };

  const dismiss = () => {
    close();
    onChange?.('');
  };
  scope.listen(variablesEl, 'click', (event) => {
    const button = event.target.closest?.('[data-origin-node]') ?? event.target;
    const id = button.dataset.originNode;
    if (!id) return;
    select(id);
    onChange?.(id);
  });
  scope.listen(detailEl, 'click', (event) => {
    if (event.target === detailEl || event.target.closest('[data-origin-close]')) dismiss();
  });
  scope.listen(documentRef ?? detailEl, 'keydown', (event) => {
    if (!detailEl.dataset.activeOriginNode) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dismiss();
    } else if (event.key === 'Tab') {
      // The scrollable article and the close button are the two tab stops.
      const panel = detailEl.querySelector('.origin-detail__panel');
      const closeButton = detailEl.querySelector('[data-origin-close]');
      event.preventDefault();
      (documentRef.activeElement === closeButton ? panel : closeButton).focus();
    }
  });
  scope.add(() => close({ restoreFocus: false }));
  close();
  return { select, close, dispose: scope.dispose };
}

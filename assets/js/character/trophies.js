import { createScope, escapeHtml, setPressed } from './utils.js?v=9d2c30b9d997';

const trophyTiers = ['platinum', 'gold', 'silver', 'bronze'];

const trophyTierLabels = {
  platinum: 'Platinum',
  gold: 'Gold',
  silver: 'Silver',
  bronze: 'Bronze'
};

const getTrophyTierRank = (tier) => trophyTiers.indexOf(tier);

const getSortedTrophyRecords = (records = []) => [...records].sort((a, b) => (
  getTrophyTierRank(a.tier) - getTrophyTierRank(b.tier)
));

export function getTrophySummary(records = []) {
  const counts = trophyTiers.reduce((result, tier) => ({
    ...result,
    [tier]: records.filter((record) => record.tier === tier).length
  }), {});
  const level = 42;

  return {
    counts,
    level,
    total: records.length
  };
}

const renderTrophyFilter = (id, label, count = null, active = false) => `
  <button
    class="trophy-filter${active ? ' is-active' : ''}"
    type="button"
    data-trophy-filter="${escapeHtml(id)}"
    aria-pressed="${active ? 'true' : 'false'}"
  >
    <span>${escapeHtml(label)}</span>
    ${count === null ? '' : `<strong>${escapeHtml(count)}</strong>`}
  </button>
`.trim();

const renderTrophyTitle = (record) => {
  if (record?.id === 'tedx-talks') {
    return 'TED<span class="trophy-title__case-lock">x</span> Talks';
  }

  return escapeHtml(record.title);
};

const renderTrophyRow = (record) => {
  const tierLabel = trophyTierLabels[record.tier] ?? record.tier;

  return `
    <article class="trophy-row trophy-row--${escapeHtml(record.tier)}" data-trophy-tier="${escapeHtml(record.tier)}" data-trophy-id="${escapeHtml(record.id)}" tabindex="-1">
      <div class="trophy-row__emblem" aria-hidden="true">
        <i class="${escapeHtml(record.iconClass)}"></i>
      </div>
      <div class="trophy-row__copy">
        <div class="trophy-row__head">
          <span class="trophy-row__tier">${escapeHtml(tierLabel)} Trophy</span>
        </div>
        <h3>${renderTrophyTitle(record)}</h3>
        <p>${escapeHtml(record.description)}</p>
      </div>
      <strong class="trophy-row__rarity">${escapeHtml(record.rarity)}</strong>
    </article>
  `.trim();
};

export const renderTrophyCollection = (records = []) => {
  const summary = getTrophySummary(records);
  const sortedRecords = getSortedTrophyRecords(records);

  return `
    <section class="trophy-collection" aria-label="Trophy Collection">
      <header class="trophy-summary">
        <div class="trophy-summary__title">
          <span>Achievements</span>
          <h2>Trophy Collection</h2>
        </div>
        <div class="trophy-summary__level">
          <span>Trophy Level</span>
          <strong>LV. ${escapeHtml(summary.level)}</strong>
        </div>
        <div class="trophy-summary__counts" aria-label="Trophy counts">
          ${trophyTiers.map((tier) => `
            <span class="trophy-count trophy-count--${escapeHtml(tier)}">
              <span class="trophy-count__icon" aria-hidden="true"><i class="fas fa-trophy"></i></span>
              <i class="trophy-count__label">${escapeHtml(trophyTierLabels[tier])}</i>
              <strong>${escapeHtml(summary.counts[tier] ?? 0)}</strong>
            </span>
          `.trim()).join('')}
        </div>
      </header>
      <nav class="trophy-filters" aria-label="Trophy filters">
        ${renderTrophyFilter('all', 'All', summary.total, true)}
        ${trophyTiers.map((tier) => renderTrophyFilter(tier, trophyTierLabels[tier], summary.counts[tier] ?? 0)).join('')}
      </nav>
      <div class="trophy-list" role="region" tabindex="0" aria-label="Trophy list">
        ${sortedRecords.map(renderTrophyRow).join('')}
      </div>
    </section>
  `.trim();
};

export function createTrophyCollectionController({ rootEl, records, onChange } = {}) {
  if (!rootEl) return null;
  if (records) rootEl.innerHTML = renderTrophyCollection(records);
  const buttons = Array.from(rootEl.querySelectorAll('[data-trophy-filter]'));
  const rows = Array.from(rootEl.querySelectorAll('[data-trophy-tier]'));
  if (!buttons.length || !rows.length) return null;
  const scope = createScope(rootEl);
  const list = rootEl.querySelector?.('.trophy-list');

  const select = (id = 'all', { focus = true } = {}) => {
    const filter = trophyTiers.includes(id) ? id : 'all';
    const target = rows.find((row) => row.dataset.trophyId === id);
    for (const button of buttons) {
      setPressed(button, button.dataset.trophyFilter === filter);
    }
    for (const row of rows) {
      row.hidden = filter !== 'all' && row.dataset.trophyTier !== filter;
      row.classList?.toggle('is-target', row === target);
    }
    if (target) {
      if (focus) target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'center', inline: 'nearest' });
    } else if (list) {
      list.scrollTop = 0;
    }
  };
  scope.listen(rootEl, 'click', (event) => {
    const filter = event.target.closest('[data-trophy-filter]')?.dataset.trophyFilter;
    if (!filter) return;
    select(filter);
    onChange?.(filter === 'all' ? '' : filter);
  });
  return { select, dispose: scope.dispose };
}

import { questEntries, questLanes } from '../character-site-data.js?v=29ac521bad88';
import { createScope, escapeHtml, setPressed, toClassSlug } from './utils.js?v=9d2c30b9d997';

const getLaneLabel = (laneId, lanes = []) => lanes.find((lane) => lane.id === laneId)?.label ?? laneId;

const renderQuestColumnHeader = (title) => `
  <div class="quest-column-header">
    <span>${escapeHtml(title)}</span>
  </div>
`.trim();

export const renderQuestLanes = (lanes = questLanes) => `
  <section class="quest-column quest-column--lanes" aria-label="Quests">
    ${renderQuestColumnHeader('Quests')}
    <div class="quest-lanes__grid">
      ${lanes.map((lane, index) => `
      <button
        class="quest-lane${index === 0 ? ' is-active' : ''}"
        type="button"
        aria-controls="quest-network"
        data-quest-lane="${escapeHtml(lane.id)}"
        aria-pressed="${index === 0 ? 'true' : 'false'}"
      >
        <span class="quest-lane__icon ${escapeHtml(lane.iconClass)}" aria-hidden="true"></span>
        <strong>${escapeHtml(lane.label)}</strong>
      </button>
      `.trim()).join('')}
    </div>
  </section>
`.trim();

export const renderQuestNetwork = (entries = questEntries) => `
  <section class="quest-board" aria-label="Quest Board">
    ${renderQuestColumnHeader('Quest Board')}
    <div class="build-network__grid">
    ${entries.map((item, index) => `
      <button
        class="build-network__node${index === 0 ? ' is-active' : ''}"
        type="button"
        aria-controls="quest-detail"
        data-quest-id="${escapeHtml(item.id)}"
        aria-pressed="${index === 0 ? 'true' : 'false'}"
      >
        <span class="build-network__status build-network__status--${escapeHtml(item.statusTone)}">${escapeHtml(item.status)}</span>
        <strong>${escapeHtml(item.title)}</strong>
        <span class="build-network__outcome">${escapeHtml(item.outcome)}</span>
      </button>
    `.trim()).join('')}
    </div>
  </section>
`.trim();

const renderQuestTraits = (traits = []) => {
  if (!traits.length) {
    return '';
  }

  return `
    <section class="build-detail__traits" aria-label="Unlocked Traits">
      <h3>Unlocked Traits</h3>
      <ul>
        ${traits.map((trait) => `<li>${escapeHtml(trait)}</li>`).join('')}
      </ul>
    </section>
  `.trim();
};

const renderQuestIcon = (item) => {
  if (!item?.mediaSrc) {
    return '';
  }

  const mediaLayout = toClassSlug(item.mediaLayout ?? 'standard');

  return `
    <figure class="build-detail__icon build-detail__icon--${escapeHtml(mediaLayout)}">
      <img class="build-detail__icon-image" src="${escapeHtml(item.mediaSrc)}" alt="${escapeHtml(item.mediaAlt ?? `${item.title} quest icon`)}" loading="lazy" />
    </figure>
  `.trim();
};

const renderQuestBriefingSections = (briefing = {}) => {
  const sections = [
    ['Origin', briefing.origin],
    ['Actions Taken', briefing.actions],
    ['Takeaway', briefing.takeaway]
  ].filter(([, body]) => body);

  if (!sections.length) {
    return '';
  }

  return `
    <div class="build-detail__briefing-sections">
      ${sections.map(([label, body]) => `
        <section class="build-detail__briefing-section" aria-label="${escapeHtml(label)}">
          <h3>${escapeHtml(label)}</h3>
          <p>${escapeHtml(body)}</p>
        </section>
      `.trim()).join('')}
    </div>
  `.trim();
};

const renderQuestWebsite = (item) => item.website ? `
  <footer class="build-detail__footer">
    <a class="build-detail__website" href="${escapeHtml(item.website)}" target="_blank" rel="noopener noreferrer" aria-label="Explore ${escapeHtml(item.title)} official website (opens in a new tab)">
      <span class="build-detail__website-copy">
        <span class="build-detail__website-label">Explore ${escapeHtml(item.title)}</span>
        <span class="build-detail__website-domain">${escapeHtml(new URL(item.website).hostname)}</span>
      </span>
      <span class="build-detail__website-icon" aria-hidden="true"><span class="build-detail__website-arrow">↗</span></span>
    </a>
  </footer>
`.trim() : '';

export const renderQuestDetail = (item, lanes = questLanes) => `
  <section class="quest-detail" aria-label="Quest Briefing">
    ${renderQuestColumnHeader('Quest Briefing')}
    <article class="build-detail__panel build-detail__panel--media-${escapeHtml(toClassSlug(item.mediaLayout ?? 'standard'))}" data-active-quest-id="${escapeHtml(item.id)}">
      <header class="build-detail__header">
        <div class="build-detail__header-copy">
          <p class="build-detail__lane">${escapeHtml(getLaneLabel(item.lane, lanes))}</p>
          <p class="build-detail__status build-detail__status--${escapeHtml(item.statusTone)}">${escapeHtml(item.status)}</p>
          <h2>${escapeHtml(item.title)}</h2>
          <p class="build-detail__outcome">${escapeHtml(item.outcome)}</p>
        </div>
        ${renderQuestIcon(item)}
      </header>
      ${renderQuestBriefingSections(item.briefing)}
      ${renderQuestTraits(item.traits)}
      ${renderQuestWebsite(item)}
    </article>
  </section>
`.trim();

const getConnectionPoint = (rect, containerRect, side) => {
  const y = rect.top - containerRect.top + rect.height / 2;
  const x = side === 'right'
    ? rect.right - containerRect.left
    : rect.left - containerRect.left;

  return { x, y };
};

const createConnectorPath = (from, to) => {
  const distance = Math.max(28, Math.abs(to.x - from.x));
  const handle = Math.min(72, Math.max(24, distance * 0.45));

  return `M ${from.x.toFixed(1)} ${from.y.toFixed(1)} C ${(from.x + handle).toFixed(1)} ${from.y.toFixed(1)}, ${(to.x - handle).toFixed(1)} ${to.y.toFixed(1)}, ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
};

function watchConnectors(scope, shell, lanesEl, networkEl, detailEl) {
  if (!shell) return () => {};
  const doc = shell.ownerDocument;
  const view = doc.defaultView;
  const overlay = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
  overlay.setAttribute('class', 'quest-path-overlay');
  overlay.setAttribute('aria-hidden', 'true');
  overlay.setAttribute('focusable', 'false');
  overlay.innerHTML = `
    <path class="quest-path-overlay__line quest-path-overlay__line--lane"></path>
    <path class="quest-path-overlay__line quest-path-overlay__line--entry"></path>
  `;
  shell.appendChild(overlay);
  const [lanePath, entryPath] = overlay.querySelectorAll('path');
  let frame;
  const draw = () => {
    frame = 0;
    // Measure relative to the SVG. It scrolls with the cards inside the shell.
    const bounds = overlay.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const lane = lanesEl.querySelector('[data-quest-lane].is-active')?.getBoundingClientRect();
    const item = networkEl.querySelector('[data-quest-id].is-active')?.getBoundingClientRect();
    const briefing = detailEl.querySelector('.build-detail__panel')?.getBoundingClientRect();
    if (!lane || !item || !briefing) return;
    const connect = (start, end) => createConnectorPath(
      getConnectionPoint(start, bounds, 'right'),
      getConnectionPoint(end, bounds, 'left')
    );
    overlay.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
    lanePath.setAttribute('d', connect(lane, item));
    entryPath.setAttribute('d', connect(item, briefing));
  };
  const schedule = () => {
    if (!frame) frame = view.requestAnimationFrame(draw);
  };
  const observer = view.ResizeObserver ? new view.ResizeObserver(schedule) : null;
  scope.listen(view, 'resize', schedule, { passive: true });
  scope.listen(detailEl, 'load', schedule, true);
  if (doc.fonts) scope.listen(doc.fonts, 'loadingdone', schedule);
  scope.add(() => {
    observer?.disconnect();
    view.cancelAnimationFrame(frame);
    overlay.remove();
  });
  return () => {
    observer?.disconnect();
    for (const element of [shell, ...lanesEl.querySelectorAll('button'), ...networkEl.querySelectorAll('button'), detailEl]) {
      observer?.observe(element);
    }
    schedule();
  };
}

export function createQuestController({
  lanes = questLanes,
  entries = questEntries,
  lanesEl,
  networkEl,
  detailEl,
  initialId,
  onChange
} = {}) {
  if (!lanesEl || !networkEl || !detailEl || !lanes.length || !entries.length) return null;
  const scope = createScope(networkEl);
  const shell = lanesEl.closest?.('.slide-shell--build');
  const sync = watchConnectors(scope, shell, lanesEl, networkEl, detailEl);
  const remembered = new Map();
  let active;
  lanesEl.innerHTML = renderQuestLanes(lanes);

  const revealDetail = () => {
    if (!shell?.ownerDocument.defaultView.matchMedia?.('(max-width: 1140px)').matches) return;
    detailEl.focus({ preventScroll: true });
    shell.scrollTop += detailEl.getBoundingClientRect().top - shell.getBoundingClientRect().top;
  };

  const select = (id, { reveal = false } = {}) => {
    const quest = entries.find((item) => item.id === id);
    if (!quest) return active?.id;
    if (quest.lane !== active?.lane) {
      lanesEl.querySelectorAll('[data-quest-lane]').forEach((button) => {
        setPressed(button, button.dataset.questLane === quest.lane);
      });
      networkEl.innerHTML = renderQuestNetwork(entries.filter((item) => item.lane === quest.lane));
    }
    if (active !== quest) {
      active = quest;
      remembered.set(quest.lane, quest.id);
      networkEl.querySelectorAll('[data-quest-id]').forEach((button) => {
        setPressed(button, button.dataset.questId === quest.id);
      });
      detailEl.innerHTML = renderQuestDetail(quest, lanes);
      detailEl.dataset.activeQuestId = quest.id;
      sync();
    }
    if (reveal) revealDetail();
    return active.id;
  };

  const selectLane = (lane) => {
    select(remembered.get(lane) ?? entries.find((item) => item.lane === lane)?.id);
    return active?.lane;
  };

  scope.listen(lanesEl, 'click', (event) => {
    const lane = event.target.closest('[data-quest-lane]')?.dataset.questLane;
    if (!lane || lane === active.lane) return;
    selectLane(lane);
    onChange?.(active.id);
  });
  scope.listen(networkEl, 'click', (event) => {
    const id = event.target.closest('[data-quest-id]')?.dataset.questId;
    if (!id) return;
    select(id, { reveal: true });
    onChange?.(id);
  });
  if (initialId) select(initialId);
  if (!active) selectLane(lanes[0].id);

  return {
    getActiveQuest: () => active.id,
    getActiveLane: () => active.lane,
    select, selectLane, sync,
    dispose: scope.dispose
  };
}

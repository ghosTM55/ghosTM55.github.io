import { characterAttributes, questEntries, slideDefinitions, trophyRecords } from '../character-site-data.js?v=29ac521bad88';
import { createAttributeController } from './overview.js?v=09fa52246ede';
import { createStartingStatsController, getOriginNodes } from './origin.js?v=b261e3529864';
import { createQuestController } from './quests.js?v=b2219da68603';
import { createSlideController } from './slides.js?v=6ee6c71ceb93';
import { createTrophyCollectionController } from './trophies.js?v=082d75498e7f';
import { createScope } from './utils.js?v=9d2c30b9d997';

export function parseCharacterHash(hash = '') {
  const [page, item, extra] = hash.replace(/^#/, '').split('/');
  const slide = slideDefinitions.some(({ id }) => id === page) ? page : slideDefinitions[0].id;
  if (!item || extra !== undefined || slide !== page) return { slide, item: '' };
  const records = {
    'character-overview': characterAttributes,
    'starting-stats': getOriginNodes(),
    quests: questEntries,
    achievements: trophyRecords
  }[slide];
  const valid = records.some(({ id, tier }) => item === id || item === tier);
  return { slide, item: valid ? item : '' };
}

export function mountEnSite({ documentRef = document, windowRef = documentRef?.defaultView } = {}) {
  if (!documentRef) return null;
  const byId = (id) => documentRef.getElementById(id);
  const stageEl = byId('slide-stage');
  const fallback = byId('character-fallback');
  if (!stageEl) return null;
  const scope = createScope(documentRef);
  const panels = new Map();
  const selections = new Map();
  let lastHash = windowRef?.location.hash ?? '';
  const initial = parseCharacterHash(lastHash);

  const record = (slide, item = '', mode = 'pushState') => {
    selections.set(slide, item);
    const hash = '#' + slide + (item ? '/' + item : '');
    if (!windowRef || hash === windowRef.location.hash) return;
    const fromTree = slide === 'starting-stats' && item && windowRef.location.hash === '#starting-stats';
    windowRef.history[mode](fromTree ? { fromTree: true } : null, '', hash);
    lastHash = hash;
  };

  const factories = {
    'character-overview': (initialId) => createAttributeController({
      initialId,
      radarEl: byId('character-radar'),
      detailEl: byId('character-detail'),
      readoutEl: byId('character-system-readout'),
      onChange: (id) => record('character-overview', id)
    }),
    'starting-stats': () => createStartingStatsController({
      variablesEl: byId('starting-stats-variables'),
      detailEl: byId('starting-stats-detail'),
      onChange: (id) => {
        if (!id && windowRef?.history.state?.fromTree) windowRef.history.back();
        else record('starting-stats', id, id ? 'pushState' : 'replaceState');
      }
    }),
    quests: (initialId) => createQuestController({
      initialId,
      lanesEl: byId('quest-lanes'),
      networkEl: byId('quest-network'),
      detailEl: byId('quest-detail'),
      onChange: (id) => record('quests', id)
    }),
    achievements: () => createTrophyCollectionController({
      rootEl: byId('achievement-list'),
      records: trophyRecords,
      onChange: (id) => record('achievements', id)
    })
  };

  // All controllers share one lifetime, but only the requested panel is mounted.
  const show = (slide, item, fromTab = false) => {
    if (slide !== 'starting-stats') {
      panels.get('starting-stats')?.close({ restoreFocus: false });
      selections.delete('starting-stats');
    }
    selections.set(slide, item);
    if (!panels.has(slide)) {
      const controller = factories[slide](item);
      if (!controller) throw new Error('Cannot mount character panel ' + slide);
      scope.add(controller.dispose);
      panels.set(slide, controller);
    }
    const panel = panels.get(slide);
    if (slide === 'starting-stats') {
      if (item) panel.select(item);
      else panel.close();
    } else if (slide === 'quests') {
      panel.select(item || questEntries[0].id, { reveal: Boolean(item) && !fromTab });
      panel.sync();
    } else if (slide === 'character-overview') {
      panel.select(item || characterAttributes[0].id);
      if (item && !fromTab) panel.reveal();
    } else {
      panel.select(item, { focus: !fromTab });
    }
  };

  scope.add(() => {
    stageEl.hidden = true;
    if (fallback) fallback.hidden = false;
  });
  const slideController = createSlideController({
    stageEl,
    indicatorEl: byId('slide-indicator'),
    tabsEl: byId('slide-tabs'),
    initialSlide: initial.slide,
    onChange: (slide) => {
      const item = selections.get(slide) ?? '';
      show(slide, item, true);
      record(slide, item);
    }
  });
  if (!slideController) {
    scope.dispose();
    return null;
  }
  scope.add(slideController.dispose);

  const restore = () => {
    const hash = windowRef.location.hash;
    if (lastHash === hash) return;
    lastHash = hash;
    const { slide, item } = parseCharacterHash(hash);
    slideController.goTo(slide, { focus: true, notify: false });
    show(slide, item);
  };
  if (windowRef) {
    scope.listen(windowRef, 'popstate', restore);
    scope.listen(windowRef, 'hashchange', restore);
  }
  try {
    stageEl.hidden = false;
    if (fallback) fallback.hidden = true;
    show(initial.slide, initial.item);
  } catch (error) {
    scope.dispose();
    throw error;
  }

  return {
    slideController,
    get attributeController() { return panels.get('character-overview') ?? null; },
    get startingStatsController() { return panels.get('starting-stats') ?? null; },
    get questController() { return panels.get('quests') ?? null; },
    get trophyController() { return panels.get('achievements') ?? null; },
    dispose: scope.dispose
  };
}

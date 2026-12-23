import assert from 'node:assert/strict';
import { getTrophySummary, renderTrophyCollection } from '../assets/js/character/trophies.js';
import { renderQuestDetail, createQuestController } from '../assets/js/character/quests.js';
import { parseCharacterHash } from '../assets/js/character/bootstrap.js';
import { renderCharacterDetail } from '../assets/js/character/overview.js';
import { questEntries, questLanes, characterAttributes } from '../assets/js/character-site-data.js';

const records = [
  { id: 'silver-first', tier: 'silver' },
  { id: 'gold-first', tier: 'gold' },
  { id: 'silver-second', tier: 'silver' },
  { id: 'platinum', tier: 'platinum' },
  { id: 'gold-second', tier: 'gold' },
  { id: 'bronze', tier: 'bronze' }
].map((record) => Object.freeze({
  ...record, title: 'A & <B>', description: 'Example', rarity: 'Rare', iconClass: 'fas fa-trophy'
}));
Object.freeze(records);

const html = renderTrophyCollection(records);
assert.deepEqual([...html.matchAll(/data-trophy-id="([^"]+)"/g)].map((match) => match[1]), [
  'platinum', 'gold-first', 'gold-second', 'silver-first', 'silver-second', 'bronze'
]);
assert.match(html, /A &amp; &lt;B&gt;/);
assert.deepEqual(getTrophySummary(records).counts, { platinum: 1, gold: 2, silver: 2, bronze: 1 });
assert.equal(getTrophySummary([]).total, 0);
assert.doesNotMatch(renderTrophyCollection([]), /data-trophy-id=/);

for (const quest of questEntries) {
  for (const field of ['origin', 'actions', 'takeaway']) {
    assert.equal(typeof quest.briefing?.[field], 'string', `${quest.id}: missing briefing ${field}`);
    assert.ok(quest.briefing[field].trim(), `${quest.id}: empty briefing ${field}`);
  }
  const detail = renderQuestDetail(quest, questLanes);
  assert.ok(detail.includes(`data-active-quest-id="${quest.id}"`));
  assert.deepEqual([...detail.matchAll(/class="build-detail__briefing-section" aria-label="([^"]+)"/g)]
    .map((match) => match[1]), ['Origin', 'Actions Taken', 'Takeaway']);
}

for (const attribute of characterAttributes) {
  const detail = renderCharacterDetail(attribute);
  for (const { href } of attribute.signalLog) {
    const { slide, item } = parseCharacterHash(href);
    assert.ok(item && href === '#' + slide + '/' + item, 'Invalid event destination ' + href);
    assert.ok(detail.includes('href="' + href + '"'), 'Missing event link ' + href);
  }
}

const element = () => ({
  dataset: {}, querySelectorAll: () => [], addEventListener() {}, removeEventListener() {}
});
const detailEl = element();
const controller = createQuestController({ detailEl, lanesEl: element(), networkEl: element() });
for (const quest of questEntries) {
  assert.ok(['active', 'legacy', 'complete', 'exploring'].includes(quest.statusTone));
  assert.deepEqual(parseCharacterHash('#quests/' + quest.id), { slide: 'quests', item: quest.id });
  controller.select(quest.id);
  assert.equal(detailEl.dataset.activeQuestId, quest.id);
  assert.equal(controller.getActiveLane(), quest.lane);
  assert.ok(detailEl.innerHTML.includes(quest.mediaSrc));
  if (quest.website) {
    assert.equal(new URL(quest.website).protocol, 'https:');
    assert.ok(detailEl.innerHTML.includes('href="' + quest.website + '"'));
  }
}
for (const { id } of questLanes) {
  controller.selectLane(id);
  assert.equal(controller.getActiveQuest(), questEntries.findLast((entry) => entry.lane === id).id);
}
controller.dispose();

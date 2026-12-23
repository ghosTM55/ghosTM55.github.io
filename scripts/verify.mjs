import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as data from '../assets/js/character-site-data.js';
import vm from 'node:vm';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(entryPath) : [entryPath];
  });
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function assertUnique(items, label) {
  assert(new Set(items).size === items.length, `${label} must be unique`);
}

function withoutQuery(value) {
  return value.split(/[?#]/, 1)[0];
}

const assetFiles = walk(path.join(root, 'assets'));
const runtimeSourceFiles = [
  path.join(root, 'index.html'),
  ...walk(path.join(root, 'character')),
  ...assetFiles
].filter((file) => /\.(?:html|css|js|mjs|json)$/.test(file));
const sourceFiles = [...runtimeSourceFiles, ...walk(path.join(root, 'scripts'))];
const jsFiles = sourceFiles.filter((file) => /\.(?:js|mjs)$/.test(file));

for (const file of jsFiles) {
  const check = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  assert(check.status === 0, check.stderr || `Syntax check failed: ${path.relative(root, file)}`);
}

for (const file of runtimeSourceFiles.filter((file) => file.endsWith('.html'))) {
  const html = fs.readFileSync(file, 'utf8');
  for (const [, attributes, source] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\b(?:src|type)\s*=/i.test(attributes)) continue;
    new vm.Script(source, { filename: path.relative(root, file) });
  }
}

const cacheCheck = spawnSync(process.execPath, [path.join(root, 'scripts/bump-cache-version.mjs'), '--check'], { encoding: 'utf8' });
assert(cacheCheck.status === 0, cacheCheck.stderr || cacheCheck.stdout || 'Cache version check failed');

assertUnique(data.slideDefinitions.map(({ id }) => id), 'Slide IDs');
assertUnique(data.characterAttributes.map(({ id }) => id), 'Attribute IDs');
assertUnique(data.originNarrative.layers.flatMap(({ nodes }) => nodes.map(({ id }) => id)), 'Tech Tree node IDs');
assertUnique(data.questLanes.map(({ id }) => id), 'Quest lane IDs');
assertUnique(data.questEntries.map(({ id }) => id), 'Quest IDs');
assertUnique(data.trophyRecords.map(({ id }) => id), 'Trophy IDs');

const laneIds = new Set(data.questLanes.map(({ id }) => id));
for (const quest of data.questEntries) {
  assert(laneIds.has(quest.lane), `Unknown lane "${quest.lane}" for quest "${quest.id}"`);
  assert(quest.mediaSrc.startsWith('/assets/images/quests/'), 'Expected local quest media for ' + quest.id);
  const mediaPath = path.join(root, withoutQuery(quest.mediaSrc));
  assert(fs.existsSync(mediaPath), `Missing quest media: ${path.relative(root, mediaPath)}`);
}

const characterHtml = fs.readFileSync(path.join(root, 'character/index.html'), 'utf8');
const htmlSlideIds = [...characterHtml.matchAll(/data-slide="([^"]+)"/g)].map((match) => match[1]);
assert(
  JSON.stringify(htmlSlideIds) === JSON.stringify(data.slideDefinitions.map(({ id }) => id)),
  'Character HTML slides must match slideDefinitions order'
);

const iconCss = fs.readFileSync(path.join(root, 'assets/css/fontawesome-all.min.css'), 'utf8');
const iconNames = new Set([...jsFiles
  .map((file) => fs.readFileSync(file, 'utf8'))
  .join('\n')
  .matchAll(/\bfa-([a-z0-9-]+)/g)]
  .map((match) => match[1]));
for (const iconName of iconNames) {
  assert(iconCss.includes(`.fa-${iconName}:before`), `Missing Font Awesome glyph: fa-${iconName}`);
}

await import('./check-behavior.mjs');

console.log(`Verified ${jsFiles.length} scripts, ${assetFiles.length} assets, ${data.questEntries.length} quests, and ${data.trophyRecords.length} trophies.`);

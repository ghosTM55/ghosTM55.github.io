import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const pages = ['index.html', 'character/index.html'];
const origin = 'https://thomasyao.wtf';
const checkOnly = process.argv.includes('--check');
const assets = new Set();
const versions = new Map();
const pending = new Set();
const updates = new Map();

// Use actual path names, including case, even on a case-insensitive local disk.
function collect(directory) {
  for (const entry of fs.readdirSync(path.join(root, directory), { withFileTypes: true })) {
    const file = directory + '/' + entry.name;
    if (entry.isDirectory()) collect(file);
    else if (entry.isFile()) assets.add(file);
  }
}

function rewrite(file, source) {
  const resolve = (base) => (match, ref) => {
    if (ref.startsWith('#')) return match;
    const url = new URL(ref, origin + '/' + base);
    if (url.origin !== origin) return match;
    const target = decodeURIComponent(url.pathname.slice(1)) + (url.pathname.endsWith('/') ? 'index.html' : '');
    if (pages.includes(target)) return match;
    if (!assets.has(target)) throw new Error('Missing local reference in ' + file + ' → ' + target);

    url.searchParams.set('v', version(target));
    return match.replace(ref, ref.split(/[?#]/, 1)[0] + url.search + url.hash);
  };

  switch (path.extname(file)) {
    case '.html':
      return source.replace(/\b(?:href|src|data-src)\s*=\s*["']([^"']+)["']/gi, resolve(file));
    case '.css':
      return source.replace(/url\(\s*["']?([^"')\s]+)["']?\s*\)/gi, resolve(file));
    case '.js': {
      // Module imports resolve from the JS file. Preloads and image URLs
      // resolve from the document; questImage supplies its own directory.
      const moduleURL = resolve(file);
      const questURL = resolve('assets/images/quests/');
      const mediaURL = resolve(file === 'assets/js/site.js' ? 'index.html' : 'character/index.html');
      const references = /(?:\bfrom\s+|\bimport\s*(?:\(\s*)?)["']([^"'\s]+)["']|\bquestImage\(\s*["']([^"']+)["']|["']((?:\/|\.\.?\/)[^"'\s]+)["']/g;
      return source.replace(references, (match, specifier, quest, media) => {
        if (specifier) return moduleURL(match, specifier);
        if (quest) return questURL(match, quest);
        return mediaURL(match, media);
      });
    }
    default:
      return source;
  }
}

// Each parent hashes its final bytes, after all child URLs are current.
// Finish the entire traversal before touching any file on disk.
function version(file) {
  if (versions.has(file)) return versions.get(file);
  if (pending.has(file)) throw new Error('Circular asset reference in ' + file);
  pending.add(file);

  let bytes = fs.readFileSync(path.join(root, file));
  if (/\.(?:html|css|js)$/.test(file)) {
    const source = bytes.toString('utf8');
    bytes = rewrite(file, source);
    if (bytes !== source) updates.set(file, bytes);
  }
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
  versions.set(file, hash);
  pending.delete(file);
  return hash;
}

collect('assets');
for (const file of pages) version(file);

if (checkOnly) {
  const orphans = [...assets].filter(file => !versions.has(file));
  if (orphans.length) throw new Error('Unreferenced assets:\n' + orphans.join('\n'));
  if (updates.size) throw new Error('Run node scripts/bump-cache-version.mjs to refresh ' + [...updates.keys()].join(', '));
  console.log('All local asset paths and cache versions match.');
} else {
  for (const [file, source] of updates) fs.writeFileSync(path.join(root, file), source);
  console.log('Updated cache references in ' + updates.size + ' files.');
}

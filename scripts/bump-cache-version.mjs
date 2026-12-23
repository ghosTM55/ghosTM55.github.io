import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const origin = 'https://thomasyao.wtf';
const check = process.argv.includes('--check');
const versions = new Map();
const pending = new Set();
const updates = new Map();

// These are the site's static dependency forms. HTML/CSS references resolve
// against their file, module imports against the importer, JS media from /assets/.
const references = {
  '.html': /\b(?:src|href|data-src|content)\s*=\s*["']([^"']+)["']/gi,
  '.css': /url\(\s*["']?([^"')\s]+)["']?\s*\)/gi,
  '.js': /["']((?:\/assets\/|\.\.?\/)[\w./-]+\.[\w]+(?:\?[\w=&-]+)?)["']/g
};

function version(file) {
  if (versions.has(file)) return versions.get(file);
  if (pending.has(file)) throw new Error('Circular asset reference in ' + file);
  pending.add(file);
  const source = fs.readFileSync(path.join(root, file));
  const pattern = references[path.extname(file)];
  let content = source;

  if (pattern) {
    const text = source.toString();
    content = text.replace(pattern, (match, ref) => {
      if (ref.startsWith('#') || (match.startsWith('content=') && !ref.startsWith(origin + '/assets/'))) return match;
      const url = new URL(ref, origin + '/' + file);
      if (url.origin !== origin) return match;
      const target = url.pathname.slice(1) + (url.pathname.endsWith('/') ? 'index.html' : '');
      if (!fs.statSync(path.join(root, target), { throwIfNoEntry: false })?.isFile()) {
        throw new Error('Missing local reference in ' + file + ' → ' + ref);
      }
      // Keep canonical pages and navigation free of version parameters.
      if (!target.startsWith('assets/')) return match;

      url.searchParams.set('v', version(target));
      return match.replace(ref, ref.split(/[?#]/, 1)[0] + url.search + url.hash);
    });
    if (content !== text) updates.set(file, content);
  }

  // Hash the final bytes including child versions, once per dependency.
  const hash = createHash('sha256').update(content).digest('hex').slice(0, 12);
  pending.delete(file);
  versions.set(file, hash);
  return hash;
}

version('index.html');
version('character/index.html');

if (check) {
  const orphans = fs.readdirSync(path.join(root, 'assets'), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(root, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'))
    .filter((file) => !versions.has(file));
  if (orphans.length) throw new Error('Unreferenced assets:\n' + orphans.join('\n'));
  if (updates.size) throw new Error('Run node scripts/bump-cache-version.mjs to refresh ' + [...updates.keys()].join(', '));
} else {
  for (const [file, content] of updates) fs.writeFileSync(path.join(root, file), content);
  console.log('Updated cache references in ' + updates.size + ' files.');
}

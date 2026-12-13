/**
 * Fails when the hand-written <noscript> block in index.html and the real
 * content in src/data.ts have drifted apart.
 *
 * The no-JavaScript page is the one place the content is duplicated, so this
 * is the guard against the README note being the only thing holding it
 * together. Run by `npm run check`.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = mkdtempSync(join(tmpdir(), 'portfolio-v2-'));
const out = join(dir, 'data.mjs');

let data;
try {
  // esbuild ships with Vite, so this needs no extra dependency.
  execFileSync('node_modules/.bin/esbuild', ['src/data.ts', '--format=esm', `--outfile=${out}`], {
    stdio: 'pipe',
  });
  data = await import(pathToFileURL(out).href);
} finally {
  rmSync(dir, { recursive: true, force: true });
}

const { projects, writing } = data;
const entries = [...projects, ...writing];

const html = readFileSync('index.html', 'utf8');
const block = html.match(/<noscript>([\s\S]*?)<\/noscript>/);
if (!block) {
  console.error('✗ index.html has no <noscript> block');
  process.exit(1);
}

const anchors = [...block[1].matchAll(/<a\s[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a\s*>/g)].map(
  (match) => [match[1], match[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()]
);

const problems = [];

for (const entry of entries) {
  const matches = anchors.filter(([href]) => href === entry.href);
  if (matches.length === 0) {
    problems.push(`missing: ${entry.title} (${entry.href})`);
  } else if (!matches.some(([, text]) => text === entry.title)) {
    problems.push(`title differs: ${entry.title} → ${matches.map(([, text]) => text).join(' | ')}`);
  }
}

const known = new Set(entries.map((entry) => entry.href));
for (const [href] of anchors) {
  if (/(\/projects\/|\/journal\/)/.test(href) && !known.has(href)) {
    problems.push(`stale link in noscript: ${href}`);
  }
}

if (problems.length) {
  console.error(`✗ noscript is out of sync with src/data.ts (${problems.length}):`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

console.log(`✓ noscript matches src/data.ts (${entries.length} entries, ${anchors.length} links)`);

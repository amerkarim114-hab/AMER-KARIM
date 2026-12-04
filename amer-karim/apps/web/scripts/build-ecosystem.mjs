// Builds src/data/ecosystem.json from the reviewed audit table (scripts/audit-source.md).
// Every entry keeps its evidence strings. Nothing is invented: fields missing from the source stay empty.
import { readFileSync, writeFileSync } from 'node:fs';

const OWNER = 'amerkarim114-hab';
// Held back until the owner confirms they are not personal (names suggest romantic/personal content).
const HOLD = new Set(['Valentine-Yes-No', 'selfie-frame']);
const text = readFileSync(new URL('./audit-source.md', import.meta.url), 'utf8');
const rows = [];
for (const line of text.split('\n')) {
  if (!line.startsWith('| ')) continue;
  const cells = line.split('|').slice(1, -1).map((c) => c.trim());
  if (cells.length !== 5 || cells[0] === 'Repo' || /^-+$/.test(cells[0])) continue;
  const [repo, categoryRaw, confidence, evidence, link] = cells;
  // Personal pages are never published on the public dashboard (owner rule: no personal repo names or data).
  if (/^personal/i.test(categoryRaw) || HOLD.has(repo)) continue;
  const m = link.match(/\(([a-z0-9.-]+\.vercel\.app)\)/);
  const linkState = link.startsWith('confirmed') ? 'git-connected' : link.startsWith('name match') ? 'name-match-only' : 'no-vercel-project';
  const lifecycle = /\(([^)]+)\)\s*$/.exec(categoryRaw)?.[1];
  rows.push({
    repo,
    category: categoryRaw.replace(/\s*\([^)]*\)\s*$/, ''),
    lifecycle: lifecycle ?? 'unverified',
    confidence,
    evidence,
    repoUrl: `https://github.com/${OWNER}/${repo}`,
    deployUrl: m ? `https://${m[1]}` : null,
    vercelLink: linkState,
  });
}
if (rows.length < 40) throw new Error(`parsed only ${rows.length} rows, refusing to write`);
const out = {
  source: 'AI_COLLABORATION.md audit table (PR #3), reviewed by ChatGPT in PR #4',
  generatedFrom: 'scripts/audit-source.md',
  snapshotDate: '2026-12-01',
  note: 'Snapshot data. Lifecycle values are drafts, not verified production states.',
  count: rows.length,
  projects: rows,
};
writeFileSync(new URL('../src/data/ecosystem.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log('wrote', rows.length, 'projects');

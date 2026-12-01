import { describe, expect, it } from 'vitest';
import { categories, ecosystem, filterProjects, findEco, latestRelease, stats } from '../data';

describe('ecosystem data', () => {
  it('has real entries with source links', () => {
    expect(ecosystem.projects.length).toBe(ecosystem.count);
    expect(ecosystem.count).toBeGreaterThan(40);
    for (const p of ecosystem.projects) {
      expect(p.repoUrl).toBe(`https://github.com/amerkarim114-hab/${p.repo}`);
      if (p.deployUrl) expect(p.deployUrl).toMatch(/^https:\/\/[a-z0-9.-]+\.vercel\.app$/);
    }
  });
  it('never contains personal pages or held-back repos', () => {
    const names = ecosystem.projects.map((p) => p.repo.toLowerCase());
    for (const banned of ['valentine-yes-no', 'selfie-frame', 'days-together-counter', 'moon-phase-anniversary', 'morse-heartbeat']) expect(names).not.toContain(banned);
    expect(JSON.stringify(ecosystem)).not.toMatch(/mariam|habiba|museum|lumina|for-mariam/i);
  });
  it('contains no secrets or internal ids', () => {
    expect(JSON.stringify(ecosystem)).not.toMatch(/eyJ[a-zA-Z0-9_-]{20,}|service_role|njyg|zshf|amoura/);
  });
  it('filters and counts consistently', () => {
    const all = ecosystem.projects;
    expect(filterProjects(all, {}).length).toBe(all.length);
    expect(filterProjects(all, { query: 'orbit' }).every((p) => /orbit/i.test(p.repo + p.category + p.evidence))).toBe(true);
    const cat = categories(all)[0];
    expect(filterProjects(all, { category: cat }).every((p) => p.category === cat)).toBe(true);
    const st = stats(all);
    expect(st.gitConnected + st.nameOnly).toBeLessThanOrEqual(st.deployed);
  });
  it('finds a project case-insensitively and returns undefined otherwise', () => {
    expect(findEco('amer-karim')?.repo).toBe('AMER-KARIM');
    expect(findEco('nope')).toBeUndefined();
  });
  it('has no release until one is really published', () => {
    expect(latestRelease('android')).toBeUndefined();
  });
});

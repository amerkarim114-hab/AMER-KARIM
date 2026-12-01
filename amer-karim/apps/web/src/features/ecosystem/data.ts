import raw from '../../data/ecosystem.json';
import releasesRaw from '../../data/releases.json';
import updatesRaw from '../../data/updates.json';

export type VercelLink = 'git-connected' | 'name-match-only' | 'no-vercel-project';

export interface EcoProject {
  repo: string;
  category: string;
  lifecycle: string;
  confidence: string;
  evidence: string;
  repoUrl: string;
  deployUrl: string | null;
  vercelLink: VercelLink;
}

export interface Release {
  id: string;
  platform: 'android' | 'windows' | 'web';
  version: string;
  channel: 'debug' | 'release';
  url: string;
  sha256?: string;
  date: string;
  notes: string;
}

export interface UpdateEntry {
  date: string;
  title: string;
  detail: string;
  link?: string;
}

export const ecosystem = raw as { source: string; snapshotDate: string; note: string; count: number; projects: EcoProject[] };
export const releases = releasesRaw as { releases: Release[] };
export const updates = updatesRaw as { updates: UpdateEntry[] };

export function categories(list: EcoProject[]): string[] {
  return [...new Set(list.map((p) => p.category))].sort();
}

export function filterProjects(list: EcoProject[], opts: { query?: string; category?: string; link?: string }): EcoProject[] {
  const q = (opts.query ?? '').trim().toLowerCase();
  return list.filter((p) => {
    if (opts.category && opts.category !== 'all' && p.category !== opts.category) return false;
    if (opts.link && opts.link !== 'all' && p.vercelLink !== opts.link) return false;
    return !q || [p.repo, p.category, p.evidence].join(' ').toLowerCase().includes(q);
  });
}

export function stats(list: EcoProject[]) {
  return {
    total: list.length,
    deployed: list.filter((p) => p.deployUrl).length,
    gitConnected: list.filter((p) => p.vercelLink === 'git-connected').length,
    nameOnly: list.filter((p) => p.vercelLink === 'name-match-only').length,
    highConfidence: list.filter((p) => p.confidence === 'High').length,
  };
}

export function findEco(repo: string): EcoProject | undefined {
  return ecosystem.projects.find((p) => p.repo.toLowerCase() === repo.toLowerCase());
}

export function latestRelease(platform: Release['platform']): Release | undefined {
  return releases.releases.filter((r) => r.platform === platform).sort((a, b) => b.date.localeCompare(a.date))[0];
}

export const linkLabel: Record<VercelLink, { en: string; ar: string }> = {
  'git-connected': { en: 'Git-connected on Vercel', ar: 'مربوط بـ Git على Vercel' },
  'name-match-only': { en: 'Vercel project exists, not Git-linked', ar: 'مشروع Vercel موجود بدون ربط Git' },
  'no-vercel-project': { en: 'No Vercel project', ar: 'لا يوجد مشروع Vercel' },
};

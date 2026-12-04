import type { Release } from './data';

export function compareVersions(a: string, b: string): number {
  const pa = a.split('-')[0].split('.').map((n) => parseInt(n, 10) || 0);
  const pb = b.split('-')[0].split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) { const d = (pa[i] ?? 0) - (pb[i] ?? 0); if (d !== 0) return d < 0 ? -1 : 1; }
  return 0;
}

export function newestRelease(list: Release[], platform: Release['platform']): Release | undefined {
  return list.filter((r) => r.platform === platform).sort((x, y) => compareVersions(y.version, x.version))[0];
}

export type UpdateResult = { state: 'up-to-date' } | { state: 'available'; release: Release } | { state: 'error'; message: string };

/** Reads releases.json from the site the app was built for. Only https/relative URLs, no credentials. */
export async function checkForUpdate(currentVersion: string, platform: Release['platform'], url = './releases.json'): Promise<UpdateResult> {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return { state: 'error', message: `HTTP ${res.status}` };
    const data = (await res.json()) as { releases?: Release[] };
    const latest = newestRelease(data.releases ?? [], platform);
    if (latest && compareVersions(latest.version, currentVersion) > 0) return { state: 'available', release: latest };
    return { state: 'up-to-date' };
  } catch (e) {
    return { state: 'error', message: e instanceof Error ? e.message : 'offline' };
  }
}

/** Notifications are opt-in: this is called only from a user click. */
export async function enableNotifications(): Promise<NotificationPermission | 'unsupported'> {
  if (typeof Notification === 'undefined') return 'unsupported';
  return Notification.requestPermission();
}

export function notifyUpdate(release: Release): void {
  if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
    new Notification('Eng Amer Karim', { body: `Version ${release.version} is available.` });
  }
}

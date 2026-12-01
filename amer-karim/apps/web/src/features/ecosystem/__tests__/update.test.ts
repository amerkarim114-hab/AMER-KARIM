import { afterEach, describe, expect, it, vi } from 'vitest';
import { checkForUpdate, compareVersions, newestRelease } from '../update';
import type { Release } from '../data';

const rel = (version: string, platform: Release['platform'] = 'android'): Release => ({ id: version, platform, version, channel: 'release', url: 'https://x.invalid/a', date: '2026-12-01', notes: '' });

describe('versions', () => {
  it('compares semver-like strings', () => {
    expect(compareVersions('0.2.0', '0.10.0')).toBe(-1);
    expect(compareVersions('1.0.0', '1.0.0')).toBe(0);
    expect(compareVersions('0.3.0-dev', '0.2.9')).toBe(1);
  });
  it('picks the newest release per platform', () => {
    expect(newestRelease([rel('0.2.0'), rel('0.10.0'), rel('9.0.0', 'windows')], 'android')?.version).toBe('0.10.0');
  });
});

describe('checkForUpdate', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('reports an available update', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ releases: [rel('0.3.0')] }) }));
    expect((await checkForUpdate('0.2.0', 'android')).state).toBe('available');
  });
  it('reports up to date', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ releases: [rel('0.2.0')] }) }));
    expect((await checkForUpdate('0.2.0', 'android')).state).toBe('up-to-date');
  });
  it('reports errors instead of throwing when offline', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    expect((await checkForUpdate('0.2.0', 'android')).state).toBe('error');
  });
});

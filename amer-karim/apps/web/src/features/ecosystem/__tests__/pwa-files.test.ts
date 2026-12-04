import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const pub = (f: string) => new URL(`../../../../public/${f}`, import.meta.url);

describe('PWA files', () => {
  const manifest = JSON.parse(readFileSync(pub('manifest.webmanifest'), 'utf8'));
  it('manifest is installable', () => {
    expect(manifest.display).toBe('standalone');
    expect(manifest.start_url).toBe('./');
    const sizes = manifest.icons.map((i: { sizes: string }) => i.sizes);
    expect(sizes).toContain('192x192');
    expect(sizes).toContain('512x512');
    expect(manifest.icons.some((i: { purpose: string }) => i.purpose === 'maskable')).toBe(true);
  });
  it('every icon file exists', () => {
    for (const i of manifest.icons) expect(existsSync(pub(i.src))).toBe(true);
  });
  it('service worker only touches same-origin GET', () => {
    const sw = readFileSync(pub('sw.js'), 'utf8');
    expect(sw).toMatch(/req\.method !== 'GET'/);
    expect(sw).toMatch(/origin !== self\.location\.origin/);
  });
});

import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import journey from '../../../data/journey.json';

describe('journey photos', () => {
  it('every photo file exists and has bilingual alt text and stage', () => {
    expect(journey.photos.length).toBeGreaterThan(0);
    for (const p of journey.photos) {
      expect(existsSync(new URL(`../../../../public/${p.file}`, import.meta.url))).toBe(true);
      expect(p.alt.en && p.alt.ar && p.stage.en && p.stage.ar).toBeTruthy();
    }
  });
  it('files are numbered in age order', () => {
    const nums = journey.photos.map((p) => parseInt(p.file.split('/')[1], 10));
    expect(nums).toEqual([...nums].sort((a, b) => a - b));
  });
});

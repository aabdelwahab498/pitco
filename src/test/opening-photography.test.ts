import { describe, expect, it } from 'vitest';
import { openingSpecialties } from '@/content/photography';

describe('natural opening photography', () => {
  it('excludes AI-generated imagery from every opening specialty rotation', () => {
    const photos = openingSpecialties.flatMap((specialty) => [...specialty.photos]);
    expect(photos.length).toBeGreaterThan(0);
    expect(photos.filter((photo) => photo.source === 'ai-generated')).toEqual([]);
  });
});
import { describe, expect, it } from 'vitest';
import { openingSpecialties } from '@/content/photography';

describe('natural opening photography', () => {
  it('excludes AI-generated imagery from every opening specialty rotation', () => {
    const photos = openingSpecialties.flatMap((specialty) => [...specialty.photos]);
    expect(photos.length).toBeGreaterThan(0);
    expect(photos.filter((photo) => photo.source === 'ai-generated')).toEqual([]);
  });
  it('shows the finished stadium first in the sports opening, then the court preparation view', () => {
    const sports = openingSpecialties.find((specialty) => specialty.id === 'sports');
    expect(sports?.photos.map((photo) => photo.id)).toEqual([
      'opening-stadium-finished',
      'opening-court-construction',
    ]);
    expect(sports?.photos[0]?.category).toBe('exterior');
    expect(sports?.photos[1]?.category).toBe('execution');
  });
});
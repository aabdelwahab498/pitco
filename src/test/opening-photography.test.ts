import { describe, expect, it } from 'vitest';
import { openingSpecialties } from '@/content/photography';

describe('natural opening photography', () => {
  it('excludes AI-generated imagery from every opening specialty rotation', () => {
    const photos = openingSpecialties.flatMap((specialty) => [...specialty.photos]);
    expect(photos.length).toBeGreaterThan(0);
    expect(photos.filter((photo) => photo.source === 'ai-generated')).toEqual([]);
  });
  it('uses construction views instead of recreational tennis and green-turf photos in the sports opening', () => {
    const sports = openingSpecialties.find((specialty) => specialty.id === 'sports');
    expect(sports?.photos.map((photo) => photo.id)).toEqual([
      'opening-stadium-construction',
      'opening-court-construction',
    ]);
    expect(sports?.photos.every((photo) => photo.category === 'execution')).toBe(true);
  });
});
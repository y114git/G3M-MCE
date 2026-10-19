import { describe, expect, it } from 'vitest';
import { normalizeTags } from './tags';

describe('normalizeTags', () => {
  it('maps labels to supported tags without duplicates', () => {
    expect(
      normalizeTags(['Translation', 'text edit', 'Skins', 'cyop/afom', 'fb-addon', 'weird', 'Other', 5, ' '])
    ).toEqual(['textedit', 'customization', 'CYOP/AFOM', 'FB-Addon', 'other']);
  });

  it('accepts a single label and ignores empty values', () => {
    expect(normalizeTags('Level pack')).toEqual(['gameplay']);
    expect(normalizeTags(undefined)).toEqual([]);
  });
});

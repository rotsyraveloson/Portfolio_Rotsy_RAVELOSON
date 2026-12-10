import { describe, expect, it } from 'vitest';
import { en } from '../src/i18n/en';
import { fr } from '../src/i18n/fr';

describe('bilingual portfolio content', () => {
  it('keeps project slugs aligned so language switches resolve to a matching case study', () => {
    expect(en.projects.map(({ slug }) => slug)).toEqual(
      fr.projects.map(({ slug }) => slug)
    );
  });

  it('provides the same project categories in both locales', () => {
    for (const [index, frenchProject] of fr.projects.entries()) {
      expect(en.projects[index]?.categories).toEqual(frenchProject.categories);
    }
  });
});

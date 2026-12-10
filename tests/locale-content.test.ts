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

  it('provides complete project details without TODO placeholders in both locales', () => {
    for (const project of [...fr.projects, ...en.projects]) {
      expect(project.technologies.length).toBeGreaterThan(0);
      expect(
        [project.summary, project.context, project.need, project.role, project.solution, project.outcome]
          .every((detail) => detail.trim().length > 0)
      ).toBe(true);
      expect(JSON.stringify(project)).not.toContain('TODO');
    }
  });
});

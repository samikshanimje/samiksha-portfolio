import { describe, expect, it } from 'vitest';
import { journey, projects, skills } from './content';

describe('portfolio content', () => {
  it('keeps the four verified project titles available', () => {
    expect(projects).toHaveLength(4);
    expect(projects.map(project => project.title)).toContain('Serena');
  });
  it('keeps recruiter essentials visible', () => {
    expect(journey.some(item => item[1].includes('B.Tech'))).toBe(true);
    expect(skills).toContain('Full-stack development');
  });
});

import { describe, expect, it } from 'vitest';
import { projects, skills } from './content';

describe('portfolio content', () => {
  it('keeps the four verified project titles available', () => {
    expect(projects).toHaveLength(4);
    expect(projects.map(project => project.title)).toContain('Serena');
  });
  it('connects verified technology to project stories', () => {
    expect(projects.find(project => project.id === 'nivesh')?.stack).toContain('Spring Boot');
    expect(skills.map(skill => skill.name)).toContain('React + TypeScript');
  });
});

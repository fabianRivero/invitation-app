import { describe, it, expect, beforeEach } from 'vitest';
import { InMemoryTemplateRegistry } from './in-memory-template-registry';

describe('InMemoryTemplateRegistry', () => {
  let registry: InMemoryTemplateRegistry;

  beforeEach(() => {
    registry = new InMemoryTemplateRegistry();
  });

  it('should return a template by id', () => {
    const template = registry.get('template-wedding');
    expect(template).toBeDefined();
    expect(template?.id).toBe('template-wedding');
  });

  it('should return undefined for unknown id', () => {
    expect(registry.get('unknown-template')).toBeUndefined();
  });

  it('should list all templates', () => {
    const templates = registry.list();
    expect(templates.length).toBe(3);
  });

  it('should list templates filtered by event type', () => {
    const templates = registry.list('wedding');
    expect(templates.length).toBeGreaterThan(0);
    templates.forEach(t => expect(t.eventTypes).toContain('wedding'));
  });

  it('should include wedding, birthday and quinceanera templates', () => {
    const ids = registry.list().map(t => t.id);
    expect(ids).toContain('template-wedding');
    expect(ids).toContain('template-birthday');
    expect(ids).toContain('template-quinceanera');
  });
});

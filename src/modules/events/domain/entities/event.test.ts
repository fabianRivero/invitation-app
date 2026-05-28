import { describe, it, expect } from 'vitest';
import { EventEntity } from './event';

describe('Event Entity', () => {
  it('should initialize as draft', () => {
    const event = new EventEntity('1', 'user1', 'birthday', 'My Birthday', 'birthday-123456');
    expect(event.status).toBe('draft');
  });

  it('can transition from draft to published', () => {
    const event = new EventEntity('1', 'user1', 'birthday', 'My Birthday', 'birthday-123456');
    event.publish();
    expect(event.status).toBe('published');
  });

  it('can transition from published to archived', () => {
    const event = new EventEntity('1', 'user1', 'birthday', 'My Birthday', 'birthday-123456');
    event.publish();
    event.archive();
    expect(event.status).toBe('archived');
  });

  it('cannot transition from draft directly to archived', () => {
    const event = new EventEntity('1', 'user1', 'birthday', 'My Birthday', 'birthday-123456');
    expect(() => event.archive()).toThrow('Cannot transition from draft to archived');
  });
});

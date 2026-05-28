import { describe, it, expect } from 'vitest';
import { EventEntity } from './event';

describe('Event Entity — lifecycle edge cases (4.2)', () => {
  it('should throw when publishing an already published event', () => {
    const event = new EventEntity('1', 'u1', 'wedding', 'Test', 'wed-abc123');
    event.publish();
    expect(() => event.publish()).toThrow('Cannot transition from published to published');
  });

  it('should throw when archiving an already archived event', () => {
    const event = new EventEntity('1', 'u1', 'wedding', 'Test', 'wed-abc123');
    event.publish();
    event.archive();
    expect(() => event.archive()).toThrow();
  });

  it('slug should match expected format after generation', () => {
    const event = new EventEntity('1', 'u1', 'corporate', 'My Event', 'corporate-x1y2z3');
    expect(event.slug).toMatch(/^corporate-[a-z0-9]{6}$/);
  });
});

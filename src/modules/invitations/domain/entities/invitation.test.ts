import { describe, it, expect } from 'vitest';
import { Invitation } from './invitation';

describe('Invitation Entity', () => {
  it('should initialize with draft status', () => {
    const invitation = new Invitation('1', 'event-1', 'template-wedding');
    expect(invitation.status).toBe('draft');
  });

  it('should publish a draft invitation', () => {
    const invitation = new Invitation('1', 'event-1', 'template-wedding');
    invitation.publish();
    expect(invitation.status).toBe('published');
  });

  it('should not publish an already published invitation', () => {
    const invitation = new Invitation('1', 'event-1', 'template-wedding');
    invitation.publish();
    expect(() => invitation.publish()).toThrow('Cannot publish an already published invitation');
  });
});

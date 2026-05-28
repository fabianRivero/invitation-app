import { describe, it, expect } from 'vitest';
import { RSVP } from './rsvp';
import { Guest } from './guest';

describe('RSVP Entity', () => {
  it('should initialize with pending status', () => {
    const rsvp = new RSVP('1', 'inv-1', 'John Doe');
    expect(rsvp.status).toBe('pending');
    expect(rsvp.plusOne).toBe(false);
  });

  it('should confirm an RSVP', () => {
    const rsvp = new RSVP('1', 'inv-1', 'John Doe');
    rsvp.confirm();
    expect(rsvp.status).toBe('confirmed');
  });

  it('should decline an RSVP', () => {
    const rsvp = new RSVP('1', 'inv-1', 'John Doe');
    rsvp.decline();
    expect(rsvp.status).toBe('declined');
  });
});

describe('Guest Entity', () => {
  it('should hold guest data correctly', () => {
    const guest = new Guest('1', 'inv-1', 'Jane Doe', 'jane@test.com');
    expect(guest.name).toBe('Jane Doe');
    expect(guest.email).toBe('jane@test.com');
    expect(guest.invitationId).toBe('inv-1');
  });
});

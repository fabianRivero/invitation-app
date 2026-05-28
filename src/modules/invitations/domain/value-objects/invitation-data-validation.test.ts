import { describe, it, expect } from 'vitest';
import { InvitationData } from './invitation-data';

// Validate the shape of InvitationData at the TypeScript level
// and test structural completeness at runtime (4.4)
describe('InvitationData value object (4.4)', () => {
  const validData: InvitationData = {
    event: { title: 'My Wedding', date: new Date(), time: '18:00', venue: 'The Ballroom' },
    hosts: { names: ['Alice', 'Bob'], message: 'Join us!' },
    style: { primaryColor: '#fff', secondaryColor: '#000', fontFamily: 'Inter' },
    media: { galleryImages: [] },
    rsvp: { enabled: true, allowPlusOne: false, askDietary: false },
    slug: 'wedding-abc123',
  };

  it('should accept a valid InvitationData object', () => {
    expect(validData.event.title).toBe('My Wedding');
    expect(validData.hosts.names).toContain('Alice');
    expect(validData.slug).toMatch(/^wedding-/);
  });

  it('should allow optional dressCode to be undefined', () => {
    expect(validData.event.dressCode).toBeUndefined();
  });

  it('should allow optional RSVP deadline to be undefined', () => {
    expect(validData.rsvp.deadline).toBeUndefined();
  });

  it('should allow empty gallery', () => {
    expect(validData.media.galleryImages).toHaveLength(0);
  });
});

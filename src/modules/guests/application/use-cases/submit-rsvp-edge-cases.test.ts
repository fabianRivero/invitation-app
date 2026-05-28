import { describe, it, expect, vi } from 'vitest';
import { RSVPRepository } from '../../domain/ports/rsvp-repository';
import { submitRSVP } from './submit-rsvp';

describe('submitRSVP — edge cases (4.3)', () => {
  const makeRepo = (count: number): RSVPRepository => ({
    findById: vi.fn(),
    findByInvitationId: vi.fn(),
    countByInvitationId: vi.fn().mockResolvedValue(count),
    create: vi.fn().mockImplementation(async (r) => r),
    update: vi.fn(),
  });

  it('should allow RSVP exactly at the cap limit (cap - 1 already confirmed)', async () => {
    const repo = makeRepo(99); // 99 confirmed, cap = 100
    const rsvp = await submitRSVP(repo, { invitationId: 'inv-1', guestName: 'Last', status: 'confirmed', guestCap: 100 });
    expect(rsvp.status).toBe('confirmed');
  });

  it('should block RSVP when count equals cap (100 of 100)', async () => {
    const repo = makeRepo(100);
    await expect(submitRSVP(repo, { invitationId: 'inv-1', guestName: 'Overflow', status: 'confirmed', guestCap: 100 }))
      .rejects.toThrow('Guest cap reached');
  });

  it('should store plusOne and dietaryRestrictions', async () => {
    const repo = makeRepo(0);
    const rsvp = await submitRSVP(repo, {
      invitationId: 'inv-1',
      guestName: 'Jane',
      status: 'confirmed',
      guestCap: 50,
      plusOne: true,
      dietaryRestrictions: 'vegan',
    });
    expect(rsvp.plusOne).toBe(true);
    expect(rsvp.dietaryRestrictions).toBe('vegan');
  });

  it('should have pending status if submitted without a status decision', async () => {
    const repo = makeRepo(0);
    const rsvp = await submitRSVP(repo, { invitationId: 'inv-1', guestName: 'Undecided', status: 'pending', guestCap: 50 });
    expect(rsvp.status).toBe('pending');
  });
});

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { RSVPRepository } from '../../domain/ports/rsvp-repository';
import { RSVP } from '../../domain/entities/rsvp';
import { submitRSVP } from './submit-rsvp';
import { getRSVPStats } from './get-rsvp-stats';

describe('Guest Use Cases', () => {
  let mockRepo: RSVPRepository;

  beforeEach(() => {
    mockRepo = {
      findById: vi.fn(),
      findByInvitationId: vi.fn(),
      countByInvitationId: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    };
  });

  describe('submitRSVP', () => {
    it('should create a confirmed RSVP', async () => {
      vi.mocked(mockRepo.countByInvitationId).mockResolvedValue(5);
      vi.mocked(mockRepo.create).mockImplementation(async (r) => r);

      const rsvp = await submitRSVP(mockRepo, {
        invitationId: 'inv-1',
        guestName: 'John Doe',
        status: 'confirmed',
        guestCap: 100,
      });

      expect(rsvp.status).toBe('confirmed');
      expect(rsvp.guestName).toBe('John Doe');
      expect(mockRepo.create).toHaveBeenCalled();
    });

    it('should throw when guest cap is reached', async () => {
      vi.mocked(mockRepo.countByInvitationId).mockResolvedValue(100);

      await expect(
        submitRSVP(mockRepo, {
          invitationId: 'inv-1',
          guestName: 'John Doe',
          status: 'confirmed',
          guestCap: 100,
        })
      ).rejects.toThrow('Guest cap reached');
    });

    it('should allow declined RSVP even when cap is reached', async () => {
      vi.mocked(mockRepo.countByInvitationId).mockResolvedValue(100);
      vi.mocked(mockRepo.create).mockImplementation(async (r) => r);

      const rsvp = await submitRSVP(mockRepo, {
        invitationId: 'inv-1',
        guestName: 'Jane Doe',
        status: 'declined',
        guestCap: 100,
      });

      expect(rsvp.status).toBe('declined');
    });
  });

  describe('getRSVPStats', () => {
    it('should return counts by status', async () => {
      const rsvps = [
        Object.assign(new RSVP('1', 'inv-1', 'A'), { status: 'confirmed' as const }),
        Object.assign(new RSVP('2', 'inv-1', 'B'), { status: 'confirmed' as const }),
        Object.assign(new RSVP('3', 'inv-1', 'C'), { status: 'declined' as const }),
        Object.assign(new RSVP('4', 'inv-1', 'D'), { status: 'pending' as const }),
      ];
      vi.mocked(mockRepo.findByInvitationId).mockResolvedValue(rsvps);

      const stats = await getRSVPStats(mockRepo, 'inv-1');

      expect(stats.confirmed).toBe(2);
      expect(stats.declined).toBe(1);
      expect(stats.pending).toBe(1);
      expect(stats.total).toBe(4);
    });
  });
});

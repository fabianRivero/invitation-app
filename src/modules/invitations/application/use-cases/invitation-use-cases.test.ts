import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Invitation } from '../../domain/entities/invitation';
import { InvitationRepository } from '../../domain/ports/invitation-repository';
import { createInvitation } from './create-invitation';
import { publishInvitation } from './publish-invitation';
import { getPublicInvitation } from './get-public-invitation';

describe('Invitation Use Cases', () => {
  let mockRepo: InvitationRepository;

  beforeEach(() => {
    mockRepo = {
      findById: vi.fn(),
      findByEventId: vi.fn(),
      findBySlug: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    };
  });

  describe('createInvitation', () => {
    it('should create a draft invitation for an event', async () => {
      vi.mocked(mockRepo.create).mockImplementation(async (i) => i);
      const invitation = await createInvitation(mockRepo, 'event-1', 'template-wedding');
      expect(invitation.eventId).toBe('event-1');
      expect(invitation.templateId).toBe('template-wedding');
      expect(invitation.status).toBe('draft');
      expect(mockRepo.create).toHaveBeenCalledWith(invitation);
    });
  });

  describe('publishInvitation', () => {
    it('should publish a draft invitation', async () => {
      const inv = new Invitation('inv-1', 'event-1', 'template-wedding');
      vi.mocked(mockRepo.findById).mockResolvedValue(inv);
      vi.mocked(mockRepo.update).mockImplementation(async (i) => i);

      const published = await publishInvitation(mockRepo, 'inv-1');
      expect(published.status).toBe('published');
    });

    it('should throw if invitation not found', async () => {
      vi.mocked(mockRepo.findById).mockResolvedValue(null);
      await expect(publishInvitation(mockRepo, 'bad-id')).rejects.toThrow('Invitation not found');
    });
  });

  describe('getPublicInvitation', () => {
    it('should return a published invitation by slug', async () => {
      const inv = new Invitation('inv-1', 'event-1', 'template-wedding');
      inv.publish();
      vi.mocked(mockRepo.findBySlug).mockResolvedValue(inv);

      const result = await getPublicInvitation(mockRepo, 'wedding-abc123');
      expect(result?.status).toBe('published');
    });

    it('should return null for non-published invitation', async () => {
      const inv = new Invitation('inv-1', 'event-1', 'template-wedding');
      // Status is draft
      vi.mocked(mockRepo.findBySlug).mockResolvedValue(inv);

      const result = await getPublicInvitation(mockRepo, 'wedding-abc123');
      expect(result).toBeNull();
    });
  });
});

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { EventEntity } from '../../domain/entities/event';
import { EventRepository } from '../../domain/ports/event-repository';
import { createEvent } from './create-event';
import { updateEvent } from './update-event';
import { publishEvent } from './publish-event';
import { archiveEvent } from './archive-event';
import { deleteEvent } from './delete-event';

describe('Event Use Cases', () => {
  let mockRepo: EventRepository;

  beforeEach(() => {
    mockRepo = {
      findById: vi.fn(),
      findByUserId: vi.fn(),
      findBySlug: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    };
  });

  describe('createEvent', () => {
    it('should create and return an event with generated slug', async () => {
      vi.mocked(mockRepo.findBySlug).mockResolvedValue(null);
      vi.mocked(mockRepo.create).mockImplementation(async (e) => e);
      const event = await createEvent(mockRepo, 'user1', 'wedding', 'My Wedding');
      expect(event.title).toBe('My Wedding');
      expect(event.slug).toMatch(/^wedding-[a-z0-9]{6}$/);
      expect(mockRepo.create).toHaveBeenCalledWith(event);
    });

    it('should retry generating slug if there is a collision', async () => {
      // First slug call returns an existing event, second call returns null (no collision)
      const existingEvent = new EventEntity('existing', 'user1', 'wedding', 'Existing', 'wed-abc123');
      vi.mocked(mockRepo.findBySlug)
        .mockResolvedValueOnce(existingEvent)
        .mockResolvedValueOnce(null);
      vi.mocked(mockRepo.create).mockImplementation(async (e) => e);

      const event = await createEvent(mockRepo, 'user1', 'wedding', 'My Wedding');
      expect(event.slug).not.toBe('wed-abc123');
      expect(mockRepo.findBySlug).toHaveBeenCalledTimes(2);
      expect(mockRepo.create).toHaveBeenCalledWith(event);
    });
  });

  describe('updateEvent', () => {
    it('should update the title of an existing event', async () => {
      const event = new EventEntity('1', 'user1', 'wedding', 'Old Title', 'wed-123');
      vi.mocked(mockRepo.findById).mockResolvedValue(event);
      vi.mocked(mockRepo.update).mockImplementation(async (e) => e);

      const updated = await updateEvent(mockRepo, '1', 'New Title');
      expect(updated.title).toBe('New Title');
      expect(mockRepo.update).toHaveBeenCalledWith(event);
    });
  });

  describe('publishEvent', () => {
    it('should publish a draft event', async () => {
      const event = new EventEntity('1', 'user1', 'wedding', 'My Wedding', 'wed-123');
      vi.mocked(mockRepo.findById).mockResolvedValue(event);
      vi.mocked(mockRepo.update).mockImplementation(async (e) => e);

      const published = await publishEvent(mockRepo, '1');
      expect(published.status).toBe('published');
      expect(mockRepo.update).toHaveBeenCalledWith(event);
    });
  });

  describe('archiveEvent', () => {
    it('should archive a published event', async () => {
      const event = new EventEntity('1', 'user1', 'wedding', 'My Wedding', 'wed-123');
      event.publish();
      vi.mocked(mockRepo.findById).mockResolvedValue(event);
      vi.mocked(mockRepo.update).mockImplementation(async (e) => e);

      const archived = await archiveEvent(mockRepo, '1');
      expect(archived.status).toBe('archived');
      expect(mockRepo.update).toHaveBeenCalledWith(event);
    });
  });

  describe('deleteEvent', () => {
    it('should delete an event', async () => {
      await deleteEvent(mockRepo, '1');
      expect(mockRepo.delete).toHaveBeenCalledWith('1');
    });
  });
});

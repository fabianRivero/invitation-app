import { describe, it, expect, vi } from 'vitest';
import { handleCreateEvent } from './event-actions';
import * as createUseCase from '../../application/use-cases/create-event';

vi.mock('../../application/use-cases/create-event', () => ({ createEvent: vi.fn() }));
vi.mock('@/modules/users', () => ({ 
  auth: vi.fn().mockResolvedValue({ user: { id: 'user1' } }) 
}));

describe('Event Actions', () => {
  describe('handleCreateEvent', () => {
    it('should call createEvent use case', async () => {
      vi.mocked(createUseCase.createEvent).mockResolvedValue({ id: '1' } as any);
      
      const formData = new FormData();
      formData.append('type', 'wedding');
      formData.append('title', 'My Wedding');

      const result = await handleCreateEvent(formData);
      expect(result.success).toBe(true);
      expect(createUseCase.createEvent).toHaveBeenCalled();
    });

    it('should return error if missing fields', async () => {
      const formData = new FormData();
      formData.append('title', 'My Wedding');
      
      const result = await handleCreateEvent(formData);
      expect(result.success).toBe(false);
      expect(result.error).toBe('Type and title are required');
    });
  });
});

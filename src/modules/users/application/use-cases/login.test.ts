import { describe, it, expect, vi } from 'vitest';
import { loginUseCase } from './login';
import { UserRepository } from '../../domain/ports/user-repository';

describe('Login Use Case', () => {
  it('should return user if credentials match', async () => {
    const mockRepo: UserRepository = {
      findById: vi.fn(),
      findByEmail: vi.fn().mockResolvedValue({ id: '1', passwordHash: 'password123' }),
      create: vi.fn(),
      updateSubscription: vi.fn(),
    };

    const user = await loginUseCase(mockRepo, { email: 'test@test.com', password: 'password123' });
    expect(user).toBeDefined();
    expect(user?.id).toBe('1');
  });

  it('should return null if password mismatch', async () => {
    const mockRepo: UserRepository = {
      findById: vi.fn(),
      findByEmail: vi.fn().mockResolvedValue({ id: '1', passwordHash: 'realpassword' }),
      create: vi.fn(),
      updateSubscription: vi.fn(),
    };

    const user = await loginUseCase(mockRepo, { email: 'test@test.com', password: 'wrongpassword' });
    expect(user).toBeNull();
  });
});

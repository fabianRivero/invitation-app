import { describe, it, expect, vi } from 'vitest';
import { registerUseCase } from './register';
import { UserRepository } from '../../domain/ports/user-repository';

describe('Register Use Case', () => {
  it('should register a new user and create a free subscription', async () => {
    const mockRepo: UserRepository = {
      findById: vi.fn(),
      findByEmail: vi.fn().mockResolvedValue(null),
      create: vi.fn().mockResolvedValue({ id: '1', email: 'test@test.com' }),
      updateSubscription: vi.fn(),
    };

    const user = await registerUseCase(mockRepo, {
      name: 'Test',
      email: 'test@test.com',
      password: 'password123'
    });

    expect(mockRepo.findByEmail).toHaveBeenCalledWith('test@test.com');
    expect(mockRepo.create).toHaveBeenCalled();
    // Expect updateSubscription to be called to set tier 'free'
    expect(mockRepo.updateSubscription).toHaveBeenCalledWith('1', 'free');
    expect(user.id).toBe('1');
  });

  it('should throw if email already exists', async () => {
    const mockRepo: UserRepository = {
      findById: vi.fn(),
      findByEmail: vi.fn().mockResolvedValue({ id: '1' }),
      create: vi.fn(),
      updateSubscription: vi.fn(),
    };

    await expect(registerUseCase(mockRepo, {
      name: 'Test',
      email: 'test@test.com',
      password: 'password123'
    })).rejects.toThrow('Email already in use');
  });
});

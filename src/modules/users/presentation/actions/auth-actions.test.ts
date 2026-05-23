import { describe, it, expect, vi } from 'vitest';
import { handleRegister } from './auth-actions';
import * as registerModule from '../../application/use-cases/register';

vi.mock('../../application/use-cases/register', () => ({
  registerUseCase: vi.fn(),
}));

describe('Auth Actions', () => {
  it('handleRegister should call registerUseCase and return success', async () => {
    vi.mocked(registerModule.registerUseCase).mockResolvedValue({ id: '1' } as any);
    
    const formData = new FormData();
    formData.append('name', 'John');
    formData.append('email', 'john@test.com');
    formData.append('password', 'secure123');

    const result = await handleRegister(formData);
    
    expect(result.success).toBe(true);
    expect(registerModule.registerUseCase).toHaveBeenCalled();
  });

  it('handleRegister should return error if use case throws', async () => {
    vi.mocked(registerModule.registerUseCase).mockRejectedValue(new Error('Email exists'));
    
    const formData = new FormData();
    formData.append('name', 'John');
    formData.append('email', 'john@test.com');
    
    const result = await handleRegister(formData);
    
    expect(result.success).toBe(false);
    expect(result.error).toBe('Email exists');
  });
});

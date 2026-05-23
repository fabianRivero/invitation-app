import { describe, it, expect, vi, beforeEach } from 'vitest';
import { PrismaUserRepository } from './prisma-user-repository';
import { prisma } from '@/shared/prisma/client';

vi.mock('@/shared/prisma/client', () => ({
  prisma: {
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
    subscription: {
      upsert: vi.fn(),
      findUnique: vi.fn(),
    }
  }
}));

describe('PrismaUserRepository', () => {
  const repo = new PrismaUserRepository();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('findById', () => {
    it('should return a user if found', async () => {
      const mockUser = { id: '1', name: 'John', email: 'john@example.com', emailVerified: null, image: null, passwordHash: null, createdAt: new Date(), updatedAt: new Date() };
      vi.mocked(prisma.user.findUnique).mockResolvedValue(mockUser as any);

      const user = await repo.findById('1');
      expect(prisma.user.findUnique).toHaveBeenCalledWith({ where: { id: '1' } });
      expect(user).toEqual(mockUser);
    });

    it('should return null if user not found', async () => {
      vi.mocked(prisma.user.findUnique).mockResolvedValue(null);
      const user = await repo.findById('2');
      expect(user).toBeNull();
    });
  });
});

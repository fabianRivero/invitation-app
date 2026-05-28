import { describe, it, expect, vi, beforeEach } from 'vitest';
import { PrismaEventRepository } from './prisma-event-repository';
import { EventEntity } from '../domain/entities/event';
import { prisma } from '@/shared/prisma/client';

vi.mock('@/shared/prisma/client', () => ({
  prisma: {
    event: {
      findUnique: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    }
  }
}));

describe('PrismaEventRepository', () => {
  const repo = new PrismaEventRepository();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should find event by id', async () => {
    const mockDbEvent = { id: '1', userId: 'user1', type: 'birthday', title: 'Bday', slug: 'bday-123', status: 'draft', createdAt: new Date(), updatedAt: new Date() };
    vi.mocked(prisma.event.findUnique).mockResolvedValue(mockDbEvent as any);

    const event = await repo.findById('1');
    expect(prisma.event.findUnique).toHaveBeenCalledWith({ where: { id: '1' } });
    expect(event).toBeInstanceOf(EventEntity);
    expect(event?.id).toBe('1');
    expect(event?.status).toBe('draft');
  });

  it('should save a new event', async () => {
    const newEvent = new EventEntity('2', 'user1', 'wedding', 'Wedding', 'wed-123');
    vi.mocked(prisma.event.create).mockResolvedValue({ 
      id: '2', userId: 'user1', type: 'wedding', title: 'Wedding', slug: 'wed-123', status: 'draft', createdAt: new Date(), updatedAt: new Date() 
    } as any);

    const saved = await repo.create(newEvent);
    expect(prisma.event.create).toHaveBeenCalled();
    expect(saved.id).toBe('2');
  });
});

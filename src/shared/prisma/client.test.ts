import { describe, it, expect } from 'vitest';
import { prisma } from './client';

describe('Prisma Client Singleton', () => {
  it('should export an object with prisma client methods', () => {
    expect(prisma).toBeDefined();
    expect(typeof prisma.$connect).toBe('function');
  });
});

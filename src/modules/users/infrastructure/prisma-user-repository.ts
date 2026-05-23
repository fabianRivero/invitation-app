import { UserRepository } from '../domain/ports/user-repository';
import { User } from '../domain/entities/user';
import { Subscription, Tier } from '../domain/entities/subscription';
import { prisma } from '@/shared/prisma/client';

export class PrismaUserRepository implements UserRepository {
  async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  }

  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email } });
  }

  async create(data: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
    return prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        emailVerified: data.emailVerified,
        image: data.image,
        passwordHash: data.passwordHash,
      }
    });
  }

  async updateSubscription(userId: string, tier: Tier): Promise<Subscription> {
    const subscription = await prisma.subscription.upsert({
      where: { userId },
      create: { userId, tier },
      update: { tier },
    });
    
    return { ...subscription, tier: subscription.tier as Tier };
  }
}

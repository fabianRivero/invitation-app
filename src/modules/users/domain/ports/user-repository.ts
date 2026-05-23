import { User } from '../entities/user';
import { Subscription, Tier } from '../entities/subscription';

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(data: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User>;
  updateSubscription(userId: string, tier: Tier): Promise<Subscription>;
}

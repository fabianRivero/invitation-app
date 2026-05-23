export type Tier = 'free' | 'pro';

export interface Subscription {
  id: string;
  userId: string;
  tier: Tier;
  createdAt: Date;
  updatedAt: Date;
}

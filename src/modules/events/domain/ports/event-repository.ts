import { EventEntity } from '../entities/event';

export interface EventRepository {
  findById(id: string): Promise<EventEntity | null>;
  findByUserId(userId: string): Promise<EventEntity[]>;
  findBySlug(slug: string): Promise<EventEntity | null>;
  create(event: EventEntity): Promise<EventEntity>;
  update(event: EventEntity): Promise<EventEntity>;
  delete(id: string): Promise<void>;
}

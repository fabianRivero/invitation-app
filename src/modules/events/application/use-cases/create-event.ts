import { EventRepository } from '../../domain/ports/event-repository';
import { EventEntity } from '../../domain/entities/event';
import { EventType } from '../../domain/value-objects/event-type';
import { generateSlug } from '../../domain/value-objects/slug';

export async function createEvent(
  repo: EventRepository,
  userId: string,
  type: EventType | string,
  title: string
): Promise<EventEntity> {
  const id = crypto.randomUUID();
  const slug = generateSlug(type);
  const event = new EventEntity(id, userId, type, title, slug);
  return repo.create(event);
}

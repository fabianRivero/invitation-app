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
  let slug = generateSlug(type);

  let retries = 5;
  while (retries > 0) {
    const existing = await repo.findBySlug(slug);
    if (!existing) break;
    slug = generateSlug(type);
    retries--;
  }

  if (retries === 0) {
    throw new Error('Unable to generate a unique slug');
  }

  const event = new EventEntity(id, userId, type, title, slug);
  return repo.create(event);
}

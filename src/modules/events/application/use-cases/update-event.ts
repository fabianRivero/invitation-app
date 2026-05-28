import { EventRepository } from '../../domain/ports/event-repository';
import { EventEntity } from '../../domain/entities/event';

export async function updateEvent(
  repo: EventRepository,
  id: string,
  title: string
): Promise<EventEntity> {
  const event = await repo.findById(id);
  if (!event) throw new Error('Event not found');
  event.title = title;
  event.updatedAt = new Date();
  return repo.update(event);
}

import { EventRepository } from '../../domain/ports/event-repository';
import { EventEntity } from '../../domain/entities/event';

export async function publishEvent(
  repo: EventRepository,
  id: string
): Promise<EventEntity> {
  const event = await repo.findById(id);
  if (!event) throw new Error('Event not found');
  event.publish();
  return repo.update(event);
}

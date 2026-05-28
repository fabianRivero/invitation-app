import { EventRepository } from '../../domain/ports/event-repository';

export async function deleteEvent(
  repo: EventRepository,
  id: string
): Promise<void> {
  await repo.delete(id);
}

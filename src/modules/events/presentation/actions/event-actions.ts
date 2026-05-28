'use server';

import { createEvent } from '../../application/use-cases/create-event';
import { PrismaEventRepository } from '../../infrastructure/prisma-event-repository';
import { auth } from '@/modules/users';
import { isValidEventType } from '../../domain/value-objects/event-type';

export async function handleCreateEvent(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: 'Unauthorized' };
  }

  const type = formData.get('type') as string;
  const title = formData.get('title') as string;

  if (!type || !title) {
    return { success: false, error: 'Type and title are required' };
  }

  if (!isValidEventType(type)) {
    return { success: false, error: 'Invalid event type' };
  }

  const repo = new PrismaEventRepository();

  try {
    const event = await createEvent(repo, session.user.id, type, title);
    return { success: true, eventId: event.id };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to create event' };
  }
}

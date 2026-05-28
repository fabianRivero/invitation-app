import { EventRepository } from '../domain/ports/event-repository';
import { EventEntity, EventStatus } from '../domain/entities/event';
import { prisma } from '@/shared/prisma/client';

export class PrismaEventRepository implements EventRepository {
  private toDomain(record: any): EventEntity {
    const event = new EventEntity(
      record.id,
      record.userId,
      record.type,
      record.title,
      record.slug
    );
    event.status = record.status as EventStatus;
    event.createdAt = record.createdAt;
    event.updatedAt = record.updatedAt;
    return event;
  }

  async findById(id: string): Promise<EventEntity | null> {
    const record = await prisma.event.findUnique({ where: { id } });
    return record ? this.toDomain(record) : null;
  }

  async findByUserId(userId: string): Promise<EventEntity[]> {
    const records = await prisma.event.findMany({ where: { userId } });
    return records.map(this.toDomain);
  }

  async findBySlug(slug: string): Promise<EventEntity | null> {
    const record = await prisma.event.findUnique({ where: { slug } });
    return record ? this.toDomain(record) : null;
  }

  async create(event: EventEntity): Promise<EventEntity> {
    const record = await prisma.event.create({
      data: {
        id: event.id,
        userId: event.userId,
        type: event.type,
        title: event.title,
        slug: event.slug,
        status: event.status,
        date: new Date(),
        time: '',
        venue: '',
      }
    });
    return this.toDomain(record);
  }

  async update(event: EventEntity): Promise<EventEntity> {
    const record = await prisma.event.update({
      where: { id: event.id },
      data: {
        title: event.title,
        status: event.status,
        updatedAt: event.updatedAt,
      }
    });
    return this.toDomain(record);
  }

  async delete(id: string): Promise<void> {
    await prisma.event.delete({ where: { id } });
  }
}

import { EventType } from '../value-objects/event-type';

export type EventStatus = 'draft' | 'published' | 'archived';

export class EventEntity {
  public status: EventStatus = 'draft';
  public createdAt: Date;
  public updatedAt: Date;

  constructor(
    public id: string,
    public userId: string,
    public type: EventType | string,
    public title: string,
    public slug: string
  ) {
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  publish() {
    if (this.status !== 'draft') {
      throw new Error(`Cannot transition from ${this.status} to published`);
    }
    this.status = 'published';
    this.updatedAt = new Date();
  }

  archive() {
    if (this.status !== 'published') {
      throw new Error(`Cannot transition from ${this.status} to archived`);
    }
    this.status = 'archived';
    this.updatedAt = new Date();
  }
}

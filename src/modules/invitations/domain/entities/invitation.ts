export type InvitationStatus = 'draft' | 'published';

export class Invitation {
  public status: InvitationStatus = 'draft';
  public data: Record<string, unknown> = {};
  public createdAt: Date;
  public updatedAt: Date;

  constructor(
    public id: string,
    public eventId: string,
    public templateId: string
  ) {
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  publish(): void {
    if (this.status === 'published') {
      throw new Error('Cannot publish an already published invitation');
    }
    this.status = 'published';
    this.updatedAt = new Date();
  }
}

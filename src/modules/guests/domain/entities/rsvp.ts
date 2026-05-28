export type RSVPStatus = 'pending' | 'confirmed' | 'declined';

export class RSVP {
  public status: RSVPStatus = 'pending';
  public plusOne: boolean = false;
  public dietaryRestrictions?: string;
  public submittedAt: Date;

  constructor(
    public id: string,
    public invitationId: string,
    public guestName: string
  ) {
    this.submittedAt = new Date();
  }

  confirm(): void {
    this.status = 'confirmed';
  }

  decline(): void {
    this.status = 'declined';
  }
}

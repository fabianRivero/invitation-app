export class Guest {
  public createdAt: Date;

  constructor(
    public id: string,
    public invitationId: string,
    public name: string,
    public email: string | null = null
  ) {
    this.createdAt = new Date();
  }
}

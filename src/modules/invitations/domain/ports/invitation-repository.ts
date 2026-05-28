import { Invitation } from '../entities/invitation';

export interface InvitationRepository {
  findById(id: string): Promise<Invitation | null>;
  findByEventId(eventId: string): Promise<Invitation | null>;
  findBySlug(slug: string): Promise<Invitation | null>;
  create(invitation: Invitation): Promise<Invitation>;
  update(invitation: Invitation): Promise<Invitation>;
}

import { RSVP } from '../entities/rsvp';

export interface RSVPRepository {
  findById(id: string): Promise<RSVP | null>;
  findByInvitationId(invitationId: string): Promise<RSVP[]>;
  countByInvitationId(invitationId: string): Promise<number>;
  create(rsvp: RSVP): Promise<RSVP>;
  update(rsvp: RSVP): Promise<RSVP>;
}

import { RSVPRepository } from '../../domain/ports/rsvp-repository';

export interface RSVPStats {
  confirmed: number;
  declined: number;
  pending: number;
  total: number;
}

export async function getRSVPStats(
  repo: RSVPRepository,
  invitationId: string
): Promise<RSVPStats> {
  const rsvps = await repo.findByInvitationId(invitationId);

  return {
    confirmed: rsvps.filter(r => r.status === 'confirmed').length,
    declined: rsvps.filter(r => r.status === 'declined').length,
    pending: rsvps.filter(r => r.status === 'pending').length,
    total: rsvps.length,
  };
}

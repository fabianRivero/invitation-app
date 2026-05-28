import { RSVPRepository } from '../../domain/ports/rsvp-repository';
import { RSVP, RSVPStatus } from '../../domain/entities/rsvp';

interface SubmitRSVPInput {
  invitationId: string;
  guestName: string;
  status: RSVPStatus;
  guestCap: number;
  plusOne?: boolean;
  dietaryRestrictions?: string;
}

export async function submitRSVP(
  repo: RSVPRepository,
  input: SubmitRSVPInput
): Promise<RSVP> {
  // Only enforce cap for confirmed RSVPs
  if (input.status === 'confirmed') {
    const count = await repo.countByInvitationId(input.invitationId);
    if (count >= input.guestCap) {
      throw new Error('Guest cap reached');
    }
  }

  const id = crypto.randomUUID();
  const rsvp = new RSVP(id, input.invitationId, input.guestName);
  rsvp.plusOne = input.plusOne ?? false;
  rsvp.dietaryRestrictions = input.dietaryRestrictions;

  if (input.status === 'confirmed') rsvp.confirm();
  if (input.status === 'declined') rsvp.decline();

  return repo.create(rsvp);
}

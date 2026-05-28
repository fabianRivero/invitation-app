import { Invitation } from '../../domain/entities/invitation';
import { InvitationRepository } from '../../domain/ports/invitation-repository';

export async function createInvitation(
  repo: InvitationRepository,
  eventId: string,
  templateId: string
): Promise<Invitation> {
  const id = crypto.randomUUID();
  const invitation = new Invitation(id, eventId, templateId);
  return repo.create(invitation);
}

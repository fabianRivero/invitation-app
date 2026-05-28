import { Invitation } from '../../domain/entities/invitation';
import { InvitationRepository } from '../../domain/ports/invitation-repository';

export async function publishInvitation(
  repo: InvitationRepository,
  id: string
): Promise<Invitation> {
  const invitation = await repo.findById(id);
  if (!invitation) throw new Error('Invitation not found');
  invitation.publish();
  return repo.update(invitation);
}

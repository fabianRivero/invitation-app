import { Invitation } from '../../domain/entities/invitation';
import { InvitationRepository } from '../../domain/ports/invitation-repository';

export async function getPublicInvitation(
  repo: InvitationRepository,
  slug: string
): Promise<Invitation | null> {
  const invitation = await repo.findBySlug(slug);
  if (!invitation || invitation.status !== 'published') return null;
  return invitation;
}

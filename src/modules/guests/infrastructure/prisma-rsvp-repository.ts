import { RSVPRepository } from '../domain/ports/rsvp-repository';
import { RSVP, RSVPStatus } from '../domain/entities/rsvp';
import { prisma } from '@/shared/prisma/client';

export class PrismaRSVPRepository implements RSVPRepository {
  private toDomain(record: any): RSVP {
    const rsvp = new RSVP(record.id, record.invitationId, record.guestName);
    rsvp.status = record.status as RSVPStatus;
    rsvp.plusOne = record.plusOne;
    rsvp.dietaryRestrictions = record.dietaryRestrictions ?? undefined;
    rsvp.submittedAt = record.submittedAt;
    return rsvp;
  }

  async findById(id: string): Promise<RSVP | null> {
    const record = await prisma.rSVP.findUnique({ where: { id } });
    return record ? this.toDomain(record) : null;
  }

  async findByInvitationId(invitationId: string): Promise<RSVP[]> {
    const records = await prisma.rSVP.findMany({ where: { invitationId } });
    return records.map(r => this.toDomain(r));
  }

  async countByInvitationId(invitationId: string): Promise<number> {
    return prisma.rSVP.count({ where: { invitationId, status: 'confirmed' } });
  }

  async create(rsvp: RSVP): Promise<RSVP> {
    const record = await prisma.rSVP.create({
      data: {
        id: rsvp.id,
        invitationId: rsvp.invitationId,
        guestName: rsvp.guestName,
        status: rsvp.status,
        plusOne: rsvp.plusOne,
        dietaryRestrictions: rsvp.dietaryRestrictions,
        submittedAt: rsvp.submittedAt,
      },
    });
    return this.toDomain(record);
  }

  async update(rsvp: RSVP): Promise<RSVP> {
    const record = await prisma.rSVP.update({
      where: { id: rsvp.id },
      data: { status: rsvp.status, updatedAt: new Date() },
    });
    return this.toDomain(record);
  }
}

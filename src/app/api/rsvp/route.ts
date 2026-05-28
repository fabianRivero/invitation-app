import { NextResponse } from 'next/server';
import { checkRateLimit } from '@/shared/middleware/rate-limiter';
import { submitRSVP } from '@/modules/guests/application/use-cases/submit-rsvp';
import { PrismaRSVPRepository } from '@/modules/guests/infrastructure/prisma-rsvp-repository';

const GUEST_CAP_DEFAULT = 200;

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for') ?? 'anonymous';

  // Rate limit: 10 requests per 10 minutes per IP
  const { allowed } = checkRateLimit(ip, 10, 600_000);
  if (!allowed) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { invitationId, guestName, status } = body ?? {};
  if (!invitationId || !guestName || !status) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const repo = new PrismaRSVPRepository();

  try {
    const rsvp = await submitRSVP(repo, {
      invitationId,
      guestName,
      status,
      guestCap: GUEST_CAP_DEFAULT,
      plusOne: body.plusOne,
      dietaryRestrictions: body.dietaryRestrictions,
    });
    return NextResponse.json({ id: rsvp.id, status: rsvp.status }, { status: 201 });
  } catch (error: any) {
    if (error.message === 'Guest cap reached') {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { prisma } from '@/shared/prisma/client';

vi.mock('@/shared/prisma/client', () => ({
  prisma: {
    rSVP: {
      count: vi.fn(),
      create: vi.fn(),
    }
  }
}));

describe('RSVP Route Handler', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return 400 if required fields are missing', async () => {
    const { POST } = await import('./route');
    const req = new Request('http://localhost/api/rsvp', {
      method: 'POST',
      body: JSON.stringify({}),
      headers: { 'content-type': 'application/json', 'x-forwarded-for': '127.0.0.1' },
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it('should return 429 if rate limit is exceeded', async () => {
    const { POST } = await import('./route');
    const ip = '10.0.0.99';
    // Exhaust rate limit
    for (let i = 0; i < 10; i++) {
      await POST(new Request('http://localhost/api/rsvp', {
        method: 'POST',
        body: JSON.stringify({}),
        headers: { 'content-type': 'application/json', 'x-forwarded-for': ip },
      }));
    }
    const res = await POST(new Request('http://localhost/api/rsvp', {
      method: 'POST',
      body: JSON.stringify({}),
      headers: { 'content-type': 'application/json', 'x-forwarded-for': ip },
    }));
    expect(res.status).toBe(429);
  });

  it('should save a valid RSVP and return 201 (4.7)', async () => {
    const { POST } = await import('./route');
    vi.mocked(prisma.rSVP.count).mockResolvedValue(10);
    vi.mocked(prisma.rSVP.create).mockResolvedValue({
      id: 'rsvp-1',
      invitationId: 'inv-123',
      guestName: 'Jane Smith',
      status: 'confirmed',
      plusOne: false,
      dietaryRestrictions: null,
      submittedAt: new Date(),
    } as any);

    const req = new Request('http://localhost/api/rsvp', {
      method: 'POST',
      body: JSON.stringify({
        invitationId: 'inv-123',
        guestName: 'Jane Smith',
        status: 'confirmed',
      }),
      headers: { 'content-type': 'application/json', 'x-forwarded-for': '127.0.0.2' },
    });
    const res = await POST(req);
    expect(res.status).toBe(201);
    const json = await res.json();
    expect(json.id).toBe('rsvp-1');
    expect(json.status).toBe('confirmed');
    expect(prisma.rSVP.create).toHaveBeenCalled();
  });

  it('should return 409 if guest cap is reached (4.7)', async () => {
    const { POST } = await import('./route');
    vi.mocked(prisma.rSVP.count).mockResolvedValue(200); // 200/200 cap reached

    const req = new Request('http://localhost/api/rsvp', {
      method: 'POST',
      body: JSON.stringify({
        invitationId: 'inv-123',
        guestName: 'Late Guest',
        status: 'confirmed',
      }),
      headers: { 'content-type': 'application/json', 'x-forwarded-for': '127.0.0.3' },
    });
    const res = await POST(req);
    expect(res.status).toBe(409);
    const json = await res.json();
    expect(json.error).toBe('Guest cap reached');
    expect(prisma.rSVP.create).not.toHaveBeenCalled();
  });
});

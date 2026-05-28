import { describe, it, expect, vi } from 'vitest';

// Test the RSVP route handler logic in isolation (no Next.js runtime)
describe('RSVP Route Handler', () => {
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
});

import { describe, it, expect, vi } from 'vitest';
import { registerUseCase } from '../modules/users/application/use-cases/register';
import { loginUseCase } from '../modules/users/application/use-cases/login';
import { createEvent } from '../modules/events/application/use-cases/create-event';
import { publishEvent } from '../modules/events/application/use-cases/publish-event';
import { createInvitation } from '../modules/invitations/application/use-cases/create-invitation';
import { publishInvitation } from '../modules/invitations/application/use-cases/publish-invitation';
import { submitRSVP } from '../modules/guests/application/use-cases/submit-rsvp';
import { getRSVPStats } from '../modules/guests/application/use-cases/get-rsvp-stats';

describe('Modular Monolith Simulated E2E User Flow (4.8)', () => {
  it('should execute full flow: register -> login -> create event -> publish invitation -> RSVP as guest -> view dashboard stats', async () => {
    // 1. Setup Mock Repositories in Memory
    const db = {
      users: new Map<string, any>(),
      events: new Map<string, any>(),
      invitations: new Map<string, any>(),
      rsvps: new Map<string, any>(),
      subscriptions: new Map<string, string>(),
    };

    const userRepo: any = {
      findById: async (id: string) => db.users.get(id) || null,
      findByEmail: async (email: string) => {
        return Array.from(db.users.values()).find(u => u.email === email) || null;
      },
      create: async (user: any) => {
        const id = user.id || crypto.randomUUID();
        const newUser = { ...user, id };
        db.users.set(id, newUser);
        return newUser;
      },
      updateSubscription: async (userId: string, tier: string) => {
        db.subscriptions.set(userId, tier);
      },
    };

    const eventRepo: any = {
      findById: async (id: string) => db.events.get(id) || null,
      findByUserId: async (userId: string) => {
        return Array.from(db.events.values()).filter(e => e.userId === userId);
      },
      findBySlug: async (slug: string) => {
        return Array.from(db.events.values()).find(e => e.slug === slug) || null;
      },
      create: async (event: any) => {
        db.events.set(event.id, event);
        return event;
      },
      update: async (event: any) => {
        db.events.set(event.id, event);
        return event;
      },
      delete: async (id: string) => {
        db.events.delete(id);
      },
    };

    const invitationRepo: any = {
      findById: async (id: string) => db.invitations.get(id) || null,
      findByEventId: async (eventId: string) => {
        return Array.from(db.invitations.values()).find(i => i.eventId === eventId) || null;
      },
      findBySlug: async (slug: string) => {
        return Array.from(db.invitations.values()).find(i => i.slug === slug) || null;
      },
      create: async (invitation: any) => {
        db.invitations.set(invitation.id, invitation);
        return invitation;
      },
      update: async (invitation: any) => {
        db.invitations.set(invitation.id, invitation);
        return invitation;
      },
    };

    const rsvpRepo: any = {
      findById: async (id: string) => db.rsvps.get(id) || null,
      findByInvitationId: async (invitationId: string) => {
        return Array.from(db.rsvps.values()).filter(r => r.invitationId === invitationId);
      },
      countByInvitationId: async (invitationId: string) => {
        return Array.from(db.rsvps.values()).filter(r => r.invitationId === invitationId && r.status === 'confirmed').length;
      },
      create: async (rsvp: any) => {
        db.rsvps.set(rsvp.id, rsvp);
        return rsvp;
      },
      update: async (rsvp: any) => {
        db.rsvps.set(rsvp.id, rsvp);
        return rsvp;
      },
    };

    // --- EXECUTION OF THE USER JOURNEY ---

    // Step 1: Register User
    const registeredUser = await registerUseCase(userRepo, {
      name: 'Fabian',
      email: 'fabian@example.com',
      password: 'mypassword',
    });
    expect(registeredUser.email).toBe('fabian@example.com');
    expect(db.subscriptions.get(registeredUser.id)).toBe('free');

    // Step 2: Log in
    const loggedInUser = await loginUseCase(userRepo, {
      email: 'fabian@example.com',
      password: 'mypassword',
    });
    expect(loggedInUser).not.toBeNull();
    expect(loggedInUser?.id).toBe(registeredUser.id);

    // Step 3: Create Event
    const event = await createEvent(eventRepo, loggedInUser!.id, 'wedding', 'My Golden Wedding');
    expect(event.title).toBe('My Golden Wedding');
    expect(event.status).toBe('draft');
    expect(event.slug).toMatch(/^wedding-[a-z0-9]{6}$/);

    // Step 4: Publish Event
    const publishedEvent = await publishEvent(eventRepo, event.id);
    expect(publishedEvent.status).toBe('published');

    // Step 5: Create Invitation for the event
    const invitation = await createInvitation(invitationRepo, publishedEvent.id, 'template-wedding');
    expect(invitation.eventId).toBe(publishedEvent.id);
    expect(invitation.status).toBe('draft');

    // Step 6: Publish Invitation
    const publishedInvitation = await publishInvitation(invitationRepo, invitation.id);
    expect(publishedInvitation.status).toBe('published');

    // Step 7: RSVP as Guests
    const guest1 = await submitRSVP(rsvpRepo, {
      invitationId: publishedInvitation.id,
      guestName: 'Marta Gomez',
      status: 'confirmed',
      guestCap: 10,
    });
    const guest2 = await submitRSVP(rsvpRepo, {
      invitationId: publishedInvitation.id,
      guestName: 'Carlos Perez',
      status: 'declined',
      guestCap: 10,
    });
    expect(guest1.status).toBe('confirmed');
    expect(guest2.status).toBe('declined');

    // Step 8: View Dashboard RSVP Stats
    const stats = await getRSVPStats(rsvpRepo, publishedInvitation.id);
    expect(stats.confirmed).toBe(1);
    expect(stats.declined).toBe(1);
    expect(stats.total).toBe(2);
  });
});

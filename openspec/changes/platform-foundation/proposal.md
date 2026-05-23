# Proposal: Platform Foundation

## Intent

Build the v1 foundation for a web invitation platform — personalized, shareable, SEO-optimized event invitations with RSVP tracking. Establishes modular monolith architecture, auth, and the core invitation flow end-to-end.

## Scope

### In Scope
- Next.js 15 App Router project scaffold with modular monolith structure
- `users` module: Auth.js v5 (email/password + Google OAuth), organizer profiles, free/pro tiers
- `events` module: CRUD, event types, status lifecycle (draft → published → archived)
- `invitations` module: 3 pre-built SSR templates (wedding, birthday, quinceañera), form-based editor, public page at `/i/[slug]`
- `guests` module: RSVP form (anonymous), polling-based organizer dashboard
- `media` module: Cloudinary integration for invitation photos
- Prisma + PostgreSQL data layer with Clean Architecture per module
- Rate limiting on public RSVP endpoints

### Out of Scope
- Drag-and-drop visual editor (v2)
- Event planning module (future phase)
- Payment/billing integration
- Email delivery (transactional) — adapter stubbed only
- SSE/WebSocket real-time — polling only for v1
- Template marketplace

## Capabilities

### New Capabilities
- `user-auth`: Registration, login (email + Google OAuth), session management, subscription tier enforcement
- `event-management`: Create/edit/delete events, event types, status lifecycle
- `invitation-builder`: Template selection, form-based customization, preview, publish to public slug
- `invitation-display`: SSR public page at `/i/[slug]`, SEO metadata, responsive design
- `guest-rsvp`: Anonymous RSVP form, +1 support, dietary restrictions
- `rsvp-dashboard`: Organizer view of RSVP stats (confirmed/pending/declined), polling refresh
- `media-upload`: Photo upload to Cloudinary, optimization, CDN delivery

### Modified Capabilities
None — greenfield project.

## Approach

Modular monolith with Screaming Architecture. Each module (`src/modules/{name}/`) contains `domain/`, `application/`, `infrastructure/`, `presentation/` layers. Domain has zero external deps. Presentation is the only layer that imports Next.js. Cross-module communication via explicit ports (interfaces) — no direct imports between module internals.

## Affected Areas

| Area | Impact | Description |
|---|---|---|
| `src/modules/users/` | New | Auth, profiles, subscriptions |
| `src/modules/events/` | New | Event CRUD, types, lifecycle |
| `src/modules/invitations/` | New | Templates, editor, public pages |
| `src/modules/guests/` | New | RSVP form, dashboard |
| `src/modules/media/` | New | Cloudinary adapter |
| `src/shared/` | New | Shared infra (Prisma client, middleware, config) |
| `prisma/schema.prisma` | New | Full data model |
| `app/` | New | Next.js routes, layouts, pages |

## Risks

| Risk | Likelihood | Mitigation |
|---|---|---|
| Template editor scope creep | High | Strict form-based only; defer visual editor to v2 |
| RSVP spam on public pages | Medium | Rate limiting + honeypot field; reCAPTCHA as fallback |
| Slug collision | Low | Unique constraint + human-readable pattern generator |
| Module boundary erosion | Medium | Lint rules preventing cross-module domain imports |

## Rollback Plan

Greenfield project — rollback is `git revert` to empty state. Each module is independently removable due to explicit boundaries.

## Dependencies

- Next.js 15, Auth.js v5, Prisma, PostgreSQL (local Docker), Cloudinary account

## Success Criteria

- [ ] Organizer can register, login, create an event, customize invitation, and publish
- [ ] Public invitation page at `/i/[slug]` is SSR with proper SEO meta tags
- [ ] Guest can RSVP anonymously via the public page
- [ ] Organizer sees live RSVP stats on dashboard
- [ ] All modules follow Clean Architecture (domain has zero external imports)
- [ ] Vitest unit tests pass, `tsc --noEmit` clean, `next build` succeeds

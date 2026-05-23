# Exploration: platform-foundation

**Project**: invitaciones
**Date**: 2026-05-23
**Topic**: Full platform domain analysis — web invitation platform for events

---

## Current State

Greenfield project. No existing code. Context comes from product conversations:
- Platform for personalized web invitations (weddings, birthdays, quinceañeras, graduations)
- Future expansion: integrated event planning system
- SEO is critical — invitation pages are shared publicly via links (WhatsApp, social)
- Single organizer per event (no collab in v1)
- Stack decided: Next.js 15 App Router + TypeScript + Prisma + PostgreSQL

---

## Affected Areas (planned modules)

| Module | Scope | SEO impact | Complexity |
|---|---|---|---|
| `invitations` | Core — templates, editor, publish, public URL | ✅ Critical (SSR) | High |
| `events` | Container for invitation metadata | Indirect | Low |
| `guests` | RSVP tracking, guest list | ❌ None (auth-gated) | Medium |
| `media` | Photo/music upload and optimization | Indirect | Medium |
| `users` | Auth, organizer accounts, subscriptions | ❌ None | Low |
| `planning` | Future — tasks, vendors, budget | ❌ None | High (future) |

---

## Domain Analysis

### Invitations module (core)

This is the product's heart. Three sub-domains:

1. **Template system**: pre-designed layouts per event type
2. **Editor**: organizer customizes a template (text, colors, photos, music)
3. **Published page**: public, SSR, shareable via slug

Key constraint: the published invitation page at `/i/[slug]` MUST be server-rendered for SEO. Next.js App Router Server Components handle this natively.

### Events module

Simple container. An event has:
- Type (wedding, birthday, quinceañera, graduation, corporate)
- Date, time, venue, dress code
- Status (draft → published → archived)
- One invitation (1:1 in v1, potentially 1:N for reminders later)

### Guests module

Two roles:
- **Organizer** views dashboard: how many confirmed, pending, declined
- **Guest** opens invitation link → RSVP form (name, attendance, +1, dietary restrictions)

RSVP data is private (organizer-only). No SSR needed here.

### Users module

- Auth.js v5: email/password + Google OAuth (minimum)
- Organizer profile
- Subscription tiers: free (1 active event), pro (unlimited)
- No guest accounts needed — RSVP is anonymous by default

---

## Approaches

### 1. Template System

**Option A — Pre-built React components per template**
- Pros: Fast to build, easy to test, performant SSR, type-safe props
- Cons: Adding new templates requires code deploy; less flexible for user customization
- Effort: Low

**Option B — JSON schema-driven templates (renderer + schema)**
- Pros: Templates configurable without deploys; more flexible; extensible to marketplace
- Cons: Complex renderer; harder to type-safe; more upfront investment
- Effort: High

**Recommendation**: Start with **Option A**. Ship 5-10 pre-built templates as React components. Design the template props interface cleanly so Option B is a natural refactor later when the template library grows.

---

### 2. Real-time RSVP updates (organizer dashboard)

**Option A — Polling (fetch every N seconds)**
- Pros: Zero infra overhead, works on Vercel serverless, simple
- Cons: Not truly real-time; feels dated at scale
- Effort: Low

**Option B — Server-Sent Events (SSE)**
- Pros: True real-time push; still works on Vercel with streaming
- Cons: More complexity; connection management; not needed at low volume
- Effort: Medium

**Option C — WebSockets (e.g. Pusher, Ably, or self-hosted)**
- Pros: Bi-directional; industry standard for real-time
- Cons: Adds external dependency; cost at scale; overkill for v1
- Effort: High

**Recommendation**: **Option A** for v1. Implement polling with a clean `useRSVPStream` hook interface so swapping to SSE later is a one-file change.

---

### 3. Media storage

**Option A — Cloudinary**
- Pros: Built-in transformations (resize, compress, format); generous free tier; CDN included; Next.js integration mature
- Cons: Vendor lock-in; cost at scale
- Effort: Low

**Option B — AWS S3 + CloudFront**
- Pros: Cheaper at scale; more control
- Cons: More infra setup; no built-in image transformations (need Lambda@Edge or similar)
- Effort: Medium

**Recommendation**: **Cloudinary** for v1. At the scale of a new product, the DX advantage is worth the vendor dependency. S3 can be added later for raw storage.

---

### 4. Architecture — Module internal structure

All modules follow Clean Architecture:

```
src/modules/{module}/
├── domain/           # Entities, Value Objects, Domain Events, Repository interfaces
├── application/      # Use Cases (one file = one use case), DTOs
├── infrastructure/   # Prisma repos, Cloudinary adapter, email adapter
└── presentation/     # Next.js Server Components, API Route Handlers, Server Actions
```

The `presentation/` layer is the only one allowed to import Next.js types.
The `domain/` layer has ZERO external dependencies.

---

## Risks

- **Template editor complexity**: A visual drag-and-drop editor is a product on its own. For v1, consider a simpler form-based customization (change text, photo, color palette) instead of a full canvas editor.
- **RSVP spam**: Public invitation pages mean public RSVP forms. Need rate limiting and optionally reCAPTCHA.
- **Subscription enforcement**: Free tier (1 event) logic must be enforced server-side, not client-side. Use middleware or Server Action guards.
- **Slug collisions**: Public slugs must be unique and human-readable. Consider `event-type-random-adjective-noun` pattern over UUID.
- **Planning module coupling**: Future planning module must NOT bleed into the invitations module. Design the module boundary from day one via explicit ports (interfaces).
- **Email delivery**: RSVP confirmations and reminders need a transactional email provider (Resend or Postmark). Not in scope for v1 but the infrastructure adapter should be stubbed.

---

## Recommendation

Build the platform in this order:

1. **`users` module** — auth foundation everything else depends on
2. **`events` module** — simple container, enables testing the full create flow
3. **`invitations` module** — core value, start with 3 pre-built templates
4. **`guests` module** — RSVP system, polling-based dashboard
5. **`media` module** — Cloudinary integration, photo upload to invitation
6. **`planning` module** — future phase, isolated from day 1

## Ready for Proposal

**Yes.** Domain is well-understood. Key decisions made:
- Pre-built React templates (Option A) over JSON schema
- Polling for RSVP v1
- Cloudinary for media
- Clean Architecture per module, strict boundary enforcement

Orchestrator can proceed to `sdd-propose` with: full-stack Next.js platform, 5-module modular monolith, SSR for public pages, Cloudinary + Auth.js + Prisma.

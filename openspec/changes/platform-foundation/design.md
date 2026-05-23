# Design: Platform Foundation

## Technical Approach

Modular monolith using Next.js 15 App Router. Each business module lives under `src/modules/{name}/` with Clean Architecture layers. Next.js `app/` routes compose module presentation layers. Cross-module communication happens via explicit port interfaces — never direct imports between module internals.

## Architecture Decisions

### Decision: Module boundary enforcement

| Option | Tradeoff | Decision |
|---|---|---|
| Barrel exports + lint rules | Simple, works with ESLint `no-restricted-imports` | ✅ Chosen |
| Nx-style workspace constraints | Powerful but adds tooling dependency | Rejected |
| Separate npm packages per module | Maximum isolation, excessive ceremony for v1 | Rejected |

**Rationale**: Each module exports ONLY through `src/modules/{name}/index.ts`. ESLint rule blocks imports from `src/modules/X/domain` by other modules. Keeps it simple, enforceable, and refactorable.

### Decision: Server Actions vs API Routes

| Option | Tradeoff | Decision |
|---|---|---|
| Server Actions for mutations | Less boilerplate, co-located, type-safe | ✅ Primary |
| API Routes for external/public endpoints | Necessary for RSVP (public form POST) | ✅ For public endpoints |
| API Routes only | More REST-like but verbose for internal mutations | Rejected |

**Rationale**: Server Actions for authenticated organizer flows (create event, edit invitation). API Route Handler for public RSVP endpoint (`POST /api/rsvp`) — needs rate limiting middleware.

### Decision: Template architecture

| Option | Tradeoff | Decision |
|---|---|---|
| React components with typed props interface | Fast to ship, SSR-native, testable | ✅ Chosen |
| JSON schema + dynamic renderer | Flexible but complex, harder to type | Deferred to v2 |

**Rationale**: `InvitationTemplate` interface defines the contract. Each template is a Server Component receiving `InvitationData` props. Adding templates = adding a component + registering in the template registry.

## Data Flow

```
                    ┌─────────────────────────────────────────┐
                    │              Next.js App                │
                    │                                         │
  Organizer ──→  /dashboard/* ──→ Server Actions ──→ Use Cases ──→ Prisma ──→ PostgreSQL
                    │                                         │
    Guest  ──→  /i/[slug]    ──→ Server Component ──→ Use Case ──→ Prisma ──→ PostgreSQL
                    │                    │                     │
    Guest  ──→  POST /api/rsvp ──→ Rate Limiter ──→ Use Case ──→ Prisma
                    │                                         │
  Media    ──→  Server Action ──→ Use Case ──→ Cloudinary Adapter ──→ Cloudinary
                    └─────────────────────────────────────────┘
```

## File Changes

| File | Action | Description |
|---|---|---|
| `src/modules/users/domain/entities/` | Create | `User`, `Subscription` entities |
| `src/modules/users/application/use-cases/` | Create | `register`, `login`, `get-profile` |
| `src/modules/users/infrastructure/` | Create | Prisma repo, Auth.js adapter |
| `src/modules/users/presentation/` | Create | Server Actions, auth middleware |
| `src/modules/events/domain/entities/` | Create | `Event`, `EventType` value object |
| `src/modules/events/application/use-cases/` | Create | `create-event`, `update-event`, `publish-event` |
| `src/modules/events/infrastructure/` | Create | Prisma repo |
| `src/modules/invitations/domain/` | Create | `Invitation`, `Template` entities, `InvitationData` VO |
| `src/modules/invitations/application/` | Create | `create-invitation`, `publish-invitation`, `get-public-invitation` |
| `src/modules/invitations/infrastructure/` | Create | Prisma repo, template registry |
| `src/modules/invitations/presentation/templates/` | Create | `wedding.tsx`, `birthday.tsx`, `quinceanera.tsx` |
| `src/modules/guests/domain/` | Create | `Guest`, `RSVP`, `RSVPStatus` |
| `src/modules/guests/application/` | Create | `submit-rsvp`, `get-rsvp-stats` |
| `src/modules/guests/infrastructure/` | Create | Prisma repo, rate limiter |
| `src/modules/media/domain/` | Create | `MediaAsset` entity, `MediaRepository` port |
| `src/modules/media/infrastructure/` | Create | Cloudinary adapter |
| `src/shared/prisma/` | Create | Prisma client singleton, schema |
| `src/shared/middleware/` | Create | Auth guard, rate limiter |
| `prisma/schema.prisma` | Create | Full data model |
| `app/(auth)/` | Create | Login, register pages |
| `app/(dashboard)/` | Create | Organizer dashboard, event management |
| `app/i/[slug]/` | Create | Public invitation page (SSR) |
| `app/api/rsvp/` | Create | Public RSVP API endpoint |

## Interfaces / Contracts

```typescript
// src/modules/invitations/domain/ports/template-registry.ts
interface TemplateRegistry {
  get(id: TemplateId): InvitationTemplate | undefined;
  list(eventType?: EventType): InvitationTemplate[];
}

// src/modules/invitations/domain/entities/invitation-template.ts
interface InvitationTemplate {
  id: TemplateId;
  name: string;
  eventTypes: EventType[];
  component: ComponentType<InvitationData>;
  thumbnail: string;
}

// src/modules/invitations/domain/value-objects/invitation-data.ts
interface InvitationData {
  event: { title: string; date: Date; time: string; venue: string; dressCode?: string };
  hosts: { names: string[]; message: string };
  style: { primaryColor: string; secondaryColor: string; fontFamily: string };
  media: { heroImage?: string; galleryImages: string[]; backgroundMusic?: string };
  rsvp: { enabled: boolean; deadline?: Date; allowPlusOne: boolean; askDietary: boolean };
  slug: string;
}

// src/modules/guests/domain/entities/rsvp.ts
interface RSVP {
  id: string;
  invitationId: string;
  guestName: string;
  status: 'confirmed' | 'declined' | 'pending';
  plusOne: boolean;
  dietaryRestrictions?: string;
  submittedAt: Date;
}

// Cross-module port — events → invitations boundary
// src/modules/events/domain/ports/invitation-port.ts
interface InvitationPort {
  createForEvent(eventId: string, templateId: TemplateId): Promise<Invitation>;
  getByEventId(eventId: string): Promise<Invitation | null>;
}
```

## Testing Strategy

| Layer | What to Test | Approach |
|---|---|---|
| Unit | Domain entities, value objects, use cases | Vitest, mock repos via ports |
| Unit | Template components render correctly | Vitest + React Testing Library |
| Integration | Use cases with Prisma (real DB) | Vitest + test DB container |
| Integration | Server Actions return correct responses | Next.js test utilities |
| E2E | Full flow: register → create event → publish → RSVP | Playwright |

## Migration / Rollout

No migration required — greenfield project. Initial `prisma db push` creates the schema.

## Resolved Questions

- [x] **Slug pattern**: `event-type-random` (e.g., `wedding-a8f3c2`, `quinceanera-7k3m9b`). Format: `{eventType}-{6-char-alphanumeric}`.
- [x] **Free tier model**: Feature-gated + guest cap. Free tier gets basic templates, limited customization (no music, limited color palette), and a guest cap (e.g., 50 guests). Pro unlocks all templates, full customization, unlimited guests, and future features (planning module).

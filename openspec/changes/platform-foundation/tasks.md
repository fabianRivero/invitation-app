# Tasks: Platform Foundation

## Review Workload Forecast

| Field | Value |
|---|---|
| Estimated changed lines | 2,500 – 4,000 |
| 400-line budget risk | High |
| Chained PRs recommended | Yes |
| Suggested split | PR 1 → PR 2 → PR 3 → PR 4 → PR 5 |
| Delivery strategy | ask-on-risk |
| Chain strategy | feature-branch-chain |

Decision needed before apply: No
Chained PRs recommended: Yes
Chain strategy: feature-branch-chain
400-line budget risk: High

### Suggested Work Units

| Unit | Goal | Branch | Base | PR targets |
|---|---|---|---|---|
| 1 | Scaffold + infra + Prisma + user-auth | `feat/platform-foundation` | `main` | tracker branch |
| 2 | event-management | `feat/pf-event-management` | `feat/platform-foundation` | PR → PR 1 branch |
| 3 | invitation-builder + invitation-display | `feat/pf-invitations` | `feat/pf-event-management` | PR → PR 2 branch |
| 4 | guest-rsvp + rsvp-dashboard | `feat/pf-guests` | `feat/pf-invitations` | PR → PR 3 branch |
| 5 | media-upload (Cloudinary) | `feat/pf-media` | `feat/pf-invitations` | PR → PR 3 branch |

> **Tracker branch**: `feat/platform-foundation` is the integration branch. Only this branch merges to `main` at the end. Each child PR targets its immediate parent branch so diffs stay focused.

---

## Phase 1: Foundation & Infrastructure

- [x] 1.1 Scaffold Next.js 15 project with TypeScript, ESLint, Prettier, and module boundary lint rules (`no-restricted-imports`)
- [x] 1.2 Create `prisma/schema.prisma` with models: `User`, `Subscription`, `Event`, `Invitation`, `Guest`, `RSVP`, `MediaAsset`
- [x] 1.3 Create `src/shared/prisma/client.ts` — singleton Prisma client
- [x] 1.4 Create `src/shared/middleware/auth-guard.ts` — protect dashboard routes via Auth.js session check
- [x] 1.5 Create `src/shared/middleware/rate-limiter.ts` — IP-based rate limiter for public endpoints
- [x] 1.6 Create `src/modules/users/domain/entities/user.ts` and `subscription.ts`
- [x] 1.7 Create `src/modules/users/domain/ports/user-repository.ts` interface
- [x] 1.8 Create `src/modules/users/infrastructure/prisma-user-repository.ts`
- [x] 1.9 Create `src/modules/users/infrastructure/authjs-adapter.ts` — Auth.js v5 Prisma adapter config
- [x] 1.10 Create `src/modules/users/application/use-cases/register.ts` and `login.ts`
- [x] 1.11 Create `src/modules/users/presentation/actions/auth-actions.ts` — Server Actions for register/login
- [x] 1.12 Create `app/(auth)/login/page.tsx` and `app/(auth)/register/page.tsx`
- [x] 1.13 Create `src/modules/users/index.ts` — public barrel export

## Phase 2: Event & Invitation Core

- [ ] 2.1 Create `src/modules/events/domain/entities/event.ts` with lifecycle validation (`draft → published → archived`)
- [ ] 2.2 Create `src/modules/events/domain/value-objects/event-type.ts` and `slug.ts` (slug generator: `{type}-{6-char-random}`)
- [ ] 2.3 Create `src/modules/events/domain/ports/event-repository.ts` interface
- [ ] 2.4 Create `src/modules/events/infrastructure/prisma-event-repository.ts`
- [ ] 2.5 Create use cases: `create-event.ts`, `update-event.ts`, `publish-event.ts`, `archive-event.ts`, `delete-event.ts`
- [ ] 2.6 Create `src/modules/events/presentation/actions/event-actions.ts` — Server Actions
- [ ] 2.7 Create `app/(dashboard)/events/page.tsx` (list) and `app/(dashboard)/events/[id]/page.tsx` (detail)
- [ ] 2.8 Create `src/modules/invitations/domain/entities/invitation.ts`, `invitation-template.ts`
- [ ] 2.9 Create `src/modules/invitations/domain/value-objects/invitation-data.ts` (typed per `design.md` interface)
- [ ] 2.10 Create `src/modules/invitations/domain/ports/template-registry.ts` interface
- [ ] 2.11 Create `src/modules/invitations/infrastructure/in-memory-template-registry.ts` with 3 templates registered
- [ ] 2.12 Create `src/modules/invitations/presentation/templates/wedding.tsx`, `birthday.tsx`, `quinceanera.tsx`
- [ ] 2.13 Create use cases: `create-invitation.ts`, `publish-invitation.ts`, `get-public-invitation.ts`
- [ ] 2.14 Create `app/i/[slug]/page.tsx` — SSR public page with `generateMetadata()` for OG tags (returns 404/410 on invalid status)
- [ ] 2.15 Create `app/(dashboard)/events/[id]/invitation/page.tsx` — invitation builder UI

## Phase 3: Guests & Media

- [ ] 3.1 Create `src/modules/guests/domain/entities/rsvp.ts` and `guest.ts`
- [ ] 3.2 Create `src/modules/guests/domain/ports/rsvp-repository.ts` interface
- [ ] 3.3 Create `src/modules/guests/infrastructure/prisma-rsvp-repository.ts`
- [ ] 3.4 Create use cases: `submit-rsvp.ts` (enforce guest cap, tier check) and `get-rsvp-stats.ts`
- [ ] 3.5 Create `app/api/rsvp/route.ts` — public POST endpoint with rate limiter middleware
- [ ] 3.6 Create `app/(dashboard)/events/[id]/guests/page.tsx` — RSVP dashboard with polling + CSV export
- [ ] 3.7 Create `src/modules/media/domain/entities/media-asset.ts` and `media-repository.ts` port
- [ ] 3.8 Create `src/modules/media/infrastructure/cloudinary-adapter.ts` — upload, optimize (WebP 1200px), delete
- [ ] 3.9 Create `src/modules/media/application/use-cases/upload-image.ts` and `delete-image.ts`
- [ ] 3.10 Create `src/modules/media/presentation/actions/media-actions.ts` — Server Action for upload/delete

## Phase 4: Testing

- [ ] 4.1 Unit: test `User` entity — registration validation, password hashing rules
- [ ] 4.2 Unit: test `Event` entity — lifecycle transitions (invalid transitions throw), slug uniqueness
- [ ] 4.3 Unit: test `submit-rsvp` use case — guest cap enforcement, rate limit edge cases
- [ ] 4.4 Unit: test `InvitationData` value object — required fields validation
- [ ] 4.5 Unit: test template components render correctly with `@testing-library/react` (wedding, birthday, quinceanera)
- [ ] 4.6 Integration: test `create-event` use case against test DB (slug collision retry)
- [ ] 4.7 Integration: test `POST /api/rsvp` — valid RSVP saved, cap enforced, rate limit returns 429
- [ ] 4.8 E2E (Playwright): full flow — register → login → create event → publish invitation → RSVP as guest → view dashboard stats

## Phase 5: Cleanup & Verification

- [ ] 5.1 Run `tsc --noEmit` — fix all type errors
- [ ] 5.2 Run `eslint .` — fix all lint errors including module boundary violations
- [ ] 5.3 Run `next build` — confirm production build succeeds
- [ ] 5.4 Verify `app/i/[slug]` page source includes OG meta tags (manual check or Playwright assertion)
- [ ] 5.5 Stub email adapter: create `src/modules/users/infrastructure/email-adapter.stub.ts` with no-op implementation

# invitation-display Specification

## Purpose

Serves the public, server-side rendered invitation page at `/i/[slug]` with proper SEO metadata.

## Requirements

### Requirement: SSR public page

The system MUST render the invitation page server-side on every request.
The page MUST include: Open Graph tags, canonical URL, and page title derived from event data.
The page MUST be accessible without authentication.

#### Scenario: Valid published invitation

- GIVEN a published invitation at slug `wedding-a8f3c2`
- WHEN any visitor navigates to `/i/wedding-a8f3c2`
- THEN the full invitation is rendered server-side with event details and SEO metadata

#### Scenario: Unpublished invitation returns 404

- GIVEN a draft invitation with slug `birthday-x9k2m1`
- WHEN a visitor navigates to `/i/birthday-x9k2m1`
- THEN the system returns HTTP 404

#### Scenario: Archived invitation returns 410

- GIVEN an archived invitation
- WHEN a visitor navigates to its public URL
- THEN the system returns HTTP 410 Gone with a message that the event has ended

---

### Requirement: SEO metadata

The page MUST set `<title>` as `{event title} — {host names}`.
The page MUST include `og:title`, `og:description`, `og:image` (hero image or template default), and `og:url`.
The page SHOULD include `twitter:card` meta tags.

#### Scenario: OG image from hero photo

- GIVEN an invitation with a hero image uploaded
- WHEN the page is rendered
- THEN `og:image` points to the Cloudinary-optimized URL of the hero image

#### Scenario: OG image fallback

- GIVEN an invitation with no hero image
- WHEN the page is rendered
- THEN `og:image` points to the template's default thumbnail image

---

### Requirement: Responsive design

The invitation page MUST be fully usable on mobile (320px+), tablet, and desktop viewports.
Interactive RSVP form MUST be accessible and operable on touch devices.

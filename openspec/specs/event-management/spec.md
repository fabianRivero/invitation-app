# event-management Specification

## Purpose

Handles creation, editing, deletion, and lifecycle management of events by organizers.

## Requirements

### Requirement: Create event

The system MUST allow an authenticated organizer to create an event.
An event MUST have: title, type, date, time, and venue.
An event MUST be created in `draft` status.
The system MUST generate a unique slug following the `{eventType}-{6-char-alphanumeric}` pattern.
Slug MUST be unique across all events — collisions MUST be retried automatically.

#### Scenario: Successful event creation

- GIVEN an authenticated organizer
- WHEN they submit a valid event (title, type, date, time, venue)
- THEN an event is created with `draft` status and a unique slug
- AND the organizer is redirected to the invitation builder for that event

#### Scenario: Slug collision retry

- GIVEN a slug `wedding-a8f3c2` already exists
- WHEN a new event would generate the same slug
- THEN the system regenerates a new slug automatically without user intervention

---

### Requirement: Edit event

The system MUST allow organizers to edit event details while in `draft` or `published` status.
The system MUST NOT allow editing events in `archived` status.

#### Scenario: Edit published event

- GIVEN an event in `published` status
- WHEN the organizer updates the venue field
- THEN the change is saved and immediately reflected on the public invitation page

#### Scenario: Edit archived event blocked

- GIVEN an event in `archived` status
- WHEN the organizer attempts to edit
- THEN the system returns an error and makes no changes

---

### Requirement: Event lifecycle

Events MUST follow the lifecycle: `draft` → `published` → `archived`.
Lifecycle transitions MUST be unidirectional — published events MUST NOT return to draft.
Organizers MAY archive a published event at any time.

#### Scenario: Publish event

- GIVEN an event in `draft` status with an invitation attached
- WHEN the organizer publishes
- THEN status changes to `published` and the public URL becomes active

#### Scenario: Archive event

- GIVEN an event in `published` status
- WHEN the organizer archives it
- THEN status changes to `archived` and the public URL returns 410 Gone

---

### Requirement: Delete event

The system MUST allow organizers to delete events in `draft` status only.
Published or archived events MUST NOT be deletable — they MAY only be archived.

#### Scenario: Delete draft

- GIVEN an event in `draft` status
- WHEN the organizer deletes it
- THEN the event and its invitation are permanently removed

#### Scenario: Delete published event blocked

- GIVEN an event in `published` status
- WHEN the organizer attempts to delete
- THEN the system returns an error and suggests archiving instead

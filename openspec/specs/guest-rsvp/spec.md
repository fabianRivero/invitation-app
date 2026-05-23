# guest-rsvp Specification

## Purpose

Provides an anonymous RSVP form on the public invitation page for guests to confirm or decline attendance.

## Requirements

### Requirement: RSVP submission

The system MUST allow any visitor to submit an RSVP without authentication.
The RSVP form MUST collect: guest name, attendance status (confirmed/declined), and optionally +1 and dietary restrictions.
+1 and dietary fields MUST only be shown when enabled by the organizer in invitation settings.
The system MUST enforce the free-tier guest cap (50 confirmed RSVPs) server-side.
The system MUST apply rate limiting to prevent spam submissions.

#### Scenario: Successful RSVP — confirmed

- GIVEN a published invitation with RSVP enabled
- WHEN a guest submits their name and selects "Confirmed"
- THEN the RSVP is saved with status `confirmed` and a confirmation message is shown

#### Scenario: Successful RSVP — declined

- GIVEN a published invitation with RSVP enabled
- WHEN a guest submits their name and selects "Declined"
- THEN the RSVP is saved with status `declined`

#### Scenario: Guest cap reached (free tier)

- GIVEN a free-tier event with 50 confirmed RSVPs
- WHEN a new guest attempts to confirm
- THEN the RSVP is rejected with a message that the event is at capacity
- AND declined RSVPs are still accepted

#### Scenario: Rate limit exceeded

- GIVEN more than 10 RSVP submissions from the same IP in 10 minutes
- WHEN an additional submission is attempted
- THEN the system returns HTTP 429 Too Many Requests

---

### Requirement: RSVP form not shown when disabled

The system MUST NOT render the RSVP form when the organizer has disabled RSVP for the event.

#### Scenario: RSVP disabled

- GIVEN an invitation with RSVP disabled
- WHEN a visitor views the public page
- THEN no RSVP form is rendered and no RSVP endpoint accepts submissions for that invitation

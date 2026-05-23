# user-auth Specification

## Purpose

Handles organizer registration, authentication, session management, and subscription tier enforcement.

## Requirements

### Requirement: Registration

The system MUST allow an organizer to create an account with email and password.
The system MUST support registration via Google OAuth.
The system MUST reject registration if the email is already in use.
The system MUST hash passwords before storage — plain text passwords SHALL NOT be stored.

#### Scenario: Successful email registration

- GIVEN an email address not yet registered
- WHEN the organizer submits a valid email and password (minimum 8 characters)
- THEN an account is created and the organizer is redirected to the dashboard

#### Scenario: Duplicate email

- GIVEN an email address already registered
- WHEN the organizer attempts to register with that email
- THEN the system returns a validation error and does NOT create a duplicate account

#### Scenario: Successful Google OAuth registration

- GIVEN a valid Google account
- WHEN the organizer completes the Google OAuth flow
- THEN an account is created (or existing account linked) and the organizer is redirected to the dashboard

---

### Requirement: Login

The system MUST allow organizers to authenticate with email/password or Google OAuth.
Failed login attempts SHOULD NOT reveal whether the email exists.

#### Scenario: Successful login

- GIVEN a registered organizer
- WHEN they submit correct credentials
- THEN a session is created and they are redirected to the dashboard

#### Scenario: Invalid credentials

- GIVEN any email/password combination
- WHEN credentials do not match
- THEN the system returns a generic error message and does NOT create a session

#### Scenario: Session persistence

- GIVEN an authenticated organizer
- WHEN they close and reopen the browser within the session expiry window
- THEN they remain authenticated without re-entering credentials

---

### Requirement: Subscription tiers

The system MUST enforce two subscription tiers: `free` and `pro`.
Tier MUST be enforced server-side — client-side checks alone SHALL NOT be sufficient.

#### Free tier constraints:
- MAY create up to 3 basic templates only (wedding-basic, birthday-basic, quinceanera-basic)
- MUST NOT enable music on invitations
- MUST limit color palette to 5 preset options
- MUST cap guest RSVP list at 50 confirmed guests per event

#### Scenario: Free organizer hits guest cap

- GIVEN a free-tier organizer with 50 confirmed RSVPs on an event
- WHEN a 51st guest submits an RSVP
- THEN the RSVP is rejected with a message indicating the event is at capacity

#### Scenario: Free organizer attempts pro feature

- GIVEN a free-tier organizer editing an invitation
- WHEN they attempt to add background music
- THEN the system blocks the action and shows an upgrade prompt

#### Scenario: Pro organizer has no restrictions

- GIVEN a pro-tier organizer
- WHEN they use any feature (all templates, music, unlimited guests, custom colors)
- THEN no restrictions are applied

# rsvp-dashboard Specification

## Purpose

Shows the organizer a real-time view of RSVP statistics and the guest list for their events.

## Requirements

### Requirement: RSVP statistics

The system MUST display confirmed, declined, and pending counts for each event.
Statistics MUST refresh automatically via polling every 30 seconds.
The organizer MUST be authenticated to view the dashboard.

#### Scenario: Dashboard loads with stats

- GIVEN an authenticated organizer with a published event
- WHEN they view the event dashboard
- THEN they see counts for confirmed, declined, and pending RSVPs

#### Scenario: Polling refresh

- GIVEN an organizer viewing the dashboard
- WHEN 30 seconds elapse and a new RSVP arrives
- THEN the stats update without a full page reload

#### Scenario: Unauthenticated access blocked

- GIVEN a non-authenticated visitor
- WHEN they attempt to access `/dashboard/events/{id}`
- THEN they are redirected to the login page

---

### Requirement: Guest list

The system MUST display the full guest list with name, status, +1 indicator, and dietary restrictions.
The guest list MUST be filterable by RSVP status (all / confirmed / declined / pending).
The organizer SHOULD be able to export the guest list as CSV.

#### Scenario: Filter by confirmed

- GIVEN an organizer on the dashboard with mixed RSVP statuses
- WHEN they select the "Confirmed" filter
- THEN only confirmed guests are shown in the list

#### Scenario: CSV export

- GIVEN an organizer viewing the guest list
- WHEN they click "Export CSV"
- THEN a CSV file is downloaded with columns: name, status, +1, dietary restrictions, submitted at

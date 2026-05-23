# invitation-builder Specification

## Purpose

Enables organizers to select a template, customize invitation content via form inputs, preview the result, and publish.

## Requirements

### Requirement: Template selection

The system MUST present available templates filtered by the event type.
Free-tier organizers MUST only see basic templates (wedding-basic, birthday-basic, quinceanera-basic).
Pro-tier organizers MUST see all templates.

#### Scenario: Free tier template list

- GIVEN a free-tier organizer creating a wedding event
- WHEN they open the template selector
- THEN only basic wedding templates are shown and pro templates are visible but locked with an upgrade prompt

#### Scenario: Pro tier template list

- GIVEN a pro-tier organizer
- WHEN they open the template selector
- THEN all templates matching the event type are available

---

### Requirement: Form-based customization

The system MUST allow organizers to customize: hosts names, personal message, date/time display, venue, dress code, hero image, color palette, and RSVP settings.
Free-tier organizers MUST NOT be able to add background music.
Free-tier organizers MUST be limited to 5 preset color palette options.
Pro-tier organizers MAY choose any color from a full color picker and add background music.
All customization MUST be applied in real time to the preview panel.

#### Scenario: Real-time preview

- GIVEN an organizer editing the hosts names field
- WHEN they type a character
- THEN the preview panel updates immediately to reflect the change

#### Scenario: Free tier music blocked

- GIVEN a free-tier organizer
- WHEN they attempt to add background music
- THEN the control is disabled and an upgrade prompt is shown

---

### Requirement: Publish invitation

The system MUST allow the organizer to publish an invitation, which transitions the event to `published`.
The system MUST require at minimum: at least one host name and the event date before publishing.
Upon publish, the public URL MUST become active immediately.

#### Scenario: Successful publish

- GIVEN a valid invitation with host name and date set
- WHEN the organizer clicks Publish
- THEN the event status changes to `published` and the public URL `/i/{slug}` becomes live

#### Scenario: Publish blocked — missing required fields

- GIVEN an invitation with no host name set
- WHEN the organizer attempts to publish
- THEN the system blocks publish and highlights the missing required field

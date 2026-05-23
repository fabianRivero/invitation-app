# media-upload Specification

## Purpose

Handles photo upload from organizers, storage and optimization via Cloudinary, and CDN delivery to invitation pages.

## Requirements

### Requirement: Photo upload

The system MUST allow authenticated organizers to upload photos during invitation customization.
The system MUST accept JPEG, PNG, and WebP formats only.
The system MUST reject files larger than 10MB.
Uploaded images MUST be stored in Cloudinary and MUST NOT be stored on the Next.js server filesystem.
The system MUST return a Cloudinary CDN URL upon successful upload.

#### Scenario: Successful upload

- GIVEN an authenticated organizer in the invitation editor
- WHEN they upload a valid JPEG under 10MB
- THEN the image is uploaded to Cloudinary and the CDN URL is set as the hero image

#### Scenario: File too large

- GIVEN an organizer attempting to upload a 15MB PNG
- WHEN they submit the file
- THEN the system rejects it before upload with an error message indicating the size limit

#### Scenario: Invalid file type

- GIVEN an organizer attempting to upload a PDF
- WHEN they submit the file
- THEN the system rejects it with an error message listing accepted formats

---

### Requirement: Image optimization

The system MUST request optimized variants from Cloudinary: WebP format, maximum width 1200px for hero images.
The system SHOULD use Cloudinary's auto-quality transformation to minimize file size without visible quality loss.

#### Scenario: Hero image CDN delivery

- GIVEN a hero image uploaded by an organizer
- WHEN the invitation public page is rendered
- THEN the `<img>` tag references the Cloudinary CDN URL with WebP transformation applied

---

### Requirement: Image removal

The organizer MUST be able to remove an uploaded image from their invitation.
Removing an image SHOULD delete the asset from Cloudinary to avoid orphaned storage.

#### Scenario: Remove hero image

- GIVEN an invitation with a hero image set
- WHEN the organizer removes the image
- THEN the invitation hero image is cleared, the Cloudinary asset is deleted, and the template default thumbnail is used

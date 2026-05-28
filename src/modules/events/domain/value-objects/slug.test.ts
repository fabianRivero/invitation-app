import { describe, it, expect } from 'vitest';
import { generateSlug, isValidSlug } from './slug';

describe('Slug Value Object', () => {
  it('should generate a slug in the correct format', () => {
    const slug = generateSlug('wedding');
    expect(slug).toMatch(/^wedding-[a-z0-9]{6}$/);
  });

  it('should generate unique random characters', () => {
    const slug1 = generateSlug('birthday');
    const slug2 = generateSlug('birthday');
    expect(slug1).not.toBe(slug2);
  });

  describe('isValidSlug', () => {
    it('should validate correctly formatted slugs', () => {
      expect(isValidSlug('corporate-a1b2c3')).toBe(true);
      expect(isValidSlug('wedding-xyz789')).toBe(true);
    });

    it('should reject invalid slugs', () => {
      expect(isValidSlug('wedding')).toBe(false); // Missing random part
      expect(isValidSlug('wedding-12345')).toBe(false); // Too short
      expect(isValidSlug('wedding-1234567')).toBe(false); // Too long
      expect(isValidSlug('wedding-123_45')).toBe(false); // Invalid chars
    });
  });
});

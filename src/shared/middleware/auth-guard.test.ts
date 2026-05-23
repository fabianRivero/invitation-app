import { describe, it, expect } from 'vitest';
import { canAccess, isDashboardRoute } from './auth-guard';

describe('Auth Guard', () => {
  describe('isDashboardRoute', () => {
    it('should return true for dashboard paths', () => {
      expect(isDashboardRoute('/dashboard')).toBe(true);
      expect(isDashboardRoute('/dashboard/events')).toBe(true);
    });

    it('should return false for non-dashboard paths', () => {
      expect(isDashboardRoute('/i/slug')).toBe(false);
      expect(isDashboardRoute('/login')).toBe(false);
    });
  });

  describe('canAccess', () => {
    it('should allow access to public routes without session', () => {
      expect(canAccess(null, '/login')).toBe(true);
      expect(canAccess(null, '/i/wedding-123')).toBe(true);
    });

    it('should deny access to dashboard routes without session', () => {
      expect(canAccess(null, '/dashboard/events')).toBe(false);
    });

    it('should allow access to dashboard routes with a session', () => {
      expect(canAccess({ user: { id: '1' } }, '/dashboard/events')).toBe(true);
    });
  });
});

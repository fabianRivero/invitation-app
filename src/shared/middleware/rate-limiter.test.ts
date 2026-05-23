import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { checkRateLimit, resetRateLimiter } from './rate-limiter';

describe('Rate Limiter', () => {
  beforeEach(() => {
    resetRateLimiter();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should allow requests under the limit', () => {
    const ip = '192.168.1.1';
    for (let i = 0; i < 9; i++) {
      expect(checkRateLimit(ip, 10, 600000).allowed).toBe(true);
    }
  });

  it('should block requests over the limit', () => {
    const ip = '192.168.1.2';
    // 10 requests allowed
    for (let i = 0; i < 10; i++) {
      checkRateLimit(ip, 10, 600000);
    }
    // 11th request blocked
    expect(checkRateLimit(ip, 10, 600000).allowed).toBe(false);
  });

  it('should allow requests again after window expires', () => {
    const ip = '192.168.1.3';
    for (let i = 0; i < 10; i++) {
      checkRateLimit(ip, 10, 600000);
    }
    expect(checkRateLimit(ip, 10, 600000).allowed).toBe(false);
    
    // Advance time by 10 minutes and 1 ms
    vi.advanceTimersByTime(600001);
    
    expect(checkRateLimit(ip, 10, 600000).allowed).toBe(true);
  });
});

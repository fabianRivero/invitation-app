import { EventType } from './event-type';

export function generateSlug(type: EventType | string): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let randomPart = '';
  for (let i = 0; i < 6; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `${type}-${randomPart}`;
}

export function isValidSlug(slug: string): boolean {
  return /^[a-z]+-[a-z0-9]{6}$/.test(slug);
}

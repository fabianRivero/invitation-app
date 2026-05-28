export type EventType = 'wedding' | 'birthday' | 'corporate' | 'casual';

export const EVENT_TYPES: EventType[] = ['wedding', 'birthday', 'corporate', 'casual'];

export function isValidEventType(type: string): type is EventType {
  return EVENT_TYPES.includes(type as EventType);
}

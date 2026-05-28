import { InvitationTemplate, TemplateId } from '../entities/invitation-template';
import { EventType } from '@/modules/events/domain/value-objects/event-type';

export interface TemplateRegistry {
  get(id: TemplateId): InvitationTemplate | undefined;
  list(eventType?: EventType): InvitationTemplate[];
}

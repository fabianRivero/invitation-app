import { TemplateRegistry } from '../domain/ports/template-registry';
import { InvitationTemplate, TemplateId } from '../domain/entities/invitation-template';
import { EventType } from '@/modules/events/domain/value-objects/event-type';
import WeddingTemplate from '../presentation/templates/wedding';
import BirthdayTemplate from '../presentation/templates/birthday';
import QuinceaneraTemplate from '../presentation/templates/quinceanera';

const TEMPLATES: InvitationTemplate[] = [
  {
    id: 'template-wedding',
    name: 'Classic Wedding',
    eventTypes: ['wedding'],
    component: WeddingTemplate,
    thumbnail: '/thumbnails/wedding.png',
  },
  {
    id: 'template-birthday',
    name: 'Birthday Celebration',
    eventTypes: ['birthday', 'casual'],
    component: BirthdayTemplate,
    thumbnail: '/thumbnails/birthday.png',
  },
  {
    id: 'template-quinceanera',
    name: 'Quinceañera',
    eventTypes: ['casual'],
    component: QuinceaneraTemplate,
    thumbnail: '/thumbnails/quinceanera.png',
  },
];

export class InMemoryTemplateRegistry implements TemplateRegistry {
  get(id: TemplateId): InvitationTemplate | undefined {
    return TEMPLATES.find(t => t.id === id);
  }

  list(eventType?: EventType): InvitationTemplate[] {
    if (!eventType) return TEMPLATES;
    return TEMPLATES.filter(t => t.eventTypes.includes(eventType));
  }
}

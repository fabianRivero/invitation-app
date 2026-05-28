import { ComponentType } from 'react';
import { EventType } from '@/modules/events/domain/value-objects/event-type';

export type TemplateId = string;

export interface InvitationData {
  event: {
    title: string;
    date: Date;
    time: string;
    venue: string;
    dressCode?: string;
  };
  hosts: {
    names: string[];
    message: string;
  };
  style: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
  };
  media: {
    heroImage?: string;
    galleryImages: string[];
    backgroundMusic?: string;
  };
  rsvp: {
    enabled: boolean;
    deadline?: Date;
    allowPlusOne: boolean;
    askDietary: boolean;
  };
  slug: string;
}

export interface InvitationTemplate {
  id: TemplateId;
  name: string;
  eventTypes: EventType[];
  component: ComponentType<InvitationData>;
  thumbnail: string;
}

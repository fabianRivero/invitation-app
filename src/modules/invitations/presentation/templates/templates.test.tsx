import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import WeddingTemplate from '../../presentation/templates/wedding';
import BirthdayTemplate from '../../presentation/templates/birthday';
import QuinceaneraTemplate from '../../presentation/templates/quinceanera';
import { InvitationData } from '../../domain/value-objects/invitation-data';

const mockData: InvitationData = {
  event: { title: 'A Celebration', date: new Date(), time: '20:00', venue: 'Grand Hall' },
  hosts: { names: ['Host One'], message: 'You are invited!' },
  style: { primaryColor: '#gold', secondaryColor: '#white', fontFamily: 'Playfair' },
  media: { galleryImages: [] },
  rsvp: { enabled: true, allowPlusOne: true, askDietary: false },
  slug: 'wedding-xyz999',
};

describe('Template components render correctly (4.5)', () => {
  it('WeddingTemplate renders event title and host message', () => {
    render(<WeddingTemplate {...mockData} />);
    expect(screen.getByText('A Celebration')).toBeInTheDocument();
    expect(screen.getByText('You are invited!')).toBeInTheDocument();
  });

  it('BirthdayTemplate renders event title and host message', () => {
    render(<BirthdayTemplate {...mockData} />);
    expect(screen.getByText('A Celebration')).toBeInTheDocument();
    expect(screen.getByText('You are invited!')).toBeInTheDocument();
  });

  it('QuinceaneraTemplate renders event title and host message', () => {
    render(<QuinceaneraTemplate {...mockData} />);
    expect(screen.getByText('A Celebration')).toBeInTheDocument();
    expect(screen.getByText('You are invited!')).toBeInTheDocument();
  });
});

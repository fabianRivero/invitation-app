import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import GuestsPage from './page';

describe('Guests Dashboard Page', () => {
  it('should render RSVP stats headings', () => {
    render(<GuestsPage params={{ id: 'event-1' } as any} />);
    expect(screen.getByRole('heading', { name: /guests/i })).toBeInTheDocument();
    expect(screen.getByText(/confirmed/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /export csv/i })).toBeInTheDocument();
  });
});

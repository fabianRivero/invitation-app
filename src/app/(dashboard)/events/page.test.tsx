import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import EventsPage from './page';

describe('Events Page', () => {
  it('should render the events list view', () => {
    render(<EventsPage />);
    expect(screen.getByRole('heading', { name: /events/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create event/i })).toBeInTheDocument();
  });
});

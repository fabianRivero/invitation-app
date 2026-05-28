import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import EventDetailPage from './page';

describe('Event Detail Page', () => {
  it('should render the event details view', () => {
    // Note: casting as any to bypass Next.js 15 async params type in tests
    render(<EventDetailPage params={{ id: '1' } as any} />);
    expect(screen.getByRole('heading', { name: /event details/i })).toBeInTheDocument();
  });
});

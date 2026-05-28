import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import InvitationBuilderPage from './page';

describe('Invitation Builder Page', () => {
  it('should render the invitation builder', () => {
    render(<InvitationBuilderPage params={{ id: 'event-1' } as any} />);
    expect(screen.getByRole('heading', { name: /invitation builder/i })).toBeInTheDocument();
  });
});

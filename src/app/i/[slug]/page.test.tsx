import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PublicInvitationPage from './page';

describe('Public Invitation Page /i/[slug]', () => {
  it('should render the invitation page', () => {
    render(<PublicInvitationPage params={{ slug: 'wedding-abc123' } as any} />);
    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});

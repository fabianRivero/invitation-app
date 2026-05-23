import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import RegisterPage from './page';

describe('Register Page', () => {
  it('should render the register form', () => {
    render(<RegisterPage />);
    expect(screen.getByRole('heading', { name: /register/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign up/i })).toBeInTheDocument();
  });
});

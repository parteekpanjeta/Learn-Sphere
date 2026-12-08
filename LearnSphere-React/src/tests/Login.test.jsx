import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AuthProvider } from '../context/AuthContext.jsx';
import { ToastProvider } from '../context/ToastContext.jsx';
import Login from '../pages/Login.jsx';

describe('Login form validation', () => {
  it('shows an inline email error for a malformed address', () => {
    render(<MemoryRouter><AuthProvider><ToastProvider><Login /></ToastProvider></AuthProvider></MemoryRouter>);
    const email = screen.getByLabelText('Email');
    fireEvent.change(email, { target: { value: 'not-an-email' } });
    fireEvent.blur(email);

    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
    expect(email).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('button', { name: 'Log in' })).toBeDisabled();
  });
});

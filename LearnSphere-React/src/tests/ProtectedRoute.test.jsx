import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AuthProvider } from '../context/AuthContext.jsx';
import ProtectedRoute from '../routes/ProtectedRoute.jsx';

function LoginDestination() {
  const location = useLocation();
  return <p>Login page for {location.state?.from?.pathname}</p>;
}

describe('ProtectedRoute', () => {
  it('redirects a signed-out visitor to login and remembers the requested page', () => {
    render(
      <MemoryRouter initialEntries={['/checkout']}>
        <AuthProvider>
          <Routes>
            <Route path="/checkout" element={<ProtectedRoute><p>Checkout</p></ProtectedRoute>} />
            <Route path="/login" element={<LoginDestination />} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>,
    );

    expect(screen.getByText('Login page for /checkout')).toBeInTheDocument();
    expect(screen.queryByText('Checkout')).not.toBeInTheDocument();
  });
});

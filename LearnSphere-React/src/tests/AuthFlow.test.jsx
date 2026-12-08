import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AuthProvider } from '../context/AuthContext.jsx';
import { ToastProvider } from '../context/ToastContext.jsx';
import Login from '../pages/Login.jsx';
import Signup from '../pages/Signup.jsx';

function renderAuthPage(page, path = '/signup') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route path="/signup" element={page === 'signup' ? <Signup /> : <p>Sign up page</p>} />
            <Route path="/login" element={page === 'login' ? <Login /> : <p>Log in page</p>} />
            <Route path="/my-courses" element={<p>My Courses dashboard</p>} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </MemoryRouter>,
  );
}

function enterCaptcha() {
  const challenge = screen.getByLabelText('Generated CAPTCHA').textContent;
  fireEvent.change(screen.getByLabelText('CAPTCHA verification'), { target: { value: challenge } });
}

describe('authentication flows', () => {
  it('creates an account and persists the signed-in profile', async () => {
    renderAuthPage('signup');

    fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'New Learner' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'new.learner@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'StrongPass1!' } });
    fireEvent.change(screen.getByLabelText('Confirm password'), { target: { value: 'StrongPass1!' } });
    fireEvent.click(screen.getByRole('checkbox', { name: 'I agree to the terms' }));
    enterCaptcha();

    const submit = screen.getByRole('button', { name: 'Create account' });
    await waitFor(() => expect(submit).toBeEnabled());
    fireEvent.click(submit);

    expect(await screen.findByText('Your account has been created. Welcome to LearnSphere!')).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem('learnsphere_users'))).toEqual(expect.arrayContaining([
      expect.objectContaining({ name: 'New Learner', email: 'new.learner@example.com' }),
    ]));
    expect(JSON.parse(window.localStorage.getItem('learnsphere_currentUser'))).toMatchObject({ name: 'New Learner', email: 'new.learner@example.com' });
  });

  it('logs in the sample account from the seed fallback and navigates to My Courses', async () => {
    renderAuthPage('login', '/login');

    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'sample@learnsphere.edu' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'LearnSphere123' } });
    enterCaptcha();

    const submit = screen.getByRole('button', { name: 'Log in' });
    await waitFor(() => expect(submit).toBeEnabled());
    fireEvent.click(submit);

    expect(await screen.findByText('My Courses dashboard')).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem('learnsphere_currentUser'))).toMatchObject({
      name: 'Sample Learner',
      email: 'sample@learnsphere.edu',
    });
  });
});

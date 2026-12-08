import { useCallback, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Captcha from '../components/Captcha.jsx';
import Input from '../components/Input.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useToast } from '../hooks/useToast.js';
import { hasErrors, validateLogin } from '../utils/validators.js';

export default function Login() {
  const [values, setValues] = useState({ email: '', password: '', captcha: '', challenge: '' });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [remember, setRemember] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [searchParams] = useSearchParams();
  const captchaRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const errors = useMemo(() => validateLogin(values), [values]);
  const invalid = hasErrors(errors);

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setMessage('');
  }, []);
  const handleBlur = useCallback((event) => setTouched((current) => ({ ...current, [event.target.name]: true })), []);
  const handleChallengeChange = useCallback((challenge) => setValues((current) => ({ ...current, challenge })), []);
  const clearCaptcha = useCallback(() => setValues((current) => ({ ...current, captcha: '' })), []);

  const handleSubmit = useCallback(async (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (invalid) {
      const firstInvalid = ['email', 'password', 'captcha'].find((field) => errors[field]);
      if (firstInvalid === 'email') emailRef.current?.focus();
      else if (firstInvalid === 'password') passwordRef.current?.focus();
      else captchaRef.current?.focus();
      if (errors.captcha === 'Incorrect CAPTCHA. Please try again.') captchaRef.current?.refresh();
      return;
    }

    setSubmitting(true);
    try {
      const user = await login(values);
      showToast(`Welcome back, ${user.name.split(/\s+/)[0]}.`);
      const destination = location.state?.from;
      navigate(destination ? `${destination.pathname}${destination.search || ''}` : '/my-courses', { replace: true });
    } catch (reason) {
      setMessage(reason.message || 'Unable to load account data. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }, [errors, invalid, location.state, login, navigate, showToast, values]);

  const fieldError = (field) => (submitted || touched[field] || Boolean(values[field]) ? errors[field] : '');
  const loggedOut = searchParams.get('logged-out') === '1';

  return (
    <main className="auth-layout">
      <div className="auth-image" role="img" aria-label="Student studying in a library" />
      <section className="auth-panel"><form className="auth-form" noValidate onSubmit={handleSubmit}>
        <p className="eyebrow">Welcome back</p><h1>Continue learning.</h1>
        {loggedOut && <p className="form-note" role="status">You have been logged out.</p>}
        <Input ref={emailRef} id="email" name="email" label="Email" type="email" autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={fieldError('email')} />
        <Input ref={passwordRef} id="password" name="password" label="Password" type="password" autoComplete="current-password" value={values.password} onChange={handleChange} onBlur={handleBlur} error={fieldError('password')} />
        <Captcha ref={captchaRef} value={values.captcha} onChange={handleChange} onBlur={handleBlur} error={fieldError('captcha')} onChallengeChange={handleChallengeChange} onRefresh={clearCaptcha} />
        <p className="form-note"><label><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /> Remember me</label> · <Link to="/contact">Forgot password?</Link></p>
        {invalid && <p id="login-form-hint" className="form-note" role="status" aria-live="polite">Enter a valid email and password, then type the six-character CAPTCHA shown above. The button enables when the fields are valid.</p>}
        <Button type="submit" aria-describedby={invalid ? 'login-form-hint' : undefined} disabled={invalid || submitting}>{submitting ? 'Signing in…' : 'Log in'}</Button>
        {message && <p className="form-note login-message" role="alert" aria-live="polite">{message}</p>}
        <p className="form-note">New here? <Link to="/signup">Create an account</Link></p>
      </form></section>
    </main>
  );
}

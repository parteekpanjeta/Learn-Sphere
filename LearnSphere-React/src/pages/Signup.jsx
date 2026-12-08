import { useCallback, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Captcha from '../components/Captcha.jsx';
import Input from '../components/Input.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useToast } from '../hooks/useToast.js';
import { hasErrors, validateSignup } from '../utils/validators.js';

export default function Signup() {
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '', termsAccepted: false, captcha: '', challenge: '' });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmRef = useRef(null);
  const termsRef = useRef(null);
  const captchaRef = useRef(null);
  const { signup } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const errors = useMemo(() => validateSignup(values), [values]);
  const invalid = hasErrors(errors);

  const handleChange = useCallback((event) => {
    const { name, value, checked, type } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setMessage('');
  }, []);
  const handleBlur = useCallback((event) => setTouched((current) => ({ ...current, [event.target.name]: true })), []);
  const handleChallengeChange = useCallback((challenge) => setValues((current) => ({ ...current, challenge })), []);
  const clearCaptcha = useCallback(() => setValues((current) => ({ ...current, captcha: '' })), []);

  const handleSubmit = useCallback(async (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (invalid) {
      const firstInvalid = ['name', 'email', 'password', 'confirmPassword', 'termsAccepted', 'captcha'].find((field) => errors[field]);
      const refs = { name: nameRef, email: emailRef, password: passwordRef, confirmPassword: confirmRef, termsAccepted: termsRef, captcha: captchaRef };
      refs[firstInvalid]?.current?.focus();
      if (errors.captcha === 'Incorrect CAPTCHA. Please try again.') captchaRef.current?.refresh();
      return;
    }

    setSubmitting(true);
    try {
      const user = await signup(values);
      setMessage('Your account has been created. Welcome to LearnSphere!');
      showToast(`Welcome to LearnSphere, ${user.name.split(/\s+/)[0]}.`);
      const destination = location.state?.from;
      window.setTimeout(() => navigate(destination ? `${destination.pathname}${destination.search || ''}` : '/my-courses', { replace: true }), 1200);
    } catch (reason) {
      setMessage(reason.message || 'We could not save your account. Please try again.');
      if (reason.message?.includes('already exists')) emailRef.current?.focus();
    } finally {
      setSubmitting(false);
    }
  }, [errors, invalid, location.state, navigate, showToast, signup, values]);

  const fieldError = (field) => (submitted || touched[field] || (field !== 'termsAccepted' && Boolean(values[field])) ? errors[field] : '');

  return (
    <main className="auth-layout">
      <div className="auth-image" role="img" aria-label="Student studying in a library" />
      <section className="auth-panel"><form className="auth-form" noValidate onSubmit={handleSubmit}>
        <p className="eyebrow">Join LearnSphere</p><h1>Create an account.</h1>
        <Input ref={nameRef} id="name" name="name" label="Full name" autoComplete="name" value={values.name} onChange={handleChange} onBlur={handleBlur} error={fieldError('name')} />
        <Input ref={emailRef} id="email" name="email" label="Email" type="email" autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={fieldError('email')} />
        <div className="form-row"><div><Input ref={passwordRef} id="password" name="password" label="Password" type="password" autoComplete="new-password" value={values.password} onChange={handleChange} onBlur={handleBlur} error={fieldError('password')} /><p className="password-guidance" id="password-guidance">Use at least 8 characters, including one uppercase letter, one lowercase letter, and one special symbol.</p></div><Input ref={confirmRef} id="confirm" name="confirmPassword" label="Confirm password" type="password" autoComplete="new-password" value={values.confirmPassword} onChange={handleChange} onBlur={handleBlur} error={fieldError('confirmPassword')} /></div>
        <p className="form-note"><label><input ref={termsRef} id="terms" name="termsAccepted" type="checkbox" checked={values.termsAccepted} onChange={handleChange} onBlur={handleBlur} /> I agree to the terms</label>{fieldError('termsAccepted') && <span className="field-error" role="alert"> {fieldError('termsAccepted')}</span>}</p>
        <Captcha ref={captchaRef} value={values.captcha} onChange={handleChange} onBlur={handleBlur} error={fieldError('captcha')} onChallengeChange={handleChallengeChange} onRefresh={clearCaptcha} />
        {invalid && <p id="signup-form-hint" className="form-note" role="status" aria-live="polite">Complete each field, use the password rules shown above, accept the terms, and enter the six-character CAPTCHA to enable account creation.</p>}
        <Button type="submit" aria-describedby={invalid ? 'signup-form-hint' : undefined} disabled={invalid || submitting}>{submitting ? 'Creating account…' : 'Create account'}</Button>
        {message && <p className="form-note signup-message" role="status" aria-live="polite">{message}</p>}
        <p className="form-note">Already registered? <Link to="/login">Log in</Link></p>
      </form></section>
    </main>
  );
}

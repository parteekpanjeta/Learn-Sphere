import { useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Input from '../components/Input.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useCart } from '../hooks/useCart.js';
import { saveEnrollments, getEnrollments } from '../utils/storage.js';
import { hasErrors, validateCheckout } from '../utils/validators.js';

export default function Checkout() {
  const { user } = useAuth();
  const { items, total, clearCart } = useCart();
  const [values, setValues] = useState({ name: user?.name || '', email: user?.email || '' });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const errors = useMemo(() => validateCheckout(values), [values]);
  const invalid = hasErrors(errors);

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrorMessage('');
  }, []);
  const handleBlur = useCallback((event) => setTouched((current) => ({ ...current, [event.target.name]: true })), []);
  const handleSubmit = useCallback(async (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (invalid || items.length === 0) {
      if (errors.name) nameRef.current?.focus();
      else if (errors.email) emailRef.current?.focus();
      return;
    }

    setSubmitting(true);
    setErrorMessage('');
    try {
      const priorEnrollments = getEnrollments();
      saveEnrollments([...priorEnrollments, ...items.map((course) => course.id)]);
      clearCart();
      setSuccess(`${items.map((course) => course.title).join(', ')} ${items.length === 1 ? 'has' : 'have'} been added to My Courses.`);
      document.title = 'Purchase complete - LearnSphere';
    } catch {
      setErrorMessage('We couldn’t save your purchase. Check your browser storage and try again.');
    } finally {
      setSubmitting(false);
    }
  }, [clearCart, errors, invalid, items]);

  const fieldError = (field) => (submitted || touched[field] ? errors[field] : '');

  if (success) return <section className="section checkout-section"><div className="container"><div className="checkout-state" role="status" tabIndex={-1}><span className="checkout-success-mark" aria-hidden="true">✓</span><p className="eyebrow">PURCHASE COMPLETE</p><h2>You’re all set.</h2><p>{success}</p><Link className="button" to="/my-courses">Go to My Courses</Link></div></div></section>;

  return (
    <>
      <section className="checkout-heading"><div className="container"><p className="eyebrow">CHECKOUT</p><h1>Review your order</h1><p>One more step to add these courses to your learning library.</p></div></section>
      <section className="section checkout-section" aria-label="Order checkout"><div className="container">
        {items.length === 0 ? <div className="checkout-state checkout-empty"><span className="checkout-state-mark" aria-hidden="true">＋</span><p className="eyebrow">YOUR CART IS EMPTY</p><h2>Find a course for your next step.</h2><p>Browse the catalog and add a course to continue checkout.</p><Link className="button" to="/courses">Explore courses</Link></div> : <div className="checkout-layout">
          <section className="checkout-card checkout-order" aria-labelledby="checkout-order-title"><div className="checkout-order-heading"><div><p className="eyebrow">YOUR SELECTION</p><h2 id="checkout-order-title">Courses in your order</h2></div><span className="checkout-course-count">{items.length} {items.length === 1 ? 'course' : 'courses'}</span></div>
            <div className="checkout-items">{items.map((course) => <article className="checkout-item" key={course.id}><div><h3>{course.title}</h3><p>{course.category}</p></div><strong>${course.price.toLocaleString('en-US')}</strong></article>)}</div><Link className="checkout-back-link" to="/courses">+ Add another course</Link>
          </section>
          <aside className="checkout-card checkout-summary"><p className="eyebrow">ORDER SUMMARY</p><h2>Your purchase</h2><div className="checkout-summary-row"><span>{items.length} {items.length === 1 ? 'course' : 'courses'}</span><span>${total.toLocaleString('en-US')}</span></div><div className="checkout-summary-total"><span>Total</span><strong>${total.toLocaleString('en-US')}</strong></div>
            <form noValidate onSubmit={handleSubmit}><div className="checkout-form-fields"><Input ref={nameRef} id="buyer-name" name="name" label="Learner name" autoComplete="name" value={values.name} onChange={handleChange} onBlur={handleBlur} error={fieldError('name')} /><Input ref={emailRef} id="buyer-email" name="email" label="Email" type="email" autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={fieldError('email')} /></div><Button type="submit" className="checkout-complete-button" disabled={invalid || submitting}>{submitting ? 'Saving…' : 'Complete purchase'}</Button></form>
            <p className="checkout-summary-note">After confirmation, your courses will be ready in My Courses.</p>
          </aside>
        </div>}
        {errorMessage && <ErrorMessage message={errorMessage} />}
      </div></section>
    </>
  );
}

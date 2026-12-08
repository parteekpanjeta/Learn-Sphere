import { useCallback, useMemo, useRef, useState } from 'react';
import Button from '../components/Button.jsx';
import Input from '../components/Input.jsx';
import { hasErrors, validateContact } from '../utils/validators.js';

export default function Contact() {
  const [values, setValues] = useState({ firstName: '', lastName: '', email: '', subject: 'Admissions', message: '' });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState('');
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const errors = useMemo(() => validateContact(values), [values]);
  const invalid = hasErrors(errors);

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setSuccess('');
  }, []);

  const handleBlur = useCallback((event) => setTouched((current) => ({ ...current, [event.target.name]: true })), []);

  const handleSubmit = useCallback((event) => {
    event.preventDefault();
    setSubmitted(true);
    if (invalid) {
      const firstInvalid = ['firstName', 'lastName', 'email', 'message'].find((key) => errors[key]);
      ({ firstName: firstNameRef, lastName: lastNameRef, email: emailRef, message: messageRef }[firstInvalid])?.current?.focus();
      return;
    }

    try {
      const saved = JSON.parse(window.localStorage.getItem('learnsphere-contact-inquiries') || '[]');
      window.localStorage.setItem('learnsphere-contact-inquiries', JSON.stringify([...saved, { ...values, id: Date.now(), submittedAt: new Date().toISOString() }]));
    } catch {
      // The form still confirms the inquiry in this tab if storage is unavailable.
    }
    setSuccess('Thanks for reaching out. Your inquiry has been saved.');
    setValues({ firstName: '', lastName: '', email: '', subject: 'Admissions', message: '' });
    setTouched({});
    setSubmitted(false);
  }, [errors, invalid, values]);

  const fieldError = (name) => (submitted || touched[name] ? errors[name] : '');

  return (
    <>
      <section className="page-heading"><div className="container page-heading-grid"><div><h1>How can we help?</h1><p>We usually reply within two working days.</p></div></div></section>
      <section className="section"><div className="container contact-grid">
        <aside className="contact-details"><h2>Get in touch.</h2><div><p className="eyebrow">Course guidance</p><a href="mailto:hello@learnsphere.edu">hello@learnsphere.edu</a></div><div><p className="eyebrow">Team learning</p><a href="mailto:partners@learnsphere.edu">partners@learnsphere.edu</a></div><div><p className="eyebrow">Phone</p><a href="tel:+912255501840">+91 22 5550 1840</a></div></aside>
        <form className="form-card" noValidate onSubmit={handleSubmit}>
          <div className="form-row"><Input ref={firstNameRef} id="first-name" name="firstName" label="First name" autoComplete="given-name" value={values.firstName} onChange={handleChange} onBlur={handleBlur} error={fieldError('firstName')} /><Input ref={lastNameRef} id="last-name" name="lastName" label="Last name" autoComplete="family-name" value={values.lastName} onChange={handleChange} onBlur={handleBlur} error={fieldError('lastName')} /></div>
          <Input ref={emailRef} id="email" name="email" label="Email" type="email" autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={fieldError('email')} />
          <div className="field"><label htmlFor="subject">Subject</label><select id="subject" name="subject" value={values.subject} onChange={handleChange}><option>Admissions</option><option>Course support</option><option>General inquiry</option></select></div>
          <Input ref={messageRef} id="message" name="message" label="Message" as="textarea" value={values.message} onChange={handleChange} onBlur={handleBlur} error={fieldError('message')} />
          <Button type="submit" disabled={invalid}>Send inquiry</Button>
          {success && <p className="form-note" role="status">{success}</p>}
        </form>
      </div></section>
    </>
  );
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email) {
  return emailPattern.test(email.trim());
}

export function validateLogin(values) {
  const errors = {};
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!isValidEmail(values.email)) errors.email = 'Please enter a valid email address.';
  if (!values.password) errors.password = 'Please enter a password.';
  if (!values.captcha.trim()) errors.captcha = 'Please complete the CAPTCHA.';
  else if (values.captcha.trim().toUpperCase() !== values.challenge) errors.captcha = 'Incorrect CAPTCHA. Please try again.';
  return errors;
}

export function validateSignup(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your full name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!isValidEmail(values.email)) errors.email = 'Please enter a valid email address.';
  if (!values.password) errors.password = 'Please enter a password.';
  else if (values.password.length < 8 || !/[A-Z]/.test(values.password) || !/[a-z]/.test(values.password) || !/[^A-Za-z0-9\s]/.test(values.password)) {
    errors.password = 'Use at least 8 characters, including uppercase, lowercase, and a special symbol.';
  }
  if (!values.confirmPassword) errors.confirmPassword = 'Please confirm your password.';
  else if (values.password !== values.confirmPassword) errors.confirmPassword = 'Your passwords do not match.';
  if (!values.termsAccepted) errors.termsAccepted = 'Please accept the terms and conditions to continue.';
  if (!values.captcha.trim()) errors.captcha = 'Please complete the CAPTCHA.';
  else if (values.captcha.trim().toUpperCase() !== values.challenge) errors.captcha = 'Incorrect CAPTCHA. Please try again.';
  return errors;
}

export function validateContact(values) {
  const errors = {};
  if (!values.firstName.trim()) errors.firstName = 'Please enter your first name.';
  if (!values.lastName.trim()) errors.lastName = 'Please enter your last name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!isValidEmail(values.email)) errors.email = 'Please enter a valid email address.';
  if (!values.message.trim()) errors.message = 'Please enter a message.';
  return errors;
}

export function validateCheckout(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter the learner name.';
  if (!values.email.trim()) errors.email = 'Please enter the learner email.';
  else if (!isValidEmail(values.email)) errors.email = 'Please enter a valid email address.';
  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}

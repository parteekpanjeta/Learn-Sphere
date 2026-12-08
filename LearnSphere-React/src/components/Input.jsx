import { forwardRef } from 'react';

const Input = forwardRef(function Input({ label, id, error, className = '', as = 'input', ...props }, ref) {
  const Control = as;
  return (
    <div className={`field ${className}`.trim()}>
      {label && <label htmlFor={id}>{label}</label>}
      <Control ref={ref} id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
      {error && <p className="field-error" id={`${id}-error`} role="alert">{error}</p>}
    </div>
  );
});

export default Input;

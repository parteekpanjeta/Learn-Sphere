import { useEffect, useRef } from 'react';
import Button from './Button.jsx';

export default function Modal({ isOpen, title, children, onClose, onConfirm, confirmLabel = 'Confirm' }) {
  const confirmRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    confirmRef.current?.focus();
    const onKeyDown = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" type="button" aria-label="Close dialog" onClick={onClose}>×</button>
        <h2 id="modal-title">{title}</h2>
        <div className="modal-content">{children}</div>
        <div className="modal-actions">
          <Button className="secondary" onClick={onClose}>Cancel</Button>
          <Button ref={confirmRef} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </section>
    </div>
  );
}

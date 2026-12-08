import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart.js';
import { useToast } from '../hooks/useToast.js';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function CartWidget() {
  const { items, total, removeItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const widgetRef = useRef(null);
  const launcherRef = useRef(null);

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) launcherRef.current?.focus();
  }, []);

  useEffect(() => {
    const onPointerDown = (event) => {
      if (open && !widgetRef.current?.contains(event.target)) close();
    };
    const onKeyDown = (event) => event.key === 'Escape' && close(true);
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [close, open]);

  const handleRemove = useCallback((course) => {
    removeItem(course.id);
    showToast(`${course.title} removed from your cart.`);
  }, [removeItem, showToast]);

  return (
    <div className="learning-cart-widget" ref={widgetRef}>
      <section className="cart-panel" id="learning-cart-panel" aria-label="Your shopping cart" hidden={!open}>
        <header className="cart-panel-header">
          <div><p className="cart-panel-eyebrow">LEARNSPHERE</p><h2>Your Courses</h2></div>
          <button className="cart-close" type="button" aria-label="Close cart" onClick={() => close(true)}>×</button>
        </header>
        <div className="cart-items" hidden={!items.length}>
          {items.map((course) => (
            <article className="cart-item" key={course.id}>
              <div className="cart-item-info"><h3 className="cart-item-title">{course.title}</h3><strong className="cart-item-price">{money.format(course.price)}</strong></div>
              <button className="cart-remove" type="button" aria-label={`Remove ${course.title} from cart`} onClick={() => handleRemove(course)}>×</button>
            </article>
          ))}
        </div>
        {!items.length && <div className="cart-empty"><span className="cart-empty-icon" aria-hidden="true">✦</span><strong>Your cart is ready for a course.</strong><p>Choose a course and it will appear here.</p><Link to="/courses" onClick={() => close()}>Explore courses</Link></div>}
        {items.length > 0 && <footer className="cart-panel-footer"><div className="cart-total-row"><span>Total</span><strong>{money.format(total)}</strong></div><button className="cart-buy-button" type="button" onClick={() => navigate('/checkout')}>Buy now</button><p className="cart-footer-note"><Link to="/cart" onClick={() => close()}>View cart</Link> · Your courses will be saved to My Courses.</p></footer>}
      </section>
      <button ref={launcherRef} className="cart-launcher" type="button" aria-expanded={open} aria-controls="learning-cart-panel" aria-label={`Open cart, ${items.length} ${items.length === 1 ? 'course' : 'courses'}`} onClick={() => setOpen((current) => !current)}>
        <svg className="cart-launcher-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 1.9-1.4L21 8H6" /><circle cx="10" cy="20" r="1.2" /><circle cx="18" cy="20" r="1.2" /></svg>
        <span>Cart</span><span className="cart-count" aria-live="polite" aria-atomic="true">{items.length}</span>
      </button>
    </div>
  );
}

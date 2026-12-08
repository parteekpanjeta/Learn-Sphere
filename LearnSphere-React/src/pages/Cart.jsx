import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../components/Modal.jsx';
import { useCart } from '../hooks/useCart.js';
import { useToast } from '../hooks/useToast.js';

export default function Cart() {
  const { items, total, removeItem } = useCart();
  const { showToast } = useToast();
  const [pendingCourse, setPendingCourse] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const closeModal = useCallback(() => { setModalOpen(false); setPendingCourse(null); }, []);
  const requestRemove = useCallback((course) => { setPendingCourse(course); setModalOpen(true); }, []);
  const confirmRemove = useCallback(() => {
    if (pendingCourse) {
      removeItem(pendingCourse.id);
      showToast(`${pendingCourse.title} removed from your cart.`);
    }
    closeModal();
  }, [closeModal, pendingCourse, removeItem, showToast]);

  return (
    <>
      <section className="page-heading"><div className="container page-heading-grid"><div><p className="eyebrow">YOUR SELECTION</p><h1>Your cart</h1><p>Review the courses you selected.</p></div></div></section>
      <section className="section"><div className="container">
        {items.length === 0 ? <div className="cart-page-empty"><span className="cart-empty-icon" aria-hidden="true">✦</span><h2>Your cart is ready for a course.</h2><p>Choose a course and it will appear here.</p><Link className="button" to="/courses">Explore courses</Link></div> : <>
          <div className="cart-items">{items.map((course) => <article className="cart-item" key={course.id}><div className="cart-item-info"><h3 className="cart-item-title">{course.title}</h3><strong className="cart-item-price">${course.price.toLocaleString('en-US')}</strong></div><button className="cart-remove" type="button" aria-label={`Remove ${course.title} from cart`} onClick={() => requestRemove(course)}>×</button></article>)}</div>
          <aside className="cart-page-summary"><p className="eyebrow">ORDER SUMMARY</p><h2>Your courses</h2><div className="cart-page-total"><span>{items.length} {items.length === 1 ? 'course' : 'courses'}</span><strong>${total.toLocaleString('en-US')}</strong></div><Link className="button" to="/checkout">Continue to checkout</Link></aside>
        </>}
      </div></section>
      <Modal isOpen={modalOpen} title="Remove this course?" onClose={closeModal} onConfirm={confirmRemove} confirmLabel="Remove course"><p>{pendingCourse?.title} will be removed from your cart.</p></Modal>
    </>
  );
}

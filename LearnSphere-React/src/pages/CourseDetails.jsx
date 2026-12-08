import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Loader from '../components/Loader.jsx';
import { useCart } from '../hooks/useCart.js';
import { useFetch } from '../hooks/useFetch.js';
import { useToast } from '../hooks/useToast.js';
import { getCourse } from '../services/courseService.js';
import { addEnrollment, getEnrollments } from '../utils/storage.js';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('outcomes');
  const [enrollmentMessage, setEnrollmentMessage] = useState('');
  const fetchCourse = useCallback(({ signal }) => getCourse(id, { signal }), [id]);
  const { data: course, loading, error, retry } = useFetch(fetchCourse);
  const { addItem, ids } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = useCallback(() => {
    if (!course) return;
    const alreadyAdded = ids.includes(course.id);
    addItem(course.id);
    showToast(alreadyAdded ? `${course.title} is already in your cart.` : `${course.title} added to your cart.`);
  }, [addItem, course, ids, showToast]);

  const handleEnroll = useCallback(() => {
    if (!course) return;
    const alreadyEnrolled = getEnrollments().includes(course.id);
    if (!alreadyEnrolled) addEnrollment(course.id);
    setEnrollmentMessage(alreadyEnrolled ? `${course.title} is already in your courses.` : `${course.title} added to your courses!`);
  }, [course]);

  const handleBuyNow = useCallback(() => {
    if (!course) return;
    addItem(course.id);
    navigate('/checkout');
  }, [addItem, course, navigate]);

  if (loading) return <Loader label="Loading course details…" />;
  if (error) return <div className="container section"><ErrorMessage message={error} onRetry={retry} /></div>;
  if (!course) return <div className="container section"><h1>Course not found.</h1><p>This course is not in the catalog.</p><Link className="button" to="/courses">Browse courses</Link></div>;

  return (
    <>
      <section className="section detail-hero"><div className="container detail-grid">
        <div className={`detail-image image-${course.image}`} role="img" aria-label={`${course.title} course image`} />
        <div className="detail-info"><p className="eyebrow">{course.category} - Autumn cohort</p><h1>{course.title}</h1><p className="muted">{course.detailDescription}</p>
          <div className="facts"><strong>{course.duration}</strong> - <span>{course.hours}</span> - <span>Rating {course.rating}</span></div>
          <p>Instructor: <span>{course.instructor}</span></p><p className="price">{money.format(course.price)} USD</p>
          <div className="course-purchase-actions"><button className="button" type="button" onClick={handleEnroll}>Buy now - {money.format(course.price)}</button><button className="cart-add-button" type="button" onClick={handleAddToCart}>Add to cart</button><button className="button secondary" type="button" onClick={handleBuyNow}>Checkout</button></div>
          {enrollmentMessage && <div className="enrollment-feedback" role="status" aria-live="polite"><span>{enrollmentMessage}</span><Link to="/my-courses">View My Courses</Link></div>}
        </div>
      </div></section>
      <section className="section"><div className="container">
        <div className="course-tabs" role="tablist" aria-label="Course information">
          <button id="outcomes-tab" type="button" role="tab" aria-selected={activeTab === 'outcomes'} aria-controls="outcomes-panel" onClick={() => setActiveTab('outcomes')}>Learning outcomes</button>
          <button id="curriculum-tab" type="button" role="tab" aria-selected={activeTab === 'curriculum'} aria-controls="curriculum-panel" onClick={() => setActiveTab('curriculum')}>Curriculum</button>
        </div>
        {activeTab === 'outcomes' ? <section className="course-tab-panel" id="outcomes-panel" role="tabpanel" aria-labelledby="outcomes-tab"><p className="eyebrow">Learning outcomes</p><h2>What you will learn</h2><ul className="simple-list">{course.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul></section> : <section className="course-tab-panel" id="curriculum-panel" role="tabpanel" aria-labelledby="curriculum-tab"><p className="eyebrow">Course plan</p><h2>Curriculum</h2>{course.lessons.map(([title, weeks]) => <div className="lesson" key={title}><span>{title}</span><span>{weeks}</span></div>)}</section>}
      </div></section>
      <section className="section"><div className="container cta"><h2>{course.ctaTitle}</h2><p>{course.ctaDescription}</p><button className="button" type="button" onClick={handleEnroll}>Buy course - {money.format(course.price)}</button></div></section>
    </>
  );
}

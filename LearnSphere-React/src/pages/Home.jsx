import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/learnsphere-hero.png';
import CourseCard from '../components/CourseCard.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import InstructorCard from '../components/InstructorCard.jsx';
import Loader from '../components/Loader.jsx';
import { useCart } from '../hooks/useCart.js';
import { useFetch } from '../hooks/useFetch.js';
import { useToast } from '../hooks/useToast.js';
import { getCourses, getInstructors, getLearningQuote } from '../services/courseService.js';

export default function Home() {
  const coursesFetcher = useCallback(({ signal }) => getCourses({ signal }), []);
  const instructorsFetcher = useCallback(({ signal }) => getInstructors({ signal }), []);
  const quoteFetcher = useCallback(({ signal }) => getLearningQuote({ signal }), []);
  const coursesState = useFetch(coursesFetcher);
  const instructorsState = useFetch(instructorsFetcher);
  const quoteState = useFetch(quoteFetcher);
  const { addItem, ids } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = useCallback((course) => {
    const alreadyAdded = ids.includes(course.id);
    addItem(course.id);
    showToast(alreadyAdded ? `${course.title} is already in your cart.` : `${course.title} added to your cart.`);
  }, [addItem, ids, showToast]);

  const featuredCourses = (coursesState.data || []).slice(0, 3);
  const faculty = instructorsState.data || [];

  return (
    <>
      <section className="hero"><div className="container hero-grid">
        <div className="hero-copy"><p className="eyebrow">Thoughtful online learning</p><h1>Study what moves the world forward.</h1><p>Short, practical programs led by people doing the work.</p><div className="hero-buttons"><Link className="button" to="/courses">Explore courses</Link><a className="button secondary" href="#benefits">Learn more</a></div></div>
        <img className="hero-image" src={heroImage} alt="Student studying in a university library" />
      </div></section>

      <section className="container stats" aria-label="LearnSphere statistics"><div className="stat"><strong>42</strong><span>Courses</span></div><div className="stat"><strong>18k</strong><span>Learners</span></div><div className="stat"><strong>24</strong><span>Instructors</span></div><div className="stat"><strong>4.9</strong><span>Average rating</span></div></section>

      <section className="section"><div className="container">
        <div className="section-heading"><div><p className="eyebrow">Featured courses</p><h2>Learn by doing.</h2></div><Link className="text-link" to="/courses">View all courses</Link></div>
        {coursesState.loading && <Loader label="Loading courses…" />}
        {!coursesState.loading && coursesState.error && <ErrorMessage message={coursesState.error} onRetry={coursesState.retry} />}
        {!coursesState.loading && !coursesState.error && <div className="course-grid">{featuredCourses.map((course) => <CourseCard key={course.id} course={course} onAddToCart={handleAddToCart} />)}</div>}
      </div></section>

      <section className="section"><div className="container"><p className="eyebrow">Browse by subject</p><h2>Choose your direction.</h2><div className="category-grid"><article className="category"><h3>Technology</h3><p>Build modern systems.</p></article><article className="category"><h3>Design</h3><p>Create useful experiences.</p></article><article className="category"><h3>Leadership</h3><p>Help people do their best work.</p></article><article className="category"><h3>Business</h3><p>Make informed decisions.</p></article></div></div></section>

      <section id="benefits" className="section benefits"><div className="container benefit-grid"><div><p className="eyebrow">Why LearnSphere</p><h2>Less watching. More becoming.</h2></div><ul className="benefit-list"><li>Weekly practical workshops</li><li>Feedback from working experts</li><li>Small, supportive cohorts</li><li>A portfolio-ready final project</li></ul></div></section>

      <section className="section"><div className="container">
        <div className="section-heading"><div><p className="eyebrow">Our faculty</p><h2>Learn from experience.</h2></div><Link className="text-link" to="/instructors">Meet the faculty</Link></div>
        {instructorsState.loading && <Loader label="Loading faculty…" />}
        {!instructorsState.loading && instructorsState.error && <ErrorMessage message={instructorsState.error} onRetry={instructorsState.retry} />}
        {!instructorsState.loading && !instructorsState.error && <div className="instructor-grid">{faculty.map((instructor) => <InstructorCard key={instructor.id} instructor={instructor} compact />)}</div>}
      </div></section>

      <section className="testimonial"><div className="container"><p className="eyebrow">FROM THE COMMUNITY</p><blockquote>{quoteState.data?.quote || '“The work felt close to real life. I left with a point of view—not just another certificate.”'}</blockquote><p className="muted">{quoteState.data ? `— ${quoteState.data.author}` : '— Lina Verma, Product Manager'}</p></div></section>

      <section className="section"><div className="container cta home-cta"><div><p className="cta-label">Your next chapter</p><h2>Make space for the work<br />you want to do.</h2><p>Browse the next cohort and find a course that meets you where you are.</p></div><Link className="cta-button" to="/signup">Start learning →</Link></div></section>
    </>
  );
}

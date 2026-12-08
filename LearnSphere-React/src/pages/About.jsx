import { Link } from 'react-router-dom';
import heroImage from '../assets/learnsphere-hero.png';

export default function About() {
  return (
    <>
      <section className="page-heading"><div className="container page-heading-grid"><div><h1>About LearnSphere.</h1><p>Practical education designed around curiosity, craft, and meaningful progress.</p></div></div></section>
      <section className="section"><div className="container about-intro"><img src={heroImage} alt="Student learning in a modern library" /><div><p className="eyebrow">Our purpose</p><h2>Learning should lead somewhere.</h2><p>LearnSphere brings working experts and motivated learners together through focused online courses.</p><p>Our programs combine clear teaching, practical projects, useful feedback, and small learning communities.</p></div></div></section>
      <section className="section"><div className="container"><p className="eyebrow">What guides us</p><h2>Simple principles.</h2><div className="value-grid"><article className="value-card"><h3>Useful knowledge</h3><p>Every lesson connects ideas to real work.</p></article><article className="value-card"><h3>Human feedback</h3><p>Learners improve through thoughtful guidance.</p></article><article className="value-card"><h3>Steady progress</h3><p>Small, consistent steps create lasting skill.</p></article></div></div></section>
      <section className="section"><div className="container stats"><div className="stat"><strong>42</strong><span>Courses</span></div><div className="stat"><strong>24</strong><span>Instructors</span></div><div className="stat"><strong>18k</strong><span>Learners</span></div><div className="stat"><strong>4.9</strong><span>Average rating</span></div></div></section>
      <section className="section"><div className="container cta"><h2>Learn with purpose.</h2><p>Explore practical courses designed to move your work forward.</p><Link className="button" to="/courses">Browse courses</Link></div></section>
    </>
  );
}

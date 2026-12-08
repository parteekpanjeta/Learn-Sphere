import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import InstructorCard from '../components/InstructorCard.jsx';
import Loader from '../components/Loader.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { getInstructors } from '../services/courseService.js';

export default function Instructors() {
  const fetchInstructors = useCallback(({ signal }) => getInstructors({ signal }), []);
  const { data, loading, error, retry } = useFetch(fetchInstructors);

  return (
    <>
      <section className="page-heading"><div className="container page-heading-grid"><div><h1>Learn from experience.</h1><p>Working experts who bring current questions into every course.</p></div></div></section>
      <section className="section"><div className="container">
        {loading && <Loader label="Loading faculty…" />}
        {!loading && error && <ErrorMessage message={error} onRetry={retry} />}
        {!loading && !error && <div className="instructor-grid">{(data || []).map((instructor) => <InstructorCard key={instructor.id} instructor={instructor} />)}</div>}
      </div></section>
      <section className="section"><div className="container cta"><h2>Interested in teaching?</h2><p>We work with thoughtful practitioners to create focused courses.</p><Link className="button" to="/contact">Contact us</Link></div></section>
    </>
  );
}

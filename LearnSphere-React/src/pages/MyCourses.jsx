import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Loader from '../components/Loader.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useFetch } from '../hooks/useFetch.js';
import { getCourses } from '../services/courseService.js';
import { getEnrollments, STORAGE_KEYS } from '../utils/storage.js';

export default function MyCourses() {
  const { user } = useAuth();
  const [enrolledIds, setEnrolledIds] = useState(getEnrollments);
  const fetchCourses = useCallback(({ signal }) => getCourses({ signal }), []);
  const { data, loading, error, retry } = useFetch(fetchCourses);
  const courses = useMemo(() => data || [], [data]);
  const enrolledCourses = useMemo(() => enrolledIds.map((id) => courses.find((course) => course.id === id)).filter(Boolean), [courses, enrolledIds]);
  const totalWeeks = useMemo(() => enrolledCourses.reduce((sum, course) => sum + course.weeks, 0), [enrolledCourses]);
  const subjectCount = useMemo(() => new Set(enrolledCourses.map((course) => course.category)).size, [enrolledCourses]);
  const featuredCourse = enrolledCourses.at(-1);

  useEffect(() => {
    const syncEnrollments = (event) => {
      if (event.key === STORAGE_KEYS.enrollments) setEnrolledIds(getEnrollments());
    };
    window.addEventListener('storage', syncEnrollments);
    return () => window.removeEventListener('storage', syncEnrollments);
  }, []);

  return (
    <>
      <section className="dashboard-heading"><div className="container dashboard-heading-inner"><div><p className="eyebrow">STUDENT DASHBOARD</p><h1>{user?.name ? `Welcome back, ${user.name.trim().split(/\s+/)[0]}` : 'Welcome to your dashboard'}</h1><p className="dashboard-intro">Your courses and learning plans, all in one place.</p></div><Link className="button secondary" to="/courses">Browse all courses</Link></div></section>
      <section className="dashboard-overview" aria-labelledby="overview-heading"><div className="container"><div className="dashboard-section-heading"><div><p className="eyebrow">LEARNING SUMMARY</p><h2 id="overview-heading">Learning overview</h2></div><Link className="dashboard-text-link" to="/courses">Find your next course <span aria-hidden="true">→</span></Link></div>
        <div className="dashboard-stats" aria-live="polite"><article className="dashboard-stat"><span className="dashboard-stat-icon" aria-hidden="true">01</span><p>Enrolled courses</p><strong>{String(enrolledCourses.length).padStart(2, '0')}</strong></article><article className="dashboard-stat"><span className="dashboard-stat-icon" aria-hidden="true">02</span><p>Weeks of curriculum</p><strong>{String(totalWeeks).padStart(2, '0')}</strong></article><article className="dashboard-stat"><span className="dashboard-stat-icon" aria-hidden="true">03</span><p>Subject areas</p><strong>{String(subjectCount).padStart(2, '0')}</strong></article></div>
        {featuredCourse && <article className="dashboard-spotlight"><div className="spotlight-copy"><p className="eyebrow">YOUR CLASSROOM</p><h2>{featuredCourse.title}</h2><p>{featuredCourse.category} course · {featuredCourse.duration}. Review the curriculum and learning outcomes.</p></div><Link className="button" to={`/courses/${featuredCourse.id}`}>Open course</Link></article>}
      </div></section>
      <section className="section my-courses-section" aria-labelledby="my-courses-heading"><div className="container"><div className="my-courses-toolbar"><div><p className="eyebrow">YOUR CLASSROOM</p><h2 id="my-courses-heading">My courses</h2></div><p className="course-count" aria-live="polite">{enrolledCourses.length} {enrolledCourses.length === 1 ? 'course' : 'courses'}</p></div>
        {loading && <Loader label="Loading your courses…" />}{!loading && error && <ErrorMessage message={error} onRetry={retry} />}
        {!loading && !error && enrolledCourses.length === 0 && <div className="my-courses-empty"><span className="empty-mark" aria-hidden="true">+</span><h3>Your learning journey starts here.</h3><p>Courses you enroll in will appear here, ready when you are.</p><Link className="button" to="/courses">Explore courses</Link></div>}
        {!loading && !error && enrolledCourses.length > 0 && <div className="my-courses-grid">{enrolledCourses.map((course) => <article className="my-course-card" key={course.id}><div className={`course-image image-${course.image}`} role="img" aria-label={`${course.title} course image`} /><div className="my-course-content"><div className="my-course-topline"><p className="my-course-category">{course.category}</p><span className="enrolled-badge">Enrolled</span></div><h3>{course.title}</h3><p className="my-course-description">{course.cardDescription}</p><div className="my-course-footer"><span className="my-course-meta">{course.duration} · ${course.price.toLocaleString('en-US')}</span><Link className="continue-link" to={`/courses/${course.id}`}>View course</Link></div></div></article>)}</div>}
      </div></section>
    </>
  );
}

import { Link } from 'react-router-dom';

export default function PagePlaceholder({ title, summary, children }) {
  return (
    <>
      <section className="page-heading">
        <div className="container page-heading-grid">
          <div><h1>{title}</h1><p>{summary}</p></div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {children || <p>Page content is being migrated from the original LearnSphere site.</p>}
          <p><Link className="button" to="/courses">Browse courses</Link></p>
        </div>
      </section>
    </>
  );
}

import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about"><Link className="brand" to="/">LearnSphere</Link><p>Practical online education for curious, ambitious learners.</p></div>
          <div className="footer-column"><h3>Learning</h3><Link to="/courses">Browse courses</Link><Link to="/courses/ai">Course details</Link><Link to="/instructors">Faculty</Link><Link to="/cart">Your cart</Link></div>
          <div className="footer-column"><h3>Company</h3><Link to="/about">About us</Link><Link to="/contact">Careers</Link><Link to="/signup">Join LearnSphere</Link></div>
          <div className="footer-column"><h3>Connect</h3><div className="connect-links"><Link to="/contact">Contact us</Link><a href="mailto:hello@learnsphere.edu">Email</a></div></div>
        </div>
        <div className="footer-bottom"><span>© 2026 LearnSphere. All rights reserved.</span><div className="legal-links"><Link to="/contact">Privacy Policy</Link><Link to="/contact">Terms of Service</Link></div></div>
      </div>
    </footer>
  );
}

import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import ProfileMenu from './ProfileMenu.jsx';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/courses', label: 'Courses' },
  { to: '/instructors', label: 'Faculty' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ theme, onThemeChange }) {
  const { user } = useAuth();

  return (
    <header className="site-header">
      <div className="container nav-row">
        <NavLink className="brand" to="/">LearnSphere</NavLink>
        <nav className="main-nav" aria-label="Main navigation">
          {links.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'active' : undefined)}>{label}</NavLink>
          ))}
          {user && <NavLink to="/my-courses" className={({ isActive }) => `account-nav-link${isActive ? ' active' : ''}`}>My Courses</NavLink>}
        </nav>
        <div className="header-actions">
          <label className="theme-switch" htmlFor="theme-toggle">Dark mode</label>
          <input id="theme-toggle" className="theme-toggle-control" type="checkbox" checked={theme === 'dark'} onChange={onThemeChange} aria-label="Toggle dark mode" />
          {user ? <ProfileMenu /> : (
            <>
              <NavLink className="button secondary auth-action" to="/login">Log in</NavLink>
              <NavLink className="button auth-action" to="/signup">Join</NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

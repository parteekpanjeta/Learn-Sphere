import { useCallback, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { useToast } from '../hooks/useToast.js';

export default function ProfileMenu() {
  const { user, setUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const menuRef = useRef(null);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (menuRef.current?.open && !menuRef.current.contains(event.target)) menuRef.current.open = false;
    };
    document.addEventListener('click', closeOnOutsideClick);
    return () => document.removeEventListener('click', closeOnOutsideClick);
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
    showToast('You have been logged out.', 'success');
    navigate('/login?logged-out=1');
  }, [navigate, setUser, showToast]);

  if (!user) return null;
  const firstName = user.name.trim().split(/\s+/)[0];

  return (
    <details className="profile-menu" ref={menuRef}>
      <summary aria-label={`Open ${user.name}'s profile menu`}>
        <span className="profile-avatar profile-avatar-initial" aria-hidden="true">{firstName.slice(0, 1).toUpperCase()}</span>
        <span className="profile-name">{firstName}</span>
        <span className="profile-chevron" aria-hidden="true" />
      </summary>
      <div className="profile-dropdown">
        <p className="profile-dropdown-heading">LEARNER ACCOUNT</p>
        <Link className="profile-dropdown-link" to="/my-courses">My Courses</Link>
        <Link className="profile-dropdown-link" to="/courses">Browse courses</Link>
        <button className="profile-logout" type="button" onClick={handleLogout}>Log out</button>
      </div>
    </details>
  );
}

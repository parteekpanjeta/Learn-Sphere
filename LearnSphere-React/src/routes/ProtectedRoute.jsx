import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import Loader from '../components/Loader.jsx';

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (user === undefined) return <Loader label="Checking your account…" />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return children;
}

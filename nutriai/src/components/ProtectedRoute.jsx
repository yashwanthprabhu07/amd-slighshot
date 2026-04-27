import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

export default function ProtectedRoute({ children }) {
  const { user, profile } = useAuth();

  if (user === undefined) return <LoadingSpinner />;
  if (!user) return <Navigate to="/" replace />;
  if (user && !profile?.onboarded) return <Navigate to="/onboarding" replace />;

  return children;
}

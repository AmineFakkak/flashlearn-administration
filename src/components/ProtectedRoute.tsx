// Protected Route - component bach n7afdo 3la pages
// Kaychecki ila user authenticated, ila la kayredih l login
import { Navigate } from 'react-router-dom';
import { ROUTES } from '@/utils/constants';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  // Check f localStorage ila user dakhel
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  // Ila machi authenticated, nrediw l login
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  // Ila authenticated, nwriw l page
  return <>{children}</>;
}

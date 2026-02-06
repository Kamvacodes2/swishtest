import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

interface AuthenticatedRouteProps {
  requiredRole?: 'tenantAdmin' | 'platformAdmin'; // Optional: specify required role
}

const AuthenticatedRoute: React.FC<AuthenticatedRouteProps> = ({ requiredRole }) => {
  const { isLoggedIn, userRole, loading } = useAuth(); // Assuming useAuth provides a loading state

  // In a real app, you might want to show a loading spinner here
  // while checking authentication status. For MVP, we'll assume
  // auth state is resolved quickly.
  if (loading) {
    return <div>Loading authentication...</div>;
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && userRole !== requiredRole) {
    // If a specific role is required and the user doesn't have it
    // Navigate to a forbidden page or dashboard, or just login
    return <Navigate to="/dashboard" replace />; // Redirect to dashboard if not authorized for specific role
  }

  return <Outlet />;
};

export default AuthenticatedRoute;

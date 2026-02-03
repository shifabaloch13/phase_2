import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthService from '../services/auth-service';

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode; // Component to show while checking authentication
  redirectTo?: string; // Where to redirect if not authenticated (default: '/signin')
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  fallback = <div>Loading...</div>,
  redirectTo = '/signin'
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null); // null means checking
  const router = useRouter();

  useEffect(() => {
    const checkAuthStatus = async () => {
      // Check if user is authenticated
      const authStatus = AuthService.isAuthenticated();

      if (!authStatus) {
        // Redirect to sign-in page
        const callbackUrl = window.location.pathname + window.location.search;
        router.push(`${redirectTo}?callbackUrl=${encodeURIComponent(callbackUrl)}`);
        setIsAuthenticated(false);
      } else {
        setIsAuthenticated(true);
      }
    };

    checkAuthStatus();
  }, [router, redirectTo]);

  // Show fallback while checking authentication status
  if (isAuthenticated === null) {
    return fallback;
  }

  // If authenticated, render the protected content
  if (isAuthenticated) {
    return <>{children}</>;
  }

  // If not authenticated, don't render anything (redirect happened in effect)
  return null;
};

export default ProtectedRoute;

// Higher-order component version
export const withAuthProtection = (
  WrappedComponent: React.ComponentType<any>,
  options: Omit<ProtectedRouteProps, 'children'> = {}
) => {
  const AuthenticatedComponent: React.FC<any> = (props) => {
    return (
      <ProtectedRoute {...options}>
        <WrappedComponent {...props} />
      </ProtectedRoute>
    );
  };

  // Copy static methods from wrapped component
  const copyStaticMethods = (target: any, source: any) => {
    Object.getOwnPropertyNames(source).forEach(name => {
      if (name !== 'constructor' && name !== 'displayName' && name !== 'name') {
        target[name] = source[name];
      }
    });
  };

  copyStaticMethods(AuthenticatedComponent, WrappedComponent);

  // Set display name for easier debugging
  const displayName = WrappedComponent.displayName || WrappedComponent.name || 'Component';
  AuthenticatedComponent.displayName = `withAuthProtection(${displayName})`;

  return AuthenticatedComponent;
};
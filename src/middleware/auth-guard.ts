import { NextRequest, NextResponse } from 'next/server';
import AuthService from '../services/auth-service';

/**
 * Authentication guard middleware to protect routes
 * Checks for valid JWT token before allowing access to protected routes
 */

export function authGuard(request: NextRequest): NextResponse | null {
  // Define protected routes that require authentication
  const protectedRoutes = ['/dashboard', '/profile', '/settings', '/api/users'];

  // Check if the current route is protected
  const isProtectedRoute = protectedRoutes.some(route =>
    request.nextUrl.pathname.startsWith(route)
  );

  if (isProtectedRoute) {
    // Check if user is authenticated
    const token = AuthService.getAccessToken();

    if (!token || AuthService.isTokenExpired(token)) {
      // Redirect to sign-in page if not authenticated
      const signInUrl = new URL('/signin', request.url);
      signInUrl.searchParams.set('callbackUrl', request.nextUrl.pathname);

      return NextResponse.redirect(signInUrl);
    }
  }

  // Allow the request to continue if authenticated or not a protected route
  return null;
}

/**
 * Higher-order function to create an auth guard for specific routes
 */
export function createAuthGuard(protectedRoutes: string[]) {
  return function(request: NextRequest): NextResponse | null {
    const isProtectedRoute = protectedRoutes.some(route =>
      request.nextUrl.pathname.startsWith(route)
    );

    if (isProtectedRoute) {
      // Check if user is authenticated
      const token = AuthService.getAccessToken();

      if (!token || AuthService.isTokenExpired(token)) {
        // Redirect to sign-in page if not authenticated
        const signInUrl = new URL('/signin', request.url);
        signInUrl.searchParams.set('callbackUrl', request.nextUrl.pathname);

        return NextResponse.redirect(signInUrl);
      }
    }

    // Allow the request to continue if authenticated or not a protected route
    return null;
  };
}

/**
 * Check if user is authenticated (can be used in components or API routes)
 */
export function isAuthenticated(): boolean {
  return AuthService.isAuthenticated();
}

/**
 * Get user information from token
 */
export function getCurrentUser() {
  if (!isAuthenticated()) {
    return null;
  }

  return {
    id: AuthService.getUserId(),
    email: AuthService.getUserEmail(),
    info: AuthService.getUserInfo()
  };
}
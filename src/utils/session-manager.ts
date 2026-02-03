import AuthService from '../services/auth-service';

/**
 * Session Manager utility for handling session persistence across browser restarts
 */
class SessionManager {
  private static readonly SESSION_CHECK_INTERVAL = 60000; // 1 minute
  private static checkIntervalId: NodeJS.Timeout | null = null;

  /**
   * Initialize session management
   * Sets up token validation and refresh mechanisms
   */
  static initialize(): void {
    // Check if user is already authenticated on initialization
    if (this.hasStoredSession()) {
      // Validate stored tokens
      const token = AuthService.getAccessToken();
      if (token && !AuthService.isTokenExpired(token)) {
        // Session is valid
        console.log('Session restored from stored tokens');
      } else {
        // Token is expired, try to refresh
        this.attemptTokenRefresh();
      }
    }

    // Set up periodic session validation
    this.startSessionMonitoring();
  }

  /**
   * Check if there's a stored session (tokens exist in storage)
   */
  static hasStoredSession(): boolean {
    const accessToken = AuthService.getAccessToken();
    const refreshToken = AuthService.getRefreshToken();

    return !!accessToken || !!refreshToken;
  }

  /**
   * Restore session from stored tokens
   */
  static async restoreSession(): Promise<boolean> {
    const token = AuthService.getAccessToken();
    if (token && !AuthService.isTokenExpired(token)) {
      return true;
    }

    // If access token is expired, try to refresh it
    return await this.attemptTokenRefresh();
  }

  /**
   * Attempt to refresh tokens if refresh token exists
   */
  static async attemptTokenRefresh(): Promise<boolean> {
    const refreshToken = AuthService.getRefreshToken();

    if (!refreshToken) {
      console.log('No refresh token available for session restoration');
      return false;
    }

    try {
      const newToken = await AuthService.refreshAccessToken();
      return !!newToken;
    } catch (error) {
      console.error('Failed to refresh token:', error);
      return false;
    }
  }

  /**
   * Start monitoring session validity
   */
  static startSessionMonitoring(): void {
    if (this.checkIntervalId) {
      clearInterval(this.checkIntervalId);
    }

    this.checkIntervalId = setInterval(() => {
      this.validateSession();
    }, this.SESSION_CHECK_INTERVAL);
  }

  /**
   * Validate current session and take appropriate action
   */
  static validateSession(): void {
    const token = AuthService.getAccessToken();

    if (!token) {
      // No token - session is not active
      return;
    }

    if (AuthService.isTokenExpired(token)) {
      // Token is expired
      console.log('Session token has expired');

      // Try to refresh
      this.attemptTokenRefresh();
    } else if (AuthService.isTokenAboutToExpire(token)) {
      // Token is about to expire, initiate refresh
      console.log('Session token is about to expire, initiating refresh');
      this.attemptTokenRefresh();
    }
  }

  /**
   * Clear the current session
   */
  static clearSession(): void {
    AuthService.signOut();

    if (this.checkIntervalId) {
      clearInterval(this.checkIntervalId);
      this.checkIntervalId = null;
    }
  }

  /**
   * Get session status information
   */
  static getSessionStatus(): {
    isAuthenticated: boolean;
    tokenExpiry: Date | null;
    timeUntilExpiry: number | null; // in milliseconds
    isAboutToExpire: boolean;
  } {
    const isAuthenticated = AuthService.isAuthenticated();
    const token = AuthService.getAccessToken();
    const tokenExpiry = null; // With HttpOnly cookies, we don't have access to token expiration

    let timeUntilExpiry: number | null = null;
    let isAboutToExpire = false;

    // With HttpOnly cookies, we can't check token expiration client-side
    // The actual validation happens on the server with each API request
    isAboutToExpire = false;

    return {
      isAuthenticated,
      tokenExpiry,
      timeUntilExpiry,
      isAboutToExpire
    };
  }

  /**
   * Get user information from the current session
   */
  static getCurrentUser() {
    if (!AuthService.isAuthenticated()) {
      return null;
    }

    return {
      id: AuthService.getUserId(),
      email: AuthService.getUserEmail(),
      info: AuthService.getUserInfo()
    };
  }

  /**
   * Stop session monitoring
   */
  static stopSessionMonitoring(): void {
    if (this.checkIntervalId) {
      clearInterval(this.checkIntervalId);
      this.checkIntervalId = null;
    }
  }
}

// Initialize session manager when module is loaded
if (typeof window !== 'undefined') {
  // Initialize after a slight delay to ensure DOM is ready
  window.addEventListener('load', () => {
    SessionManager.initialize();
  });

  // Clean up on page unload
  window.addEventListener('beforeunload', () => {
    SessionManager.stopSessionMonitoring();
  });
}

export default SessionManager;
import Cookies from 'js-cookie';

/**
 * Token storage service for managing user information with HttpOnly cookie support
 * Access tokens are stored in HttpOnly cookies and not accessible to JavaScript
 * Only user information is stored locally for client-side use
 */

class TokenStorage {
  private static ACCESS_TOKEN_KEY = 'access_token';
  private static ACCESS_TOKEN_COOKIE = 'token'; // For middleware compatibility
  private static REFRESH_TOKEN_COOKIE = 'refresh_token';
  private static USER_INFO_KEY = 'user_info';

  /**
   * Store access token in localStorage and cookie for middleware compatibility
   */
  static storeAccessToken(token: string): void {
    // With HttpOnly cookies, we don't store the actual token in JavaScript
    // The token is handled by the browser automatically
    // We only store user info extracted from the token
    console.warn('Access tokens are stored in HttpOnly cookies and should not be stored in localStorage');
  }

  /**
   * Store refresh token in HttpOnly cookie
   */
  static storeRefreshToken(token: string): void {
    // HttpOnly cookies can't be set from JavaScript
    // This is handled by the backend server
    console.warn('HttpOnly cookies must be set by the server, not client-side JavaScript.');
  }

  /**
   * Store both access and refresh tokens
   */
  static storeTokens(accessToken: string, refreshToken: string = ''): void {
    // With HttpOnly cookies, we only store user information locally
    // The actual tokens are stored in HttpOnly cookies by the backend
    if (accessToken) {
      // Decode the token to get user info and store it
      try {
        const base64Url = accessToken.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));

        const userInfo = JSON.parse(jsonPayload);
        this.storeUserInfo(userInfo);
      } catch (e) {
        console.warn('Could not decode token to store user info');
      }
    }
  }

  /**
   * Store user information
   */
  static storeUserInfo(userInfo: any): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.USER_INFO_KEY, JSON.stringify(userInfo));
    }
  }

  /**
   * Get access token from localStorage (preferably) or cookie
   */
  static getAccessToken(): string | null {
    // With HttpOnly cookies, tokens are not accessible to JavaScript
    // Return null since the token is handled by the browser automatically
    return null;
  }

  /**
   * Get refresh token from cookie
   */
  static getRefreshToken(): string | null {
    // With HttpOnly cookies, refresh tokens are not accessible to JavaScript
    // Return null since the token is handled by the browser automatically
    return null;
  }

  /**
   * Get user information from localStorage
   */
  static getUserInfo(): any {
    if (typeof window !== 'undefined') {
      const userInfoStr = localStorage.getItem(this.USER_INFO_KEY);
      return userInfoStr ? JSON.parse(userInfoStr) : null;
    }
    return null;
  }

  /**
   * Remove access token from localStorage and cookie
   */
  static removeAccessToken(): void {
    // With HttpOnly cookies, we don't manage access tokens on the client side
    // The token removal is handled by the server during logout
    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.ACCESS_TOKEN_KEY);
      Cookies.remove(this.ACCESS_TOKEN_COOKIE);
    }
  }

  /**
   * Remove refresh token from cookie
   */
  static removeRefreshToken(): void {
    // With HttpOnly cookies, we don't manage refresh tokens on the client side
    // The token removal is handled by the server during logout
    Cookies.remove(this.REFRESH_TOKEN_COOKIE);
  }

  /**
   * Remove user information from localStorage
   */
  static removeUserInfo(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.USER_INFO_KEY);
    }
  }

  /**
   * Clear all stored tokens and user info
   */
  static clearAll(): void {
    this.removeAccessToken();
    this.removeRefreshToken();
    this.removeUserInfo();
    // The HttpOnly cookies themselves are cleared by the server during logout
  }

  /**
   * Check if HttpOnly cookies are supported
   */
  static isCookieSupported(): boolean {
    return typeof document !== 'undefined' && navigator.cookieEnabled;
  }

  /**
   * Get token expiration time
   */
  static getTokenExpiration(token: string | null): Date | null {
    // With HttpOnly cookies, we don't have access to the token directly
    // This method is not applicable with HttpOnly cookies
    return null;
  }

  /**
   * Check if token is expired
   */
  static isTokenExpired(token: string | null): boolean {
    // With HttpOnly cookies, we don't have access to the token directly
    // This method is not applicable with HttpOnly cookies
    return false;
  }

  /**
   * Check if refresh token is expired based on cookie expiration
   */
  static isRefreshTokenExpired(): boolean {
    // With HttpOnly cookies, we don't have access to refresh tokens directly
    // This method is not applicable with HttpOnly cookies
    return false;
  }
}

export default TokenStorage;
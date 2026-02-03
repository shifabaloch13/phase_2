import { jwtDecode } from 'jwt-decode';
import ApiService from './api-service';

/**
 * Authentication service for handling HttpOnly cookie-based authentication
 */
class AuthService {
  private static readonly USER_INFO_KEY = 'user_info';

  /**
   * Store user information only (tokens are in HttpOnly cookies)
   */
  static storeTokens(accessToken: string, refreshToken: string = ''): void {
    // With HttpOnly cookies, we don't store tokens in local storage
    // Only store user info for client-side use
    if (accessToken) {
      this.storeUserInfo(this.decodeToken(accessToken));
    }
  }

  /**
   * Store user information directly without token decoding
   */
  static storeUserData(userData: any): void {
    this.storeUserInfo(userData);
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
   * Get access token from storage (should return null with HttpOnly cookies)
   */
  static getAccessToken(): string | null {
    // With HttpOnly cookies, tokens are not accessible to JavaScript
    // Return null since tokens are handled by the browser automatically
    return null;
  }

  /**
   * Get refresh token from storage (should return null with HttpOnly cookies)
   */
  static getRefreshToken(): string | null {
    // With HttpOnly cookies, tokens are not accessible to JavaScript
    return null;
  }

  /**
   * Get user information from storage
   */
  static getUserInfo(): any {
    if (typeof window !== 'undefined') {
      const userInfoStr = localStorage.getItem(this.USER_INFO_KEY);
      return userInfoStr ? JSON.parse(userInfoStr) : null;
    }
    return null;
  }

  /**
   * Check if access token is expired
   */
  static isTokenExpired(token: string | null): boolean {
    if (!token) return true;

    try {
      const decoded: any = jwtDecode(token);
      const currentTime = Date.now() / 1000;
      return decoded.exp ? decoded.exp < currentTime : true;
    } catch (error) {
      console.error('Error decoding token:', error);
      return true;
    }
  }

  /**
   * Check if user is authenticated
   */
  static isAuthenticated(): boolean {
    // With HttpOnly cookies, we can't directly check the token
    // Instead, we should make an API call to verify session
    // For now, return true if we have user info stored
    return !!this.getUserInfo();
  }

  /**
   * Get user ID from token
   */
  static getUserId(): string | null {
    const userInfo = this.getUserInfo();
    if (userInfo) {
      return userInfo.id || userInfo.user_id || null;
    }
    return null;
  }

  /**
   * Get user email from token
   */
  static getUserEmail(): string | null {
    const userInfo = this.getUserInfo();
    if (userInfo) {
      return userInfo.email || null;
    }
    return null;
  }

  /**
   * Sign out user - clear all stored user info
   */
  static signOut(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.USER_INFO_KEY);
    }

    // With HttpOnly cookies, the actual token clearing happens on the backend
    // The browser will automatically clear the HttpOnly cookie upon logout API call
  }

  /**
   * Refresh access token using refresh token
   */
  static async refreshAccessToken(): Promise<string | null> {
    // With HttpOnly cookies, token refresh is handled by the backend
    // The browser automatically includes the refresh token in requests
    // For this implementation, we'll just return null as tokens are managed by the server
    return null;
  }

  /**
   * Get token with automatic refresh if needed
   */
  static async getToken(): Promise<string | null> {
    // With HttpOnly cookies, we don't have access to the token
    // The browser handles token inclusion automatically in requests
    return null;
  }

  /**
   * Decode token to get its payload without verification
   * Note: This is mainly for debugging since tokens are in HttpOnly cookies
   */
  static decodeToken(token: string): any | null {
    try {
      return jwtDecode(token);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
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
   * Check if token is about to expire (within 5 minutes)
   */
  static isTokenAboutToExpire(token: string | null): boolean {
    // With HttpOnly cookies, we don't have access to the token directly
    // This method is not applicable with HttpOnly cookies
    return false;
  }
}

export default AuthService;
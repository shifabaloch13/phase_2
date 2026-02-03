import { jest } from '@jest/globals';
import AuthService from '../../../src/services/auth-service';

// Mock localStorage
const localStorageMock = (() => {
  let store: any = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: any) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('Session Persistence Integration Tests', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  afterEach(() => {
    // Clean up after each test
    localStorage.clear();
  });

  test('should store and retrieve JWT token correctly', () => {
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

    AuthService.storeTokens(token);
    const retrievedToken = AuthService.getAccessToken();

    expect(retrievedToken).toBe(token);
  });

  test('should verify user is authenticated when valid token exists', () => {
    // Create a token that doesn't expire for a long time
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjk5OTk5OTk5OTl9.YW5vdGhlcl9zaWduYXR1cmVfdGhhdF93b250X3dvcmsgYnV0X3RoaXNfaXMgZGVzY3JpcHRpdmU';

    AuthService.storeTokens(token);
    const isAuthenticated = AuthService.isAuthenticated();

    expect(isAuthenticated).toBe(true);
  });

  test('should return false for authentication when no token exists', () => {
    const isAuthenticated = AuthService.isAuthenticated();

    expect(isAuthenticated).toBe(false);
  });

  test('should return false for authentication when token is expired', () => {
    // Create an expired token (exp set to past date)
    const expiredToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE1MTYyMzkwMjF9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c'; // exp is 1 second before iat

    AuthService.storeTokens(expiredToken);
    const isAuthenticated = AuthService.isAuthenticated();

    expect(isAuthenticated).toBe(false);
  });

  test('should store and retrieve user information correctly', () => {
    const userInfo = {
      id: 'user123',
      email: 'test@example.com',
      name: 'Test User'
    };

    AuthService.storeUserInfo(userInfo);
    const retrievedUserInfo = AuthService.getUserInfo();

    expect(retrievedUserInfo).toEqual(userInfo);
  });

  test('should return null for user info when not set', () => {
    const userInfo = AuthService.getUserInfo();

    expect(userInfo).toBeNull();
  });

  test('should clear all tokens and user info on sign out', () => {
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjk5OTk5OTk5OTl9.YW5vdGhlcl9zaWduYXR1cmVfdGhhdF93b250X3dvcmsgYnV0X3RoaXNfaXMgZGVzY3JpcHRpdmU';
    const userInfo = { id: 'user123', email: 'test@example.com' };

    AuthService.storeTokens(token);
    AuthService.storeUserInfo(userInfo);

    // Verify tokens and info are stored
    expect(AuthService.getAccessToken()).toBe(token);
    expect(AuthService.getUserInfo()).toEqual(userInfo);

    AuthService.signOut();

    // Verify tokens and info are cleared
    expect(AuthService.getAccessToken()).toBeNull();
    expect(AuthService.getUserInfo()).toBeNull();
  });

  test('should return user ID from token', () => {
    // Using a mock token that contains user_id as 'sub'
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyMTIzIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjk5OTk5OTk5OTl9.signature';

    AuthService.storeTokens(token);
    const userId = AuthService.getUserId();

    expect(userId).toBe('user123');
  });

  test('should return user email from token', () => {
    // Using a mock token that contains email
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyMTIzIiwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjk5OTk5OTk5OTl9.signature';

    AuthService.storeTokens(token);
    const userEmail = AuthService.getUserEmail();

    expect(userEmail).toBe('test@example.com');
  });
});
import { jest } from '@jest/globals';
import AuthService from '../auth-service';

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

describe('AuthService Unit Tests', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  afterEach(() => {
    // Clean up after each test
    localStorage.clear();
  });

  describe('Token Storage', () => {
    test('should store access token correctly', () => {
      const token = 'mock-access-token';
      AuthService.storeTokens(token);

      expect(localStorage.getItem('access_token')).toBe(token);
    });

    test('should store refresh token correctly', () => {
      const accessToken = 'mock-access-token';
      const refreshToken = 'mock-refresh-token';
      AuthService.storeTokens(accessToken, refreshToken);

      expect(localStorage.getItem('access_token')).toBe(accessToken);
      expect(localStorage.getItem('refresh_token')).toBe(refreshToken);
    });

    test('should store user information correctly', () => {
      const userInfo = { id: 'user123', email: 'test@example.com' };
      AuthService.storeUserInfo(userInfo);

      const stored = localStorage.getItem('user_info');
      expect(stored).toBe(JSON.stringify(userInfo));
    });
  });

  describe('Token Retrieval', () => {
    test('should retrieve access token correctly', () => {
      const token = 'mock-access-token';
      localStorage.setItem('access_token', token);

      const retrievedToken = AuthService.getAccessToken();
      expect(retrievedToken).toBe(token);
    });

    test('should retrieve refresh token correctly', () => {
      const token = 'mock-refresh-token';
      localStorage.setItem('refresh_token', token);

      const retrievedToken = AuthService.getRefreshToken();
      expect(retrievedToken).toBe(token);
    });

    test('should retrieve user information correctly', () => {
      const userInfo = { id: 'user123', email: 'test@example.com' };
      localStorage.setItem('user_info', JSON.stringify(userInfo));

      const retrievedInfo = AuthService.getUserInfo();
      expect(retrievedInfo).toEqual(userInfo);
    });
  });

  describe('Token Validation', () => {
    test('should detect expired token', () => {
      // Create a JWT with an expired timestamp (past date)
      const expiredToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE1MTYyMzkwMjF9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c'; // exp is 1 second before iat

      const isExpired = AuthService.isTokenExpired(expiredToken);
      expect(isExpired).toBe(true);
    });

    test('should detect valid token', () => {
      // Create a JWT with a future expiration time
      // This is a mock token that won't be validated, just for testing the function
      const validToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjk5OTk5OTk5OTl9.YW5vdGhlcl9zaWduYXR1cmVfdGhhdF93b250X3dvcmsgYnV0X3RoaXNfaXMgZGVzY3JpcHRpdmU'; // far future exp

      const isExpired = AuthService.isTokenExpired(validToken);
      expect(isExpired).toBe(false);
    });

    test('should return true for null token', () => {
      const isExpired = AuthService.isTokenExpired(null);
      expect(isExpired).toBe(true);
    });

    test('should detect if token is about to expire', () => {
      // Create a token that expires in 2 minutes (which is less than 5 minutes)
      // For this test, we'll mock the current time
      jest.useFakeTimers();
      jest.setSystemTime(new Date(2023, 0, 1, 12, 0, 0)); // Set time to 12:00:00

      // Token expires at 12:02:00 (in 2 minutes)
      const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNjcyNjAxNjAwLCJleHAiOjE2NzI2MDE3MjB9.dummy_signature'; // exp = 1672601720 (2023-01-01T12:02:00)

      const isAboutToExpire = AuthService.isTokenAboutToExpire(token);
      expect(isAboutToExpire).toBe(true);

      jest.useRealTimers();
    });

    test('should detect if token is not about to expire', () => {
      // Create a token that expires in 10 minutes (which is more than 5 minutes)
      // For this test, we'll mock the current time
      jest.useFakeTimers();
      jest.setSystemTime(new Date(2023, 0, 1, 12, 0, 0)); // Set time to 12:00:00

      // Token expires at 12:10:00 (in 10 minutes)
      const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNjcyNjAxNjAwLCJleHAiOjE2NzI2MDIxMDB9.dummy_signature'; // exp = 1672602100 (2023-01-01T12:10:00)

      const isAboutToExpire = AuthService.isTokenAboutToExpire(token);
      expect(isAboutToExpire).toBe(false);

      jest.useRealTimers();
    });
  });

  describe('Authentication Status', () => {
    test('should return true for authenticated user with valid token', () => {
      const validToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjk5OTk5OTk5OTl9.YW5vdGhlcl9zaWduYXR1cmVfdGhhdF93b250X3dvcmsgYnV0X3RoaXNfaXMgZGVzY3JpcHRpdmU';
      localStorage.setItem('access_token', validToken);

      const isAuthenticated = AuthService.isAuthenticated();
      expect(isAuthenticated).toBe(true);
    });

    test('should return false for unauthenticated user with no token', () => {
      const isAuthenticated = AuthService.isAuthenticated();
      expect(isAuthenticated).toBe(false);
    });

    test('should return false for unauthenticated user with expired token', () => {
      const expiredToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE1MTYyMzkwMjF9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
      localStorage.setItem('access_token', expiredToken);

      const isAuthenticated = AuthService.isAuthenticated();
      expect(isAuthenticated).toBe(false);
    });
  });

  describe('User Information Extraction', () => {
    test('should extract user ID from token', () => {
      const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyMTIzIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjk5OTk5OTk5OTl9.signature';
      localStorage.setItem('access_token', token);

      const userId = AuthService.getUserId();
      expect(userId).toBe('user123');
    });

    test('should extract user email from token', () => {
      const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyMTIzIiwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjk5OTk5OTk5OTl9.signature';
      localStorage.setItem('access_token', token);

      const userEmail = AuthService.getUserEmail();
      expect(userEmail).toBe('test@example.com');
    });

    test('should return null for user ID when no token', () => {
      const userId = AuthService.getUserId();
      expect(userId).toBeNull();
    });

    test('should return null for user email when no token', () => {
      const userEmail = AuthService.getUserEmail();
      expect(userEmail).toBeNull();
    });
  });

  describe('Sign Out', () => {
    test('should clear all stored tokens and user info', () => {
      localStorage.setItem('access_token', 'mock-access-token');
      localStorage.setItem('refresh_token', 'mock-refresh-token');
      localStorage.setItem('user_info', JSON.stringify({ id: 'user123', email: 'test@example.com' }));

      AuthService.signOut();

      expect(localStorage.getItem('access_token')).toBeNull();
      expect(localStorage.getItem('refresh_token')).toBeNull();
      expect(localStorage.getItem('user_info')).toBeNull();
    });
  });

  describe('Token Refresh', () => {
    test('should return null when no refresh token exists', async () => {
      const newToken = await AuthService.refreshAccessToken();
      expect(newToken).toBeNull();
    });

    test('should return null when refresh token exists but refresh endpoint is not implemented', async () => {
      localStorage.setItem('refresh_token', 'mock-refresh-token');

      const newToken = await AuthService.refreshAccessToken();
      expect(newToken).toBeNull();
    });
  });
});
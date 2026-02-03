import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

// Base API configuration - using environment variable for flexibility
// The backend API routes include the /api/v1 prefix in their paths
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
const BASE_URL = API_BASE_URL;

// Create axios instance with HttpOnly cookie support
console.log('Setting up API client with baseURL:', BASE_URL);
const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Enable sending HttpOnly cookies with requests
});
console.log('Axios instance created with withCredentials:', apiClient.defaults.withCredentials);

// Token storage and management for Bearer token approach
class TokenManager {
  private static readonly USER_INFO_KEY = 'user_info';

  // Get access token from storage
  static getAccessToken(): string | null {
    // Get token from localStorage
    if (typeof window !== 'undefined') {
      return localStorage.getItem('access_token');
    }
    return null;
  }

  // Get refresh token from storage
  static getRefreshToken(): string | null {
    // For now, we're not using refresh tokens separately
    // The access token serves as the main authentication token
    return null;
  }

  // Set both access and refresh tokens
  static setTokens(accessToken: string, refreshToken: string): void {
    // Store the access token in localStorage
    if (typeof window !== 'undefined' && accessToken) {
      localStorage.setItem('access_token', accessToken);

      try {
        const base64Url = accessToken.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));

        const userInfo = JSON.parse(jsonPayload);
        localStorage.setItem(this.USER_INFO_KEY, JSON.stringify(userInfo));
      } catch (e) {
        console.warn('Could not decode token to store user info');
      }
    }
  }

  // Remove tokens from storage
  static clearTokens(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
      localStorage.removeItem(this.USER_INFO_KEY);
    }
  }

  // Check if access token is valid
  static isTokenValid(): boolean {
    // Check if we have a token and if it's not expired
    const token = this.getAccessToken();
    if (!token) {
      return false;
    }

    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));

      const decodedToken = JSON.parse(jsonPayload);
      const currentTime = Math.floor(Date.now() / 1000);

      // Check if token is expired
      return decodedToken.exp > currentTime;
    } catch (e) {
      console.warn('Could not decode token to check validity');
      return false;
    }
  }

  // Check if refresh token is valid
  static isRefreshTokenValid(): boolean {
    // For now, we're not using refresh tokens separately
    return false;
  }
}

// Request interceptor - with Bearer token approach
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
    // With Bearer token approach, we need to manually add Authorization headers
    // Get token from localStorage
    let token = null;
    if (typeof window !== 'undefined') {
      token = localStorage.getItem('access_token');
    }

    // Only add Authorization header if there's a token available
    if (token) {
      // Add Authorization header in a type-safe way without reassigning headers object
      if (config.headers) {
        // If headers exist, add the Authorization property
        (config.headers as any)['Authorization'] = `Bearer ${token}`;
      } else {
        // If no headers exist, create with Authorization
        config.headers = { Authorization: `Bearer ${token}` } as any;
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle authentication errors
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // If we get a 401 error (unauthorized)
    if (error.response?.status === 401) {
      // Check if the request is to a public path where 401 is expected
      const publicPaths = ['/api/v1/auth/register', '/api/v1/auth/login', '/api/v1/auth/me'];
      const isPublicPath = publicPaths.some(path =>
        originalRequest.url?.includes(path)
      );

      // Only redirect to login if it's not a public auth path
      if (!isPublicPath) {
        // With HttpOnly cookies, token refresh happens on the backend
        // For now, we'll clear local user info and redirect to login
        TokenManager.clearTokens();

        // Redirect to login page
        if (typeof window !== 'undefined') {
          window.location.href = '/auth/login';
        }
      }

      return Promise.reject(error);
    }

    return Promise.reject(error);
  }
);

// API Service class
class ApiService {
  // Get the configured API client
  static getClient(): AxiosInstance {
    return apiClient;
  }

  // Set tokens in manager
  static setTokens(accessToken: string, refreshToken: string): void {
    TokenManager.setTokens(accessToken, refreshToken);
  }

  // Get access token
  static getAccessToken(): string | null {
    return TokenManager.getAccessToken();
  }

  // Check if user is authenticated
  static isAuthenticated(): boolean {
    return TokenManager.isTokenValid();
  }

  // Clear authentication tokens
  static signOut(): void {
    TokenManager.clearTokens();
  }

  // Make a request with automatic token handling
  static async request<T>(config: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    // With HttpOnly cookies, we don't check for token validity beforehand
    // The browser will automatically include the authentication cookie
    // If authentication fails, the response interceptor will handle it

    return apiClient(config);
  }

  // Convenience methods for common HTTP verbs
  static async get<T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.request<T>({ ...config, method: 'GET', url });
  }

  static async post<T>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.request<T>({ ...config, method: 'POST', url, data });
  }

  static async put<T>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.request<T>({ ...config, method: 'PUT', url, data });
  }

  static async delete<T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.request<T>({ ...config, method: 'DELETE', url });
  }

  static async patch<T>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.request<T>({ ...config, method: 'PATCH', url, data });
  }
}

export default ApiService;
export { TokenManager };
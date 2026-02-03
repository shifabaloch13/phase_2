'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import AuthService from '@/src/services/auth-service';
import ApiService from '@/src/services/api-service';

interface SessionData {
  user: any;
  token: string | null;
}

// Create contexts for different types of data
const AuthContext = createContext<any>(null);
const ThemeContext = createContext<any>(null);

// Auth Provider Component
const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<SessionData | null>(null);
  const [loading, setLoading] = useState(true);

  // Check session on component mount by calling backend API
  useEffect(() => {
    const verifySession = async () => {
      try {
        console.log("AuthProvider: Verifying session with backend API...");

        // Check if we have a token in localStorage first
        const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;

        if (!token) {
          console.log("AuthProvider: No token found in localStorage");
          setSession(null);
          setLoading(false);
          return;
        }

        // Use ApiService to validate session using the Bearer token
        const response = await ApiService.get('/api/v1/auth/me');

        if (response.status === 200) {
          const userData = response.data;
          console.log("AuthProvider: Session verified, user data received:", userData);

          // Store user info for future use
          AuthService.storeUserData(userData);

          setSession({
            user: userData,
            token: token
          });
        } else {
          console.log("AuthProvider: No valid session found, API returned:", response.status);
          setSession(null);
        }
      } catch (error: any) {
        // DEBUG ERROR LOGGING
        console.log("DEBUG ERROR:", error.response?.status, error.response?.data, error.message);

        // Check if it's a 401 error (unauthorized) - this is normal for unauthenticated users
        if (error.response?.status === 401) {
          console.log("AuthProvider: No valid session (401), setting session to null");
          setSession(null);
        } else {
          console.error("AuthProvider: Error verifying session with backend:", error);
          setSession(null);
        }
      } finally {
        console.log("AuthProvider: Setting loading to false");
        setLoading(false);
      }
    };

    verifySession();
  }, []);

  const signIn = async (method: string, credentials: any) => {
    try {
      // Use ApiService to call backend API for login
      const response = await ApiService.post('/api/v1/auth/login', {
        email: credentials.email,
        password: credentials.password
      });

      if (response.status === 200) {
        const responseData = response.data; // Contains user, access_token, and token_type

        // Extract the access token from the response with type safety
        const accessToken = responseData && typeof responseData === 'object' && 'access_token' in responseData
          ? (responseData as any).access_token
          : null;

        // Store user info using AuthService with type safety
        const user = responseData && typeof responseData === 'object' && 'user' in responseData
          ? (responseData as any).user
          : null;
        AuthService.storeUserData(user);

        // Store the token in localStorage for API requests
        if (typeof window !== 'undefined' && accessToken) {
          localStorage.setItem('access_token', accessToken);
        }

        const sessionData = {
          user: user,
          token: accessToken
        };
        setSession(sessionData);

        return { success: true, session: sessionData };
      } else {
        return { error: 'Login failed' };
      }
    } catch (error: any) {
      // DEBUG ERROR LOGGING
      console.log("DEBUG ERROR:", error.response?.status, error.response?.data, error.message);
      console.error('Login error:', error);
      return { error: error.response?.data?.detail || error.message || 'Network error occurred during login' };
    }
  };

  const signOut = async () => {
    try {
      // Clear local session and tokens
      AuthService.signOut();

      // Clear token from localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('access_token');
      }

      setSession(null);

      // Optionally call backend logout endpoint
      await ApiService.post('/api/v1/auth/logout', {}).catch(() => {}); // Ignore logout errors
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const signUp = async (method: string, credentials: any) => {
    try {
      // Use ApiService to call backend API for registration
      const response = await ApiService.post('/api/v1/auth/register', {
        email: credentials.email,
        password: credentials.password
      });

      if (response.status === 200) {
        const responseData = response.data; // May contain user, access_token, and token_type

        // Extract the access token from the response if available with type safety
        const accessToken = responseData && typeof responseData === 'object' && 'access_token' in responseData
          ? (responseData as any).access_token
          : null;

        // Store user info using AuthService with type safety
        const user = responseData && typeof responseData === 'object' && 'user' in responseData
          ? (responseData as any).user
          : responseData;
        AuthService.storeUserData(user);

        // Store the token in localStorage for API requests if available
        if (typeof window !== 'undefined' && accessToken) {
          localStorage.setItem('access_token', accessToken);
        }

        const sessionData = {
          user: user,
          token: accessToken || null
        };
        setSession(sessionData);

        return { success: true, session: sessionData };
      } else {
        return { error: 'Registration failed' };
      }
    } catch (error: any) {
      // DEBUG ERROR LOGGING
      console.log("DEBUG ERROR:", error.response?.status, error.response?.data, error.message);
      console.error('Registration error:', error);
      return { error: error.response?.data?.detail || error.message || 'Network error occurred during registration' };
    }
  };

  const value = {
    session,
    loading,
    signIn,
    signOut,
    signUp,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Theme Provider Component
const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState('light');

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
      setTheme(savedTheme);
    } else if (systemPrefersDark) {
      setTheme('dark');
    }

    // Apply theme to document
    if (typeof window !== 'undefined') {
      document.documentElement.classList.toggle('dark', theme === 'dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (typeof window !== 'undefined') {
      document.documentElement.classList.toggle('dark', newTheme === 'dark');
    }
  };

  const value = {
    theme,
    toggleTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

// Combined Providers Component
export const AppProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider>
      <AuthProvider>
        {children}
      </AuthProvider>
    </ThemeProvider>
  );
};

// Custom hooks to access contexts
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
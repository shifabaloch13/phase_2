// Mock auth client for development
// This simulates the Better Auth API for development purposes

interface Session {
  user: {
    id: string;
    email: string;
    name?: string;
  };
  accessToken: string;
}

interface AuthClient {
  getSession(): Promise<Session | null>;
  signIn(method: string, credentials: any): Promise<any>;
  signOut(): Promise<void>;
  subscribe(callback: (session: Session | null) => void): () => void;
}

export const authClient: AuthClient = {
  getSession: async (): Promise<Session | null> => {
    // In a real implementation, this would retrieve the session from storage/cookies
    if (typeof window !== 'undefined') {
      const storedSession = localStorage.getItem('mock-session');
      return storedSession ? JSON.parse(storedSession) : null;
    }
    return null;
  },

  signIn: async (method: string, credentials: any): Promise<any> => {
    // Simulate signing in
    console.log(`Signing in with ${method}`, credentials);

    // In a real implementation, this would call the backend API
    // For now, we'll simulate a successful login
    const mockUserSession = {
      user: {
        id: Date.now().toString(), // Generate a mock user ID
        email: credentials.email,
        name: credentials.email?.split('@')[0] || 'User',
      },
      accessToken: 'mock-jwt-token-' + Date.now(),
    };

    if (typeof window !== 'undefined') {
      localStorage.setItem('mock-session', JSON.stringify(mockUserSession));
    }

    return { success: true, session: mockUserSession };
  },

  signOut: async (): Promise<void> => {
    // In a real implementation, this would clear the session
    if (typeof window !== 'undefined') {
      localStorage.removeItem('mock-session');
    }
  },

  subscribe: (callback: (session: Session | null) => void): () => void => {
    // In a real implementation, this would listen for session changes
    // For now, we'll just return a dummy unsubscribe function
    return () => {};
  },
};

export default authClient;

// Export individual methods for easier usage
export const { signIn, signOut, getSession } = authClient;
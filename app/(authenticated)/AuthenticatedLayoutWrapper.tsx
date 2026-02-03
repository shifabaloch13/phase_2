'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import DynamicHeader from './DynamicHeader';
import { useAuth } from '@/app/providers';

export default function AuthenticatedLayoutWrapper({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { session, signOut, loading: authLoading } = useAuth();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut();
      router.push('/auth/login');
      router.refresh();
    } catch (error) {
      console.error('Logout error:', error);
      router.push('/auth/login');
    }
  };

  // Don't redirect here - let child components handle auth redirects to avoid conflicts
  useEffect(() => {
    // Only log for debugging
    console.log("Layout: isMounted:", isMounted, "authLoading:", authLoading, "session:", !!session);
  }, [isMounted, authLoading, session]);

  // Always render the same HTML structure to prevent hydration errors
  return (
    <>
      {/* Show sidebar only after mounting and when authenticated to prevent hydration mismatch */}
      {isMounted && session && <Sidebar onLogout={handleLogout} />}

      {/* Main content area - same structure for all states, with consistent margin */}
      <div className="flex-1 ml-0 md:ml-64 transition-all duration-300">
        <DynamicHeader />

        {/* Page content */}
        <main className="p-4 bg-slate-50 min-h-screen">
          <div className="max-w-7xl mx-auto">
            {/* Consistent loading state during hydration */}
            {!isMounted ? (
              <div className="flex items-center justify-center h-full min-h-screen">
                <div className="text-center">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
                  <div className="text-xl text-gray-900 dark:text-white font-medium">Loading...</div>
                </div>
              </div>
            ) : (
              // Let child components handle auth state
              children
            )}
          </div>
        </main>
      </div>
    </>
  );
}
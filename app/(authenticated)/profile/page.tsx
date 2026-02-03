'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to settings page with profile tab active
    router.push('/settings?tab=profile');
  }, [router]);

  return null; // Return null since we're redirecting immediately
}
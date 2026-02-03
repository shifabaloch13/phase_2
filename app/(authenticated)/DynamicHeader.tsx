'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { User, Bell, Menu, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function DynamicHeader() {
  const pathname = usePathname();
  const [userInitials, setUserInitials] = useState('JD');

  // Extract page title from route
  const pathSegments = pathname.split('/').filter(segment => segment !== '');
  const currentPage = pathSegments[pathSegments.length - 1] || 'Dashboard';
  const pageTitle = currentPage.charAt(0).toUpperCase() + currentPage.replace(/-/g, ' ').slice(1);

  return (
    <header className="sticky top-4 z-50 bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl mx-4 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between w-full h-14">
        <div className="flex items-center">
          <h1 className="text-lg font-semibold text-slate-900">
            {pageTitle}
          </h1>
        </div>

        <div className="flex items-center space-x-4">
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-5 py-2.5 rounded-xl font-medium transition-all hover:-translate-y-0.5 active:scale-95">
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </Button>

          <Button variant="ghost" size="sm" className="h-10 w-10 rounded-full overflow-hidden border border-slate-200 hover:bg-slate-50 transition-all hover:-translate-y-0.5 active:scale-95">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-slate-100 text-slate-600 text-sm font-medium">
                {userInitials}
              </AvatarFallback>
            </Avatar>
          </Button>
        </div>
      </div>
    </header>
  );
}
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Plus,
  Calendar,
  BarChart3,
  Settings,
  LogOut,
  ChevronDown,
  ChevronRight,
  CheckSquare,
  Flag,
  Clock,
  Archive,
  Star,
  User,
  FileText,
  TrendingUp,
  Bell,
  CreditCard
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const SIDEBAR_NAV_ITEMS = [
  { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { title: 'All Tasks', href: '/tasks', icon: CheckSquare },
  { title: 'Completed', href: '/tasks/completed', icon: CheckSquare },
  { title: 'Today', href: '/tasks/today', icon: Clock },
  { title: 'Settings', href: '/settings', icon: Settings },
];

const Sidebar = ({ onLogout }: { onLogout: () => void }) => {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  // Always render the same HTML structure to prevent hydration errors
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="hidden md:block w-64 bg-white border-r border-[#e5e7eb] h-screen fixed left-0 top-0 overflow-y-auto z-10 p-4"
    >
      {/* Logo */}
      <div className="flex items-center h-16">
        <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
          <span className="text-white font-bold text-lg">TF</span>
        </div>
        <span className="ml-3 text-lg font-bold text-gray-900 dark:text-white">
          TaskFlow
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6">
        <ul className="space-y-1">
          {SIDEBAR_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link href={item.href}>
                  <div
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive ? 'bg-primary/10 text-gray-900 dark:text-white font-medium' : 'text-gray-900 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.title}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout - positioned at bottom */}
      <div className="absolute bottom-4 left-4 right-4">
        <Button
          variant="outline"
          className="w-full border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white rounded-lg text-sm"
          onClick={onLogout}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
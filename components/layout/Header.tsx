'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/app/providers';
import { Menu, X, Moon, Sun, User, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

// Navigation items for authenticated users
const AUTHENTICATED_NAV_ITEMS = [
  { title: 'Dashboard', href: '/dashboard' },
  { title: 'Tasks', href: '/tasks' },
  { title: 'Profile', href: '/profile' },
];

// Navigation items for unauthenticated users
const PUBLIC_NAV_ITEMS = [
  { title: 'Home', href: '/' },
  { title: 'Features', href: '/#features' },
  { title: 'About', href: '/about' },
  { title: 'Contact', href: '/contact' },
];

// Mobile navigation component
const MobileNav = ({ isOpen, toggleMenu, navItems, isAuthenticated, handleLogout }: {
  isOpen: boolean;
  toggleMenu: () => void;
  navItems: Array<{ title: string; href: string }>;
  isAuthenticated: boolean;
  handleLogout: () => void;
}) => {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="md:hidden fixed inset-0 bg-white/95 backdrop-blur-lg z-50 pt-16"
    >
      <div className="flex flex-col h-full">
        <div className="p-4 flex justify-end">
          <Button variant="ghost" size="sm" onClick={toggleMenu}>
            <X className="h-6 w-6" />
          </Button>
        </div>
        <nav className="flex-1 flex flex-col p-4 space-y-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-lg font-medium text-gray-700 hover:text-indigo-600 transition-colors py-2 border-b border-gray-100"
              onClick={toggleMenu}
            >
              {item.title}
            </Link>
          ))}
          {isAuthenticated && (
            <>
              <Button variant="outline" className="w-full justify-start border-2 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </>
          )}
        </nav>
      </div>
    </motion.div>
  );
};

const Header = () => {
  const pathname = usePathname();
  const { session, signOut, loading } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isAuthenticated = !!session && !loading;
  const navItems = isAuthenticated ? AUTHENTICATED_NAV_ITEMS : PUBLIC_NAV_ITEMS;

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleLogout = async () => {
    try {
      await signOut();
      // Optionally redirect to home or login page
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <>
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">TF</span>
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                TaskFlow
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors ${
                    pathname === item.href
                      ? 'text-indigo-600 font-semibold'
                      : 'text-gray-600 hover:text-indigo-600'
                  }`}
                >
                  {item.title}
                </Link>
              ))}
            </nav>

            {/* Auth/Profile Actions */}
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <>
                  <div className="hidden md:block">
                    <Button variant="outline" size="sm" className="border-2 border-gray-300 hover:border-indigo-400">
                      <User className="h-5 w-5 mr-2" />
                      Profile
                    </Button>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="hidden md:flex border-2 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </>
              ) : (
                !loading && (
                  <>
                    <Link href="/auth/login">
                      <Button variant="outline" size="sm" className="border-2 border-gray-300 hover:border-indigo-400">
                        Login
                      </Button>
                    </Link>
                    <Link href="/auth/register">
                      <Button variant="default" size="sm" className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white">
                        Sign Up
                      </Button>
                    </Link>
                  </>
                )
              )}

              {/* Mobile Menu Button */}
              <Button variant="ghost" size="sm" className="md:hidden" onClick={toggleMenu}>
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <MobileNav
        isOpen={isMobileMenuOpen}
        toggleMenu={toggleMenu}
        navItems={navItems}
        isAuthenticated={isAuthenticated}
        handleLogout={handleLogout}
      />
    </>
  );
};

export default Header;
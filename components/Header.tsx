'use client';

import { useState, useEffect } from 'react';
import { User, Bell, Search, Menu, Settings, CreditCard, HelpCircle, LogOut, Moon, Sun, Shield, Key, Activity, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';

interface HeaderProps {
  onMenuToggle?: () => void;
  showSearch?: boolean;
  onSearch?: (query: string) => void;
  userName?: string;
  userEmail?: string;
  pageTitle?: string;
}

const Header = ({ onMenuToggle, showSearch = true, onSearch, userName = 'User', userEmail = 'user@example.com', pageTitle = 'Dashboard' }: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [userInitials, setUserInitials] = useState('U');
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    // Generate user initials from name
    if (userName) {
      const initials = userName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
      setUserInitials(initials);
    }
  }, [userName]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  const handleLogout = () => {
    // Clear session and redirect to login
    localStorage.removeItem('session');
    window.location.href = '/auth/login';
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border/50"
    >
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden mr-2 rounded-xl"
            onClick={onMenuToggle}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-indigo-500 bg-clip-text text-transparent">{pageTitle}</h1>
        </div>

        {showSearch && (
          <motion.form
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            onSubmit={handleSearch}
            className="flex-1 max-w-md mx-4"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder="Search tasks, projects, or people..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (onSearch) {
                    onSearch(e.target.value);
                  }
                }}
                className="pl-10 w-full rounded-xl h-10 focus-visible:ring-2 focus-visible:ring-primary/30"
              />
            </div>
          </motion.form>
        )}

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="relative rounded-xl">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-4 w-4 bg-destructive text-xs rounded-full flex items-center justify-center text-white font-semibold">3</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger className="h-9 w-9 rounded-full overflow-hidden border-0 bg-transparent p-0">
              <Avatar className="h-9 w-9">
                <AvatarImage src={`/api/placeholder/36/36`} alt={userName} />
                <AvatarFallback className="bg-gradient-to-br from-primary/10 to-indigo-500/10 text-primary">
                  {userInitials}
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 rounded-2xl p-0 overflow-hidden">
              <div className="p-4 bg-gradient-to-r from-primary/5 to-indigo-500/5">
                <div className="flex items-center">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={`/api/placeholder/48/48`} alt={userName} />
                    <AvatarFallback className="bg-gradient-to-br from-primary/10 to-indigo-500/10 text-primary">
                      {userInitials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="ml-3">
                    <div className="font-semibold text-sm">{userName}</div>
                    <div className="text-xs text-muted-foreground truncate">{userEmail}</div>
                  </div>
                </div>
              </div>

              <div className="p-1">
                <DropdownMenuItem className="rounded-lg mb-1">
                  <User className="mr-2 h-4 w-4" />
                  <span>My Profile</span>
                </DropdownMenuItem>

                <DropdownMenuItem className="rounded-lg mb-1">
                  <Activity className="mr-2 h-4 w-4" />
                  <span>Activity</span>
                </DropdownMenuItem>

                <DropdownMenuItem className="rounded-lg mb-1">
                  <CreditCard className="mr-2 h-4 w-4" />
                  <span>Billing</span>
                </DropdownMenuItem>

                <DropdownMenuItem className="rounded-lg mb-1">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>

                <DropdownMenuItem className="rounded-lg mb-1">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  <span>Feedback</span>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="rounded-lg mb-1"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="mr-2 h-4 w-4" />
                      <span>Light Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="mr-2 h-4 w-4" />
                      <span>Dark Mode</span>
                    </>
                  )}
                </DropdownMenuItem>

                <DropdownMenuItem className="rounded-lg mb-1">
                  <Shield className="mr-2 h-4 w-4" />
                  <span>Privacy</span>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={handleLogout}
                  className="rounded-lg text-destructive hover:text-destructive"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
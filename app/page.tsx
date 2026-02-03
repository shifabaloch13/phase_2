'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle,
  Clock,
  Target,
  TrendingUp,
  LogIn,
  UserPlus
} from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    // Check for session in localStorage as fallback
    const storedSession = localStorage.getItem('session');
    if (storedSession) {
      setHasSession(true);
    }
  }, []);

  const handleGetStarted = () => {
    if (hasSession) {
      router.push('/dashboard');
    } else {
      router.push('/auth/login');
    }
  };

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Navigation */}
      <nav className="flex items-center justify-between py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-sm">TF</span>
            </div>
            <span className="ml-2 text-lg font-bold text-slate-900">
              TaskFlow
            </span>
          </div>
          <div className="flex items-center space-x-6">
            {hasSession ? (
              <button
                onClick={() => handleNavigation('/dashboard')}
                className="text-slate-600 hover:text-indigo-600 transition-colors font-medium"
              >
                Dashboard
              </button>
            ) : (
              <div className="flex space-x-4">
                <button
                  onClick={() => handleNavigation('/auth/login')}
                  className="text-slate-600 hover:text-indigo-600 transition-colors font-medium"
                >
                  Sign in
                </button>
                <button
                  onClick={() => handleNavigation('/auth/register')}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all"
                >
                  Sign up
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block bg-indigo-50 px-4 py-1 rounded-full mb-6">
              <span className="text-xs font-semibold text-indigo-600">
                🚀 Boost your productivity today
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 mb-6">
              Organize Your Life,
              <br />
              One Task at a Time
            </h1>
            <p className="text-slate-600 text-xl max-w-2xl mx-auto mb-10">
              A powerful task management application designed to help you stay organized and productive.
              Get started with your personal task management system today.
            </p>
          </motion.div>

          <div className="flex flex-col sm:flex-row sm:justify-center sm:space-x-4 sm:space-y-0 space-y-4">
            <motion.button
              onClick={handleGetStarted}
              className="flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {hasSession ? 'Go to Dashboard' : 'Get started'}
              <ArrowRight className="ml-2 h-5 w-5" />
            </motion.button>

            {!hasSession && (
              <motion.button
                onClick={() => handleNavigation('/auth/register')}
                className="mt-2 sm:mt-0 px-8 py-4 text-base font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Create Account
              </motion.button>
            )}
          </div>
        </div>
      </section>

      {/* Features Section - Horizontal Bento Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">
              Powerful Features for Maximum Productivity
            </h2>
            <p className="text-lg text-slate-600">
              Everything you need to organize your tasks and boost your efficiency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: CheckCircle, title: 'Task Management', desc: 'Add, edit, delete, and complete tasks effortlessly' },
              { icon: Clock, title: 'Priority & Deadlines', desc: 'Set priorities and due dates to stay on track' },
              { icon: TrendingUp, title: 'Analytics & Progress', desc: 'Track your productivity and achievements' },
              { icon: Target, title: 'Goals & Milestones', desc: 'Set and achieve your personal and professional goals' },
              { icon: UserPlus, title: 'Mobile-Friendly', desc: 'Access your tasks anywhere, anytime' },
              { icon: LogIn, title: 'Secure Sync', desc: 'Your data is safely synced across all devices' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100"
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 rounded-lg bg-indigo-50 text-indigo-600">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="ml-4 text-xl font-semibold text-slate-900">{feature.title}</h3>
                </div>
                <p className="text-slate-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Test Button */}
      <div className="flex justify-center p-10">
        <button className="bg-red-500 text-white p-10 m-10">IF THIS IS NOT A LARGE RED BOX TAILWIND IS BROKEN</button>
      </div>
    </div>
  );
}
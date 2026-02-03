'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from '@/app/providers';
import { Mail, AlertCircle, Eye, EyeOff, Lock, UserPlus } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const { signUp, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      // Use Better Auth for sign up
      const result = await signUp('email', {
        email,
        password
      });

      if (result?.error) {
        setError(result.error);
      } else {
        router.push('/dashboard');
      }
    } catch (err) {
      console.error('Registration error:', err);
      setError('An unexpected error occurred during registration');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-100 dark:via-gray-50 dark:to-gray-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="bg-white/90 dark:bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg shadow-gray-100 dark:shadow-gray-50 p-8 transition-all duration-300">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-white font-bold text-xl">TF</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-800 mb-3">
              Create Your Account
            </h1>
            <p className="text-gray-700 dark:text-gray-700 text-sm">
              Join TaskFlow to organize your tasks efficiently
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-50 dark:bg-red-100 border border-red-200 dark:border-white text-red-700 dark:text-red-600 px-4 py-3 rounded-lg flex items-center transition-colors">
                <AlertCircle className="mr-2 h-5 w-5 flex-shrink-0" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-800 dark:text-gray-800 font-medium text-sm">
                Email Address
              </Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                  className="pl-12 pr-12 py-5 bg-white/70 dark:bg-white/70 text-gray-900 dark:text-gray-900 border-white dark:border-white focus:ring-2 focus:ring-indigo-400 focus:border-white transition-all duration-200 h-12"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500">
                  <Mail className="h-5 w-5" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-800 dark:text-gray-800 font-medium text-sm">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  className="pl-12 pr-16 py-5 bg-white/70 dark:bg-white/70 text-gray-900 dark:text-gray-900 border-white dark:border-white focus:ring-2 focus:ring-indigo-400 focus:border-white transition-all duration-200 h-12"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500">
                  <Lock className="h-5 w-5" />
                </div>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-gray-800 dark:text-gray-800 font-medium text-sm">
                Confirm Password
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={loading}
                  className="pl-12 pr-16 py-5 bg-white/70 dark:bg-white/70 text-gray-900 dark:text-gray-900 border-white dark:border-white focus:ring-2 focus:ring-indigo-400 focus:border-white transition-all duration-200 h-12"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500">
                  <Lock className="h-5 w-5" />
                </div>
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-start pt-1">
              <input
                type="checkbox"
                id="terms"
                className="mt-1 h-4 w-4 rounded border-gray-300 bg-white dark:bg-white text-indigo-600 focus:ring-indigo-500 focus:ring-2 focus:ring-offset-2"
              />
              <label htmlFor="terms" className="ml-2 block text-gray-700 dark:text-gray-700 text-sm leading-relaxed">
                I agree to the <a href="#" className="text-indigo-600 dark:text-indigo-600 hover:text-indigo-700 dark:hover:text-indigo-700 font-medium transition-colors">Terms of Service</a> and <a href="#" className="text-indigo-600 dark:text-indigo-600 hover:text-indigo-700 dark:hover:text-indigo-700 font-medium transition-colors">Privacy Policy</a>
              </label>
            </div>

            <Button
              type="submit"
              disabled={loading}
              variant="default"
              className="w-full h-12 text-sm bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all duration-200"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <UserPlus className="mr-2 h-4 w-4" />
                  Create Account
                </div>
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-700 dark:text-gray-700 text-sm">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="text-indigo-600 dark:text-indigo-600 hover:text-indigo-700 dark:hover:text-indigo-700 font-medium transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        <div className="text-center mt-6">
          <p className="text-xs text-gray-600 dark:text-gray-600">
            © 2026 TaskFlow. Secure and reliable task management.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
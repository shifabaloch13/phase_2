'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Lock,
  Bell,
  Calendar,
  Palette,
  Shield,
  Key,
  Save,
  Check,
  ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    // Check if there's a tab parameter in the URL
    const tabParam = searchParams?.get('tab');
    if (tabParam && ['profile', 'account', 'notifications', 'appearance', 'security'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);
  const [formData, setFormData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    notifications: true,
    theme: 'light',
    twoFactor: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate save
    alert('Settings saved successfully!');
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'account', label: 'Account', icon: Key },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'security', label: 'Security', icon: Shield }
  ];

  return (
    <div className="container max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Account Settings
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your account and preferences</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push('/dashboard')}
              className="border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm px-3 py-1.5 rounded-lg"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Settings Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
              <nav className="space-y-1.5">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        router.push(`/settings?tab=${tab.id}`);
                      }}
                      className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        activeTab === tab.id
                          ? 'bg-[#EEF2FF] text-primary rounded-lg'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                      }`}
                    >
                      <Icon className="h-5 w-5 mr-3" />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Settings Content */}
          <div className="lg:col-span-3">
            <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Profile Information</h2>
                  <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500 dark:text-gray-400" />
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary text-base"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500 dark:text-gray-400" />
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary text-base"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Bio</label>
                        <textarea
                          rows={3}
                          className="w-full px-4 py-3 border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary text-base"
                          placeholder="Tell us about yourself..."
                        ></textarea>
                      </div>

                      <div className="flex justify-end">
                        <Button
                          type="submit"
                          className="todo-btn todo-btn-primary text-base px-4 py-2"
                        >
                          <Save className="h-4 w-4 mr-2" />
                          Save Changes
                        </Button>
                      </div>
                    </div>
                  </form>
                </div>
              )}

              {activeTab === 'account' && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Account Settings</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div>
                        <h3 className="text-base font-medium text-gray-900 dark:text-white">Delete Account</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Permanently remove your account and all data</p>
                      </div>
                      <Button variant="outline" className="todo-btn todo-btn-outline text-red-600 hover:bg-red-50 text-base px-4 py-2 rounded-lg">
                        Delete
                      </Button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div>
                        <h3 className="text-base font-medium text-gray-900 dark:text-white">Export Data</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Download a copy of your data</p>
                      </div>
                      <Button variant="outline" className="todo-btn todo-btn-outline text-base px-4 py-2 rounded-lg">
                        Export
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Notification Preferences</h2>
                  <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-border rounded-xl">
                        <div className="flex items-center">
                          <Bell className="h-5 w-5 text-primary mr-3" />
                          <div>
                            <h3 className="text-base font-medium text-gray-900 dark:text-white">Email Notifications</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Receive email updates about your tasks</p>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          name="notifications"
                          checked={formData.notifications}
                          onChange={handleInputChange as React.ChangeEventHandler<HTMLInputElement>}
                          className="h-5 w-5 text-primary rounded focus:ring-primary border-border"
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 border border-border rounded-xl">
                        <div className="flex items-center">
                          <Calendar className="h-5 w-5 text-primary mr-3" />
                          <div>
                            <h3 className="text-base font-medium text-gray-900 dark:text-white">Daily Reminders</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Get reminders for upcoming tasks</p>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked
                          className="h-5 w-5 text-primary rounded focus:ring-primary border-border"
                        />
                      </div>

                      <div className="flex justify-end">
                        <Button
                          type="submit"
                          className="todo-btn todo-btn-primary text-base px-4 py-2"
                        >
                          <Save className="h-4 w-4 mr-2" />
                          Save Preferences
                        </Button>
                      </div>
                    </div>
                  </form>
                </div>
              )}

              {activeTab === 'appearance' && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Appearance</h2>
                  <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Theme</label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          {['light', 'dark', 'system'].map((theme) => (
                            <label
                              key={theme}
                              className={`flex items-center p-3 border rounded-xl cursor-pointer text-base ${
                                formData.theme === theme
                                  ? 'border-primary bg-primary/5'
                                  : 'border-border hover:border-primary/50'
                              }`}
                            >
                              <input
                                type="radio"
                                name="theme"
                                value={theme}
                                checked={formData.theme === theme}
                                onChange={handleInputChange as React.ChangeEventHandler<HTMLInputElement>}
                                className="h-5 w-5 text-primary focus:ring-primary"
                              />
                              <span className="ml-3 capitalize font-medium text-gray-900 dark:text-white">{theme}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <Button
                          type="submit"
                          className="todo-btn todo-btn-primary text-base px-4 py-2"
                        >
                          <Save className="h-4 w-4 mr-2" />
                          Save Appearance
                        </Button>
                      </div>
                    </div>
                  </form>
                </div>
              )}

              {activeTab === 'security' && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Security Settings</h2>
                  <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-border rounded-xl">
                        <div className="flex items-center">
                          <Lock className="h-5 w-5 text-primary mr-3" />
                          <div>
                            <h3 className="text-base font-medium text-gray-900 dark:text-white">Two-Factor Authentication</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Add an extra layer of security</p>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          name="twoFactor"
                          checked={formData.twoFactor}
                          onChange={handleInputChange as React.ChangeEventHandler<HTMLInputElement>}
                          className="h-5 w-5 text-primary rounded focus:ring-primary border-border"
                        />
                      </div>

                      <div className="p-4 bg-gray-50 rounded-xl">
                        <h3 className="text-base font-medium text-gray-900 dark:text-white mb-3">Change Password</h3>
                        <div className="space-y-3">
                          <input
                            type="password"
                            placeholder="Current password"
                            className="w-full px-3 py-2.5 border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary text-base"
                          />
                          <input
                            type="password"
                            placeholder="New password"
                            className="w-full px-3 py-2.5 border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary text-base"
                          />
                          <input
                            type="password"
                            placeholder="Confirm new password"
                            className="w-full px-3 py-2.5 border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary text-base"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <Button
                          type="submit"
                          className="todo-btn todo-btn-primary text-base px-4 py-2"
                        >
                          <Save className="h-4 w-4 mr-2" />
                          Update Security
                        </Button>
                      </div>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
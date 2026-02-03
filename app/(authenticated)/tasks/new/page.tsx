'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Calendar,
  Flag,
  Save,
  X,
  Check,
  AlertCircle,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/app/providers';
import { taskApi } from '@/lib/api';
import { Task as TaskType } from '@/types';

export default function CreateEditTaskPage() {
  const router = useRouter();
  const params = useParams();
  const taskId = params.id as string;
  const isEditing = !!taskId;

  const { session, signOut, loading: authLoading } = useAuth();
  const [task, setTask] = useState({
    title: '',
    description: '',
    is_completed: false,
    dueDate: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !session) {
      router.push('/auth/login');
    }
  }, [session, authLoading, router]);

  // Load task for editing
  useEffect(() => {
    if (isEditing && session?.user?.id) {
      loadTask();
    } else if (!isEditing) {
      setLoading(false);
    }
  }, [isEditing, session]);

  const loadTask = async () => {
    try {
      const userId = session?.user?.id;
      if (userId) {
        // Call the API to get the specific task
        const taskData = await taskApi.getTask(userId, taskId);

        setTask({
          title: taskData.title,
          description: taskData.description || '',
          is_completed: taskData.is_completed,
          dueDate: taskData.created_at.substring(0, 10) // Format as YYYY-MM-DD
        });
      }
    } catch (err) {
      console.error('Error loading task:', err);
      setError('Failed to load task');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!task.title.trim()) {
      setError('Task title is required');
      return;
    }

    try {
      const userId = session?.user?.id;
      if (userId) {
        if (isEditing) {
          // Update task
          await taskApi.updateTask(userId, taskId, {
            title: task.title,
            description: task.description,
            is_completed: task.is_completed
          });
        } else {
          // Create new task
          await taskApi.createTask(userId, {
            title: task.title,
            description: task.description,
            is_completed: task.is_completed
          });
        }
        router.push('/tasks');
        router.refresh();
      }
    } catch (err) {
      console.error('Error saving task:', err);
      setError('Failed to save task');
    }
  };

  const handleCancel = () => {
    router.push('/tasks');
  };

  if (loading || authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600 mb-4"></div>
          <div className="text-xl text-gray-800 font-medium">Loading...</div>
          <div className="text-sm text-gray-600 mt-2">Preparing your task form</div>
        </div>
      </div>
    );
  }

  if (!session) {
    return null; // Redirect effect will handle navigation
  }

  return (
    <div className="bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border h-16 flex items-center px-4">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center">
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-primary to-primary-foreground flex items-center justify-center">
                <span className="text-white font-bold text-sm">TF</span>
              </div>
              <span className="ml-2 text-lg font-semibold text-gray-900 dark:text-white">
                TaskFlow
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Link href="/dashboard">
              <Button variant="outline" size="sm" className="border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 text-xs px-2 py-1">
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="bg-card rounded-lg border border-border shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border-b border-border">
              <div>
                <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {isEditing ? 'Edit Task' : 'Create New Task'}
                </h1>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  {isEditing ? 'Update your task details' : 'Add a new task to your list'}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push('/tasks')}
                className="border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 text-xs px-2 py-1"
              >
                <ArrowLeft className="mr-1 h-3 w-3" />
                Back to Tasks
              </Button>
            </div>
            <div className="p-4">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg mb-4 flex items-center">
                  <AlertCircle className="mr-2 h-4 w-4" />
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-xs font-medium text-gray-700 dark:text-gray-300">Title *</Label>
                    <Input
                      id="title"
                      value={task.title}
                      onChange={(e) => setTask({...task, title: e.target.value})}
                      placeholder="Task title"
                      className="h-9 text-sm border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-md px-3"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-xs font-medium text-gray-700 dark:text-gray-300">Description</Label>
                    <Textarea
                      id="description"
                      value={task.description}
                      onChange={(e) => setTask({...task, description: e.target.value})}
                      placeholder="Task description (optional)"
                      rows={3}
                      className="text-sm border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-md px-3 py-2"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="completed" className="text-xs font-medium text-gray-700 dark:text-gray-300">Status</Label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="completed"
                          checked={task.is_completed}
                          onChange={(e) => setTask({...task, is_completed: e.target.checked})}
                          className="h-4 w-4 text-primary rounded focus:ring-primary border-border"
                        />
                        <span className="text-xs text-gray-900 dark:text-white">Completed</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dueDate" className="text-xs font-medium text-gray-700 dark:text-gray-300">Due Date</Label>
                      <div className="relative">
                        <Calendar className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400" />
                        <Input
                          id="dueDate"
                          type="date"
                          value={task.dueDate}
                          onChange={(e) => setTask({...task, dueDate: e.target.value})}
                          className="pl-8 h-9 text-sm border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-md px-3"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2 pt-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCancel}
                      className="border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 text-xs px-2 py-1"
                    >
                      <X className="mr-1 h-3 w-3" />
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="todo-btn todo-btn-primary text-xs"
                    >
                      <Save className="mr-1 h-3 w-3" />
                      {isEditing ? 'Update Task' : 'Create Task'}
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
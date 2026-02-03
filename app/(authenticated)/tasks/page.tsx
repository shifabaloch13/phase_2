'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Plus,
  Check,
  Trash2,
  Calendar,
  Flag,
  Filter,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Edit
} from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/app/providers';
import { taskApi } from '@/lib/api';
import { Task as TaskType } from '@/types';

export default function TasksPage() {
  const router = useRouter();
  const { session, signOut, loading: authLoading } = useAuth();
  const [tasks, setTasks] = useState<TaskType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all');

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !session) {
      router.push('/auth/login');
    }
  }, [session, authLoading, router]);

  // Load tasks when component mounts
  useEffect(() => {
    if (session?.user?.id) {
      loadTasks();
    } else if (session === null && !authLoading) {
      // If session is explicitly null and auth is no longer loading, redirect to login
      router.push('/auth/login');
    }
  }, [session, authLoading, router]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      // Assuming user ID is available in session
      const userId = session?.user?.id;
      if (userId) {
        const data = await taskApi.getTasks(userId);

        // Extract tasks from the response - check if it's the full response object or just the array
        if (data && Array.isArray(data.tasks)) {
          setTasks(data.tasks);
        } else if (Array.isArray(data)) {
          setTasks(data);
        } else {
          console.error('Unexpected data format from getTasks:', data);
          setTasks([]);
        }
      }
    } catch (err) {
      console.error('Error loading tasks:', err);
      setError('Failed to load tasks');
      setLoading(false); // Make sure to stop loading even on error
    } finally {
      setLoading(false);
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.is_completed;
    if (filter === 'pending') return !task.is_completed;
    return true;
  });

  const toggleTaskCompletion = async (taskId: string) => {
    try {
      const task = tasks.find(t => t.id === taskId);
      if (task) {
        const userId = session?.user?.id;
        if (userId) {
          const updatedTask = await taskApi.updateTaskCompletion(userId, taskId, !task.is_completed);
          setTasks(tasks.map(t => t.id === taskId ? updatedTask : t));
        }
      }
    } catch (err) {
      console.error('Error updating task completion:', err);
      setError('Failed to update task status');
    }
  };

  const deleteTask = async (taskId: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        const userId = session?.user?.id;
        if (userId) {
          await taskApi.deleteTask(userId, taskId);
          setTasks(tasks.filter(task => task.id !== taskId));
        }
      } catch (err) {
        console.error('Error deleting task:', err);
        setError('Failed to delete task');
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      router.push('/');
      router.refresh();
    } catch (err) {
      console.error('Logout error:', err);
      router.push('/auth/login');
    }
  };

  return (
    <div className="container max-w-6xl mx-auto px-4 spacing-loose">
      {/* Loading state - only show this when loading or authLoading is true */}
      {(loading || authLoading) && (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
            <div className="text-xl text-gray-900 dark:text-white font-medium">Loading your tasks...</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">Fetching your latest tasks</div>
          </div>
        </div>
      )}

      {/* Main content - only show when not loading */}
      {!loading && !authLoading && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              All Tasks
            </h1>
            <Button
              onClick={() => router.push('/tasks/new')}
              className="btn-primary text-sm py-2 px-4"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Task
            </Button>
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-3 mb-8">
            <span className="text-sm font-medium text-gray-900 dark:text-white">Filter:</span>
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              onClick={() => setFilter('all')}
              className={filter === 'all'
                ? 'btn-primary text-sm'
                : 'btn-secondary text-sm'
              }
            >
              All
            </Button>
            <Button
              variant={filter === 'completed' ? 'default' : 'outline'}
              onClick={() => setFilter('completed')}
              className={filter === 'completed'
                ? 'btn-primary text-sm'
                : 'btn-secondary text-sm'
              }
            >
              Completed
            </Button>
            <Button
              variant={filter === 'pending' ? 'default' : 'outline'}
              onClick={() => setFilter('pending')}
              className={filter === 'pending'
                ? 'btn-primary text-sm'
                : 'btn-secondary text-sm'
              }
            >
              Pending
            </Button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center">
              <AlertCircle className="mr-2 h-5 w-5" />
              {error}
            </div>
          )}

          {/* Tasks List */}
          <div>
            {filteredTasks.length === 0 ? (
              <div className="card-container text-center py-8">
                <div className="mx-auto h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-gray-500 dark:text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">No tasks yet</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-md">
                  {filter === 'completed'
                    ? 'You have not completed any tasks yet.'
                    : filter === 'pending'
                    ? 'You have no pending tasks.'
                    : 'Get started by adding a new task.'}
                </p>
                <Button
                  onClick={() => router.push('/tasks/new')}
                  className="btn-primary text-sm"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add your first task
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {Array.isArray(filteredTasks) && filteredTasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    className="task-item group flex items-center justify-between p-4 bg-card rounded-lg border border-border hover:shadow-md transition-shadow"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                  >
                    <div className="task-content flex items-center flex-1">
                      <div className="task-checkbox-container mr-4">
                        <input
                          type="checkbox"
                          checked={task.is_completed}
                          onChange={() => toggleTaskCompletion(task.id)}
                          className="custom-checkbox h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className={`task-title ${task.is_completed ? 'text-gray-500 dark:text-gray-400 line-through' : 'text-gray-900 dark:text-white'} text-base font-medium`}>
                          {task.title}
                        </h3>
                        {task.description && (
                          <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{task.description}</p>
                        )}
                        <div className="task-meta flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                          <span className="mr-3 flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {new Date(task.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            task.is_completed
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {task.is_completed ? 'Completed' : 'Pending'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="task-actions flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/tasks/${task.id}`)}
                        className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteTask(task.id)}
                        className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
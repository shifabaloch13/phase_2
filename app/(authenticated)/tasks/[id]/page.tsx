'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Save,
  X,
  Check,
  Trash2,
  Edit3,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/app/providers';
import { taskApi } from '@/lib/api';
import { Task as TaskType } from '@/types';

export default function TaskDetailPage() {
  const router = useRouter();
  const params = useParams();
  const taskId = params.id as string;

  const { session, signOut, loading: authLoading } = useAuth();
  const [task, setTask] = useState<TaskType | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    is_completed: false
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !session) {
      router.push('/auth/login');
    }
  }, [session, authLoading, router]);

  // Load task details
  useEffect(() => {
    if (session?.user?.id && taskId) {
      loadTask();
    }
  }, [session, taskId]);

  const loadTask = async () => {
    try {
      setLoading(true);
      const userId = session?.user?.id;
      if (userId) {
        // Call the API to get the specific task
        const taskData = await taskApi.getTask(userId, taskId);

        setTask(taskData);
        setEditForm({
          title: taskData.title,
          description: taskData.description || '',
          is_completed: taskData.is_completed
        });
      }
    } catch (err) {
      console.error('Error loading task:', err);
      setError('Failed to load task');
    } finally {
      setLoading(false);
    }
  };

  const handleEditToggle = () => {
    if (isEditing) {
      // Cancel editing, revert to original values
      if (task) {
        setEditForm({
          title: task.title,
          description: task.description || '',
          is_completed: task.is_completed
        });
      }
    }
    setIsEditing(!isEditing);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!editForm.title.trim()) {
      setError('Task title is required');
      return;
    }

    try {
      const userId = session?.user?.id;
      if (userId) {
        // Call the API to update the task
        const updatedTask = await taskApi.updateTask(userId, taskId, {
          title: editForm.title,
          description: editForm.description,
          is_completed: editForm.is_completed
        });

        setTask(updatedTask);
        setIsEditing(false);
      }
    } catch (err) {
      console.error('Error updating task:', err);
      setError('Failed to update task');
    }
  };

  const toggleTaskCompletion = async () => {
    if (!task) return;

    try {
      const userId = session?.user?.id;
      if (userId) {
        // Call the API to update task completion
        const updatedTask = await taskApi.updateTaskCompletion(userId, taskId, !task.is_completed);

        setTask(updatedTask);
        setEditForm(prev => ({
          ...prev,
          is_completed: !prev.is_completed
        }));
      }
    } catch (err) {
      console.error('Error updating task completion:', err);
      setError('Failed to update task status');
    }
  };

  const deleteTask = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        const userId = session?.user?.id;
        if (userId) {
          // Call the API to delete the task
          await taskApi.deleteTask(userId, taskId);

          router.push('/tasks');
          router.refresh();
        }
      } catch (err) {
        console.error('Error deleting task:', err);
        setError('Failed to delete task');
      }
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
          <div className="text-xl text-gray-800 font-medium">Loading task...</div>
          <div className="text-sm text-gray-600 mt-2">Fetching your task details</div>
        </div>
      </div>
    );
  }

  if (!session) {
    return null; // Redirect effect will handle navigation
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-indigo-500">⚠️</span>
          </div>
          <div className="text-xl text-gray-800 font-medium">Task not found</div>
          <div className="text-sm text-gray-600 mt-2">The task you're looking for doesn't exist or has been deleted</div>
          <Button
            variant="outline"
            className="mt-4 border-2 border-gray-300 hover:border-indigo-400"
            onClick={() => router.push('/tasks')}
          >
            Go to Tasks
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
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
          <Card>
            <CardHeader className="p-4 border-b border-border">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {isEditing ? 'Edit Task' : 'Task Details'}
                  </h1>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {isEditing ? 'Update your task information' : 'View details of your task'}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1 mt-2 sm:mt-0">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={toggleTaskCompletion}
                    className="border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 text-xs px-2 py-1"
                  >
                    {task.is_completed ? (
                      <>
                        <X className="mr-1 h-3 w-3" />
                        Mark Incomplete
                      </>
                    ) : (
                      <>
                        <Check className="mr-1 h-3 w-3" />
                        Mark Complete
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleEditToggle}
                    className="border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 text-xs px-2 py-1"
                  >
                    {isEditing ? (
                      <>
                        <X className="mr-1 h-3 w-3" />
                        Cancel
                      </>
                    ) : (
                      <>
                        <Edit3 className="mr-1 h-3 w-3" />
                        Edit
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={deleteTask}
                    className="border border-border text-danger hover:bg-red-50 text-xs px-2 py-1"
                  >
                    <Trash2 className="mr-1 h-3 w-3" />
                    Delete
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg mb-4 flex items-center">
                  <AlertCircle className="mr-2 h-4 w-4" />
                  {error}
                </div>
              )}

              {!isEditing ? (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <Label className="text-xs font-medium text-gray-700 dark:text-gray-300">Title</Label>
                    <p className={`text-sm font-medium ${task.is_completed ? 'line-through text-gray-600 dark:text-gray-400' : 'text-gray-900 dark:text-white'}`}>
                      {task.title}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <Label className="text-xs font-medium text-gray-700 dark:text-gray-300">Description</Label>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {task.description || 'No description provided'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label className="text-xs font-medium text-gray-700 dark:text-gray-300">Status</Label>
                      <Badge
                        variant={task.is_completed ? 'secondary' : 'default'}
                        className="text-xs"
                      >
                        {task.is_completed ? 'Completed' : 'Pending'}
                      </Badge>
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs font-medium text-gray-700 dark:text-gray-300">Created</Label>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {new Date(task.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label className="text-xs font-medium text-gray-700 dark:text-gray-300">Updated</Label>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {new Date(task.updated_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleEditSubmit}>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title" className="text-xs font-medium text-gray-700 dark:text-gray-300">Title *</Label>
                      <Input
                        id="title"
                        value={editForm.title}
                        onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                        placeholder="Task title"
                        className="h-9 text-sm border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-md"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description" className="text-xs font-medium text-gray-700 dark:text-gray-300">Description</Label>
                      <Textarea
                        id="description"
                        value={editForm.description}
                        onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                        placeholder="Task description (optional)"
                        rows={3}
                        className="text-sm border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-md"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-gray-700 dark:text-gray-300">Status</Label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="completed"
                          checked={editForm.is_completed}
                          onChange={(e) => setEditForm({...editForm, is_completed: e.target.checked})}
                          className="h-4 w-4 text-primary rounded focus:ring-primary border-border"
                        />
                        <span className="text-xs text-gray-900 dark:text-white">Completed</span>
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
                        Save Changes
                      </Button>
                    </div>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
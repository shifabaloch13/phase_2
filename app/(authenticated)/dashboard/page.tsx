'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Plus,
  Trash2,
  TrendingUp,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '@/app/providers';
import { taskApi } from '@/lib/api';
import { Task as TaskType } from '@/types';

export default function Dashboard() {
  const router = useRouter();
  const { session, signOut, loading: authLoading } = useAuth();
  const [isMounted, setIsMounted] = useState(false);

  const [tasks, setTasks] = useState<TaskType[]>([]);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    is_completed: false,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });

  // Debug log to see session state
  console.log("Current Session State:", session, "Auth Loading:", authLoading);

  // Trigger mount state after client-side hydration
  useEffect(() => {
    setIsMounted(true);
  }, []);

      // Check session status with grace period to avoid redirect race condition
  useEffect(() => {
    let redirectTimeout: NodeJS.Timeout;

    console.log("Dashboard: Effect triggered - isMounted:", isMounted, "authLoading:", authLoading, "session:", session);

    if (isMounted && !authLoading && !session) {
      console.log("Dashboard: No session, setting redirect with grace period...");

      // Set redirect after 3 seconds grace period
      redirectTimeout = setTimeout(() => {
        console.log("Dashboard: Grace period ended, redirecting to login");
        router.push('/auth/login');
      }, 3000);
    } else if (isMounted && !authLoading && session) {
      console.log("Dashboard: Session found, not redirecting");
    }

    // Clean up timeout if deps change
    return () => {
      if (redirectTimeout) {
        clearTimeout(redirectTimeout);
      }
    };
  }, [isMounted, authLoading, session]);

  // Bypass guard: If session is null but token exists in localStorage, be more patient
  useEffect(() => {
    if (isMounted && !authLoading && !session) {
      const tokenExists = typeof window !== 'undefined' && localStorage.getItem('access_token') !== null;
      console.log("Dashboard: Session null but token exists in localStorage:", tokenExists);

      if (tokenExists) {
        // Log for debugging - token exists but session hasn't loaded
        console.log("Dashboard: Token detected in localStorage but session state not updated yet");

        // Potentially trigger auth provider to recheck session
        // For now, we'll just log this state for debugging
      }
    }
  }, [isMounted, authLoading, session]);

  // Redirect effect when no session is found after sufficient time
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isMounted && !authLoading && !session) {
      console.log("Dashboard: No session after auth loading completed, will redirect to login after 4 seconds...");

      // Wait longer to ensure all auth checks are complete
      timer = setTimeout(() => {
        console.log("Dashboard: Redirecting to login after timeout - session still not loaded");
        router.push('/auth/login');
      }, 4000); // Increased to 4 seconds to allow more time for session to load if token exists
    }

    // Clear timeout if session becomes available before timeout
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [isMounted, authLoading, session, router]);

  // Check for token in localStorage for debugging
  useEffect(() => {
    const tokenExists = typeof window !== 'undefined' && localStorage.getItem('access_token') !== null;
    console.log("TOKEN CHECK in localStorage:", tokenExists);
  }, []);

  useEffect(() => {
    if (isMounted && session?.user?.id) {
      console.log("Dashboard: Session found, loading tasks...");
      loadTasks();
    } else if (isMounted && !authLoading) {
      console.log("Dashboard: No session, not loading tasks");
    }
  }, [isMounted, session, authLoading, router]);

  useEffect(() => {
    const completed = tasks.filter(t => t.is_completed).length;
    setStats({
      total: tasks.length,
      completed,
      pending: tasks.length - completed,
    });
  }, [tasks]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const userId = session?.user?.id;
      if (!userId) return;

      // The task API will use credentials: 'include' to send HttpOnly cookie
      const data = await taskApi.getTasks(userId);

      // Extract tasks from the response - backend returns an object with tasks array and metadata
      if (data && Array.isArray(data.tasks)) {
        setTasks(data.tasks);
      } else if (Array.isArray(data)) {
        // Fallback if the API returns just the array directly
        setTasks(data);
      } else {
        // Handle case where response format is unexpected
        console.error('Unexpected data format from getTasks:', data);
        setTasks([]);
      }
    } catch (err) {
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    try {
      const userId = session?.user?.id;
      if (!userId) return;

      const created = await taskApi.createTask(userId, newTask);
      setTasks([...tasks, created]);
      setNewTask({ title: '', description: '', is_completed: false });
    } catch {
      setError('Failed to create task');
    }
  };

  const toggleTaskCompletion = async (taskId: string) => {
    try {
      const task = tasks.find(t => t.id === taskId);
      if (!task) return;

      const userId = session?.user?.id;
      if (!userId) return;

      const updated = await taskApi.updateTaskCompletion(
        userId,
        taskId,
        !task.is_completed
      );

      setTasks(tasks.map(t => (t.id === taskId ? updated : t)));
    } catch {
      setError('Failed to update task');
    }
  };

  const deleteTask = async (taskId: string) => {
    if (!confirm('Are you sure?')) return;

    try {
      const userId = session?.user?.id;
      if (!userId) return;

      await taskApi.deleteTask(userId, taskId);
      setTasks(tasks.filter(t => t.id !== taskId));
    } catch {
      setError('Failed to delete task');
    }
  };

  // Implement stable shell pattern with conditional rendering inside
  return (
    <div className="container max-w-7xl mx-auto spacing-loose">

      {/* Stable shell - always render the same base structure */}
      {!isMounted ? (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p>Loading dashboard...</p>
          </div>
        </div>
      ) : authLoading ? (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p>Verifying authentication...</p>
          </div>
        </div>
      ) : !session ? (
        // Check if token exists in localStorage but session hasn't loaded yet
        (() => {
          const tokenInLocalStorage = typeof window !== 'undefined' && localStorage.getItem('access_token') !== null;
          return (
            <div className="flex items-center justify-center min-h-screen">
              <div className="text-center">
                <p>
                  {!tokenInLocalStorage
                    ? "You are not logged in."
                    : "Verifying authentication..."}
                </p>
                <p>Redirecting to login...</p>
              </div>
            </div>
          );
        })()
      ) : (
        // Authenticated user - render main dashboard
        <>
          {loading && (
            <div className="min-h-screen flex items-center justify-center">
              Loading...
            </div>
          )}

          {!loading && (
            <div className="max-w-4xl mx-auto">
              {/* Welcome Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-8 p-6 bg-card rounded-xl border border-border shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
                    <p className="text-sm text-gray-800 dark:text-gray-300 mt-1">
                      Welcome back! Here's your progress overview.
                    </p>
                  </div>
                  <div className="text-sm bg-secondary px-4 py-2 rounded-lg text-gray-800 dark:text-gray-200 font-medium">
                    {new Date().toLocaleDateString()}
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="bg-muted/50 p-4 rounded-lg border border-border">
                    <div className="flex items-center">
                      <TrendingUp className="h-5 w-5 text-primary mr-2" />
                      <div>
                        <p className="text-xs text-gray-700 dark:text-gray-400">Total Tasks</p>
                        <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">{stats.total}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg border border-border">
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      <div>
                        <p className="text-xs text-gray-700 dark:text-gray-400">Completed</p>
                        <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">{stats.completed}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg border border-border">
                    <div className="flex items-center">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
                      <div>
                        <p className="text-xs text-gray-700 dark:text-gray-400">Pending</p>
                        <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">{stats.pending}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Tasks Section */}
              <div className="bg-card rounded-xl border border-border shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Your Tasks</h2>

                {tasks.length === 0 ? (
                  <div className="text-center py-8 text-gray-700 dark:text-gray-400">
                    <p>No tasks yet. Add your first task to get started!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {Array.isArray(tasks) && tasks.map(task => (
                      <div key={task.id} className={`flex justify-between items-center p-4 rounded-lg border ${task.is_completed ? 'bg-green-50/30 border-green-200 dark:border-green-800' : 'bg-muted/30 border-border'} transition-colors`}>
                        <label className="flex items-center gap-3 flex-1 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={task.is_completed}
                            onChange={() => toggleTaskCompletion(task.id)}
                            className="h-5 w-5 rounded border-input bg-background ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-transform hover:scale-110"
                          />
                          <span className={`${task.is_completed ? 'text-gray-600 dark:text-gray-400 line-through' : 'text-gray-900 dark:text-gray-100 font-medium'}`}>
                            {task.title}
                          </span>
                        </label>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => deleteTask(task.id)}
                          className="ml-2"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add Task Form */}
                <form onSubmit={handleAddTask} className="mt-6 pt-6 border-t border-border">
                  <div className="flex gap-2">
                    <Input
                      value={newTask.title}
                      onChange={e =>
                        setNewTask({ ...newTask, title: e.target.value })
                      }
                      placeholder="What do you need to do?"
                      className="flex-1"
                    />
                    <Button type="submit" className="bg-primary hover:bg-primary/90">
                      <Plus className="h-4 w-4 mr-2" />
                      Add
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}







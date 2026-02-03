'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  Circle,
  Flag,
  Calendar,
  MoreHorizontal,
  Plus,
  Search,
  Filter,
  AlertCircle,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/app/providers';
import { taskApi } from '@/lib/api';
import { Task as TaskType } from '@/types';

export default function CompletedTasksPage() {
  const router = useRouter();
  const { session, signOut, loading: authLoading } = useAuth();
  const [tasks, setTasks] = useState<TaskType[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<TaskType[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !session) {
      router.push('/auth/login');
    }
  }, [session, authLoading, router]);

  useEffect(() => {
    if (session?.user?.id) {
      loadTasks();
    }
  }, [session]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const userId = session?.user?.id;
      if (userId) {
        const data = await taskApi.getTasks(userId);

        // Extract tasks from the response - check if it's the full response object or just the array
        let tasksArray;
        if (data && Array.isArray(data.tasks)) {
          tasksArray = data.tasks;
        } else if (Array.isArray(data)) {
          tasksArray = data;
        } else {
          console.error('Unexpected data format from getTasks:', data);
          tasksArray = [];
        }

        // Filter for completed tasks
        const completedTasks = tasksArray.filter((task: TaskType) => task.is_completed);
        setTasks(completedTasks);
        setFilteredTasks(completedTasks);
      }
    } catch (err) {
      console.error('Error loading tasks:', err);
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  // Update filtered tasks when tasks or search term changes
  useEffect(() => {
    const filtered = tasks.filter(task =>
      task.is_completed &&
      task.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredTasks(filtered);
  }, [tasks, searchTerm]);

  const toggleTaskCompletion = async (taskId: string) => {
    try {
      const userId = session?.user?.id;
      if (userId) {
        const updatedTask = await taskApi.updateTaskCompletion(userId, taskId, false);
        setTasks(tasks.map(task =>
          task.id === taskId ? updatedTask : task
        ));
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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high': return 'High';
      case 'medium': return 'Medium';
      case 'low': return 'Low';
      default: return 'Normal';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      {/* Loading state - only show this when loading or authLoading is true */}
      {(loading || authLoading) && (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
            <div className="text-xl text-gray-900 dark:text-white font-medium">Loading completed tasks...</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">Fetching your completed tasks</div>
          </div>
        </div>
      )}

      {/* Main content - only show when not loading */}
      {!loading && !authLoading && (
        <div className="max-w-6xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="section-header mb-8 text-center">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Completed Tasks
              </h1>
              <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
                Tasks you've completed
              </p>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search completed tasks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-10 border border-input focus:border-primary focus:ring-1 focus:ring-primary/50 rounded-lg"
                />
              </div>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 p-4">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Completed</p>
                    <p className="text-xl font-semibold text-gray-900 dark:text-white">{filteredTasks.length}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 p-4">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-md bg-green-500/10 flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">High Priority</p>
                    <p className="text-xl font-semibold text-gray-900 dark:text-white">
                      {filteredTasks.filter(t => t.priority === 'high').length}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 p-4">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-md bg-purple-500/10 flex items-center justify-center">
                    <Flag className="h-5 w-5 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Completion</p>
                    <p className="text-xl font-semibold text-gray-900 dark:text-white">
                      {tasks.length > 0 ? Math.round((filteredTasks.length / tasks.length) * 100) : 0}%
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Task List */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center">
                <AlertCircle className="mr-2 h-5 w-5" />
                {error}
              </div>
            )}

            {filteredTasks.length === 0 ? (
              <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">No completed tasks</h3>
                <p className="text-gray-600 mb-4">You haven't completed any tasks yet.</p>
                <Button
                  onClick={() => router.push('/tasks/new')}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Task
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {Array.isArray(filteredTasks) && filteredTasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 p-5 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <button
                          onClick={() => toggleTaskCompletion(task.id)}
                          className="mt-1 flex-shrink-0"
                        >
                          {task.is_completed ? (
                            <div className="h-5 w-5 rounded-sm bg-green-500 flex items-center justify-center">
                              <CheckCircle className="h-4 w-4 text-white" />
                            </div>
                          ) : (
                            <div className="h-5 w-5 rounded-sm border-2 border-gray-300 flex items-center justify-center">
                              <Circle className="h-3 w-3 text-transparent" />
                            </div>
                          )}
                        </button>

                        <div className="flex-1 min-w-0">
                          <h3 className={`font-semibold text-base ${
                            task.is_completed ? 'line-through text-gray-500' : 'text-gray-800'
                          }`}>
                            {task.title}
                          </h3>
                          {task.description && (
                            <p className={`text-gray-600 mt-1 text-sm truncate ${task.is_completed ? 'line-through' : ''}`}>
                              {task.description}
                            </p>
                          )}

                          <div className="flex items-center mt-3 space-x-2">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(task.priority || 'medium')} text-white`}>
                              {getPriorityText(task.priority || 'medium')}
                            </span>

                            <span className="text-xs text-gray-500 flex items-center">
                              <Calendar className="h-3 w-3 mr-1" />
                              Completed: {new Date(task.updated_at || task.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </span>
                          </div>
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteTask(task.id)}
                        className="h-7 w-7 p-0 text-gray-400 hover:text-red-600 ml-2"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
};
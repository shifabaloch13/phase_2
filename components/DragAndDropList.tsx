'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Circle, Trash2, Calendar, Flag, Tag, MoreHorizontal } from 'lucide-react';

interface DraggableTask {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  category?: string;
  createdAt: string;
}

interface DragAndDropListProps {
  tasks: DraggableTask[];
  onTaskUpdate: (updatedTasks: DraggableTask[]) => void;
  onTaskToggle: (taskId: string, currentStatus: boolean) => void;
  onTaskDelete: (taskId: string) => void;
}

const DragAndDropList = ({
  tasks,
  onTaskUpdate,
  onTaskToggle,
  onTaskDelete
}: DragAndDropListProps) => {
  const [draggedItem, setDraggedItem] = useState<DraggableTask | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [recentlyCompleted, setRecentlyCompleted] = useState<string | null>(null);

  // Handle task toggle with animation
  const handleTaskToggle = (taskId: string, currentStatus: boolean) => {
    if (!currentStatus) {
      // If marking as complete, trigger animation
      setRecentlyCompleted(taskId);
      setTimeout(() => setRecentlyCompleted(null), 1000); // Reset after animation
    }
    onTaskToggle(taskId, currentStatus);
  };

  const handleDragStart = (e: React.DragEvent, task: DraggableTask) => {
    e.dataTransfer.setData('text/plain', task.id);
    setDraggedItem(task);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    setDragOverIndex(null);

    if (!draggedItem) return;

    const draggedIndex = tasks.findIndex(t => t.id === draggedItem.id);
    if (draggedIndex === dropIndex) return;

    const newTasks = [...tasks];
    const [removed] = newTasks.splice(draggedIndex, 1);
    newTasks.splice(dropIndex, 0, removed);

    onTaskUpdate(newTasks);
    setDraggedItem(null);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setDragOverIndex(null);
  };

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
    >
      <AnimatePresence>
        {tasks.map((task, index) => (
          <motion.div
            key={task.id}
            layout
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{
              duration: 0.3,
              type: "spring",
              stiffness: 300,
              damping: 20
            }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="h-fit relative"
          >
            <div
              draggable
              onDragStart={(e) => handleDragStart(e as unknown as React.DragEvent, task)}
              onDragOver={(e) => handleDragOver(e as unknown as React.DragEvent, index)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e as unknown as React.DragEvent, index)}
              onDragEnd={handleDragEnd}
              className="w-full h-full"
            >
            {recentlyCompleted === task.id && (
              <motion.div
                className="absolute inset-0 pointer-events-none z-10"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 1 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-500/20 rounded-2xl flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                      delay: 0.1
                    }}
                    className="bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 p-4 rounded-full shadow-lg"
                  >
                    <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </motion.div>
                </div>
              </motion.div>
            )}

            <Card
              className={`transition-all duration-300 ease-in-out shadow-lg rounded-2xl overflow-hidden hover:shadow-xl border-0 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm ${
                task.completed
                  ? 'bg-green-50/30 dark:bg-green-900/10 border border-green-200/50 dark:border-green-800/30'
                  : task.priority === 'high'
                    ? 'border border-red-200/50 dark:border-red-800/30'
                    : task.priority === 'medium'
                      ? 'border border-yellow-200/50 dark:border-yellow-800/30'
                      : 'border border-blue-200/50 dark:border-blue-800/30'
              } ${
                dragOverIndex === index ? 'ring-2 ring-primary scale-105' : ''
              }`}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-grow">
                    <motion.button
                      onClick={() => handleTaskToggle(task.id, task.completed)}
                      className="mt-0.5 flex-shrink-0 cursor-pointer"
                      aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
                      whileTap={{ scale: 0.9 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      {task.completed ? (
                        <motion.div
                          className="bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 p-2 rounded-full shadow-sm"
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 20,
                            delay: 0.1
                          }}
                        >
                          <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                        </motion.div>
                      ) : (
                        <motion.div
                          className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 p-2 rounded-full shadow-sm"
                          whileHover={{ scale: 1.1 }}
                          transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        >
                          <Circle className="h-5 w-5 text-muted-foreground" />
                        </motion.div>
                      )}
                    </motion.button>
                    <div className="flex-grow">
                      <motion.h3
                        className={`font-semibold text-lg ${
                          task.completed
                            ? 'line-through text-muted-foreground'
                            : 'text-foreground'
                        }`}
                        initial={false}
                        animate={{
                          opacity: task.completed ? 0.7 : 1,
                          textDecoration: task.completed ? 'line-through' : 'none'
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {task.title}
                      </motion.h3>
                      {task.description && (
                        <motion.p
                          className="text-sm text-muted-foreground mt-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.1 }}
                        >
                          {task.description}
                        </motion.p>
                      )}

                      <motion.div
                        className="flex flex-wrap gap-2 mt-4"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                      >
                        {task.priority && (
                          <span className={`inline-flex items-center text-xs px-3 py-1.5 rounded-full ${
                            task.priority === 'high'
                              ? 'bg-gradient-to-r from-red-100 to-red-200 text-red-800 dark:from-red-900/30 dark:to-red-800/30 dark:text-red-300'
                              : task.priority === 'medium'
                                ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 dark:from-yellow-900/30 dark:to-yellow-800/30 dark:text-yellow-300'
                                : 'bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 dark:from-blue-900/30 dark:to-blue-800/30 dark:text-blue-300'
                          }`}>
                            <Flag className="mr-1 h-3 w-3" />
                            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                          </span>
                        )}

                        {task.dueDate && (
                          <span className="inline-flex items-center text-xs px-3 py-1.5 rounded-full bg-gradient-to-r from-orange-100 to-orange-200 text-orange-800 dark:from-orange-900/30 dark:to-orange-800/30 dark:text-orange-300">
                            <Calendar className="mr-1 h-3 w-3" />
                            {new Date(task.dueDate).toLocaleDateString()}
                          </span>
                        )}

                        {task.category && (
                          <span className="inline-flex items-center text-xs px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 dark:from-purple-900/30 dark:to-purple-800/30 dark:text-purple-300">
                            <Tag className="mr-1 h-3 w-3" />
                            {task.category}
                          </span>
                        )}
                      </motion.div>

                      <motion.div
                        className="flex items-center justify-between mt-5 pt-4 border-t border-border/30"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <div className="flex items-center space-x-4">
                          <p className="text-xs text-muted-foreground">
                            {new Date(task.createdAt).toLocaleDateString()}
                          </p>
                          <div className="flex items-center">
                            <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                          </div>
                        </div>
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onTaskDelete(task.id)}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10 p-0 h-auto rounded-full"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </motion.div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export { DragAndDropList };
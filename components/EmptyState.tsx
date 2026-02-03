'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, CheckCircle, Calendar, Flag, FolderOpen, Search, Coffee, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

const EmptyState = ({
  title,
  subtitle,
  icon,
  showButton = false,
  buttonText = "Add Task",
  onButtonClick
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  showButton?: boolean;
  buttonText?: string;
  onButtonClick?: () => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center py-16"
    >
      <motion.div
        initial={{ scale: 0.8, rotate: -5 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
          delay: 0.2
        }}
        className="mb-6"
      >
        <div className="bg-gradient-to-br from-primary/10 to-indigo-500/10 p-8 rounded-2xl shadow-lg">
          {icon}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="max-w-md text-center"
      >
        <Card className="text-center shadow-lg rounded-2xl border-0 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6">{subtitle}</p>
            {showButton && (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={onButtonClick}
                  className="bg-gradient-to-r from-primary to-indigo-500 hover:from-primary/90 hover:to-indigo-500/90 text-primary-foreground rounded-xl h-12 px-6 shadow-lg"
                >
                  <Plus className="mr-2 h-5 w-5" />
                  {buttonText}
                </Button>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export { EmptyState };
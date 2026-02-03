'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedTaskCardProps extends React.HTMLAttributes<HTMLDivElement> {
  completed: boolean;
  children: React.ReactNode;
}

const AnimatedTaskCard = React.forwardRef<HTMLDivElement, AnimatedTaskCardProps>(
  ({ completed, children, className, ...props }, ref) => {
    // Destructure and exclude drag-related props that conflict with framer-motion
    const { onDrag, onDragStart, onDragEnd, onDragOver, onDragEnter, onDragLeave, onDrop, ...filteredProps } = props as any;

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        whileHover={{ y: -5 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "border-l-4 transition-all duration-200",
          completed
            ? 'border-l-green-500 bg-muted/20'
            : 'border-l-primary',
          className
        )}
        {...filteredProps}
      >
        {children}
      </motion.div>
    );
  }
);

AnimatedTaskCard.displayName = 'AnimatedTaskCard';

export { AnimatedTaskCard };
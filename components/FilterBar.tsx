'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Filter,
  Calendar,
  Flag,
  CheckCircle,
  Circle,
  Clock,
  X
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { motion } from 'framer-motion';

interface FilterOptions {
  status?: 'all' | 'completed' | 'pending';
  priority?: 'all' | 'low' | 'medium' | 'high';
  dueDate?: 'all' | 'overdue' | 'today' | 'week' | 'month';
}

interface FilterBarProps {
  onFilterChange: (filters: FilterOptions) => void;
}

const FilterBar = ({ onFilterChange }: FilterBarProps) => {
  const [activeFilters, setActiveFilters] = useState<FilterOptions>({});
  const [showPriorityDropdown, setShowPriorityDropdown] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showDueDateDropdown, setShowDueDateDropdown] = useState(false);

  const handlePriorityFilter = (priority: 'all' | 'low' | 'medium' | 'high') => {
    let newFilters = { ...activeFilters };
    if (priority === 'all') {
      delete newFilters.priority;
    } else {
      newFilters = { ...newFilters, priority };
    }
    setActiveFilters(newFilters);
    onFilterChange(newFilters);
    setShowPriorityDropdown(false);
  };

  const handleStatusFilter = (status: 'all' | 'completed' | 'pending') => {
    let newFilters = { ...activeFilters };
    if (status === 'all') {
      delete newFilters.status;
    } else {
      newFilters = { ...newFilters, status };
    }
    setActiveFilters(newFilters);
    onFilterChange(newFilters);
    setShowStatusDropdown(false);
  };

  const handleDueDateFilter = (dueDate: 'all' | 'overdue' | 'today' | 'week' | 'month') => {
    let newFilters = { ...activeFilters };
    if (dueDate === 'all') {
      delete newFilters.dueDate;
    } else {
      newFilters = { ...newFilters, dueDate };
    }
    setActiveFilters(newFilters);
    onFilterChange(newFilters);
    setShowDueDateDropdown(false);
  };

  const removeFilter = (filterType: keyof FilterOptions) => {
    const newFilters = { ...activeFilters };
    // Create a copy and delete the specific property using type assertion
    const filtersCopy = { ...newFilters } as any;
    delete filtersCopy[filterType];
    setActiveFilters(filtersCopy);
    onFilterChange(filtersCopy);
  };

  const clearAllFilters = () => {
    setActiveFilters({});
    onFilterChange({});
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-wrap items-center gap-3 mb-6"
    >
      <DropdownMenu>
        <DropdownMenuTrigger className="h-10 px-4 rounded-xl border text-sm font-medium">
          <div className="flex items-center">
            <Flag className="mr-2 h-4 w-4" />
            Priority
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="rounded-xl p-1">
          <DropdownMenuItem
            onClick={() => { handlePriorityFilter('all'); setShowPriorityDropdown(false); }}
            className="rounded-lg"
          >
            All Priorities
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => { handlePriorityFilter('high'); setShowPriorityDropdown(false); }}
            className="rounded-lg"
          >
            High Priority
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => { handlePriorityFilter('medium'); setShowPriorityDropdown(false); }}
            className="rounded-lg"
          >
            Medium Priority
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => { handlePriorityFilter('low'); setShowPriorityDropdown(false); }}
            className="rounded-lg"
          >
            Low Priority
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger className="h-10 px-4 rounded-xl border text-sm font-medium">
          <div className="flex items-center">
            <CheckCircle className="mr-2 h-4 w-4" />
            Status
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="rounded-xl p-1">
          <DropdownMenuItem
            onClick={() => { handleStatusFilter('all'); setShowStatusDropdown(false); }}
            className="rounded-lg"
          >
            All Status
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => { handleStatusFilter('completed'); setShowStatusDropdown(false); }}
            className="rounded-lg"
          >
            Completed
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => { handleStatusFilter('pending'); setShowStatusDropdown(false); }}
            className="rounded-lg"
          >
            Pending
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger className="h-10 px-4 rounded-xl border text-sm font-medium">
          <div className="flex items-center">
            <Calendar className="mr-2 h-4 w-4" />
            Due Date
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="rounded-xl p-1">
          <DropdownMenuItem
            onClick={() => { handleDueDateFilter('all'); setShowDueDateDropdown(false); }}
            className="rounded-lg"
          >
            All Dates
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => { handleDueDateFilter('overdue'); setShowDueDateDropdown(false); }}
            className="rounded-lg"
          >
            Overdue
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => { handleDueDateFilter('today'); setShowDueDateDropdown(false); }}
            className="rounded-lg"
          >
            Today
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => { handleDueDateFilter('week'); setShowDueDateDropdown(false); }}
            className="rounded-lg"
          >
            This Week
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => { handleDueDateFilter('month'); setShowDueDateDropdown(false); }}
            className="rounded-lg"
          >
            This Month
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {(activeFilters.priority || activeFilters.status || activeFilters.dueDate) && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-wrap gap-2"
        >
          {activeFilters.priority && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
            >
              <Badge variant="secondary" className="flex items-center bg-primary/10 text-primary rounded-full px-3 py-1.5">
                {activeFilters.priority === 'high' ? 'High' :
                 activeFilters.priority === 'medium' ? 'Medium' :
                 activeFilters.priority === 'low' ? 'Low' : 'All'} Priority
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-1 h-4 w-4 p-0 rounded-full"
                  onClick={() => removeFilter('priority')}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            </motion.div>
          )}

          {activeFilters.status && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
            >
              <Badge variant="secondary" className="flex items-center bg-primary/10 text-primary rounded-full px-3 py-1.5">
                {activeFilters.status === 'completed' ? 'Completed' :
                 activeFilters.status === 'pending' ? 'Pending' : 'All'} Status
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-1 h-4 w-4 p-0 rounded-full"
                  onClick={() => removeFilter('status')}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            </motion.div>
          )}

          {activeFilters.dueDate && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
            >
              <Badge variant="secondary" className="flex items-center bg-primary/10 text-primary rounded-full px-3 py-1.5">
                {activeFilters.dueDate === 'overdue' ? 'Overdue' :
                 activeFilters.dueDate === 'today' ? 'Today' :
                 activeFilters.dueDate === 'week' ? 'This Week' :
                 activeFilters.dueDate === 'month' ? 'This Month' : 'All'} Due
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-1 h-4 w-4 p-0 rounded-full"
                  onClick={() => removeFilter('dueDate')}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Button
              variant="outline"
              size="sm"
              onClick={clearAllFilters}
              className="rounded-full h-8 px-3"
            >
              Clear All
            </Button>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export { FilterBar };
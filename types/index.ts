// Authentication types
export interface User {
  id: string;
  email: string;
  username?: string;
  full_name?: string;
  created_at?: Date;
  is_active?: boolean;
}

export interface Session {
  user: User;
  access_token: string;
  expires_at: Date;
  refresh_token?: string;
}

// Task types
export interface Task {
  id: string;
  title: string;
  description?: string;
  is_completed: boolean;
  user_id: string;
  priority?: 'low' | 'medium' | 'high';
  due_date?: Date;
  created_at: Date;
  updated_at: Date;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  is_completed?: boolean;
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  is_completed?: boolean;
}

export interface UpdateTaskCompletionRequest {
  is_completed: boolean;
}

// API Response types
export interface ApiResponse<T> {
  data?: T;
  message?: string;
  error?: ApiError;
}

export interface ApiError {
  type: string;
  message: string;
  code?: string;
}

// UI State types
export interface LoadingStates {
  isLoading: boolean;
  isSubmitting: boolean;
  isValidating: boolean;
}

export interface ErrorStates {
  formErrors: Record<string, string[]>;
  globalError: string | null;
  apiError: string | null;
}

export interface FeedbackStates {
  successMessage: string | null;
  toastMessages: ToastMessage[];
  modalVisibility: Record<string, boolean>;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

// Component prop types
export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
}

export interface InputProps {
  label?: string;
  id: string;
  type: 'text' | 'email' | 'password' | 'textarea';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
}

export interface TaskCardProps {
  task: Task;
  onToggleComplete?: (id: string, completed: boolean) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

// Navigation types
export interface NavItem {
  title: string;
  href: string;
  icon?: React.ComponentType;
  badge?: number;
}

// Dashboard statistics types
export interface StatCardData {
  title: string;
  value: string;
  change?: string;
  icon?: React.ComponentType;
  trend?: 'up' | 'down';
}
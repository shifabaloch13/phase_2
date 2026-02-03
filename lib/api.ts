import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import AuthService from '../src/services/auth-service';

// Base API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
  // Remove withCredentials since we're using Bearer tokens
});

// Request interceptor - Add Bearer token to requests
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
    // Get token from localStorage
    let token = null;
    if (typeof window !== 'undefined') {
      token = localStorage.getItem('access_token');
    }

    // Add Authorization header if token exists
    if (token) {
      if (config.headers) {
        (config.headers as any)['Authorization'] = `Bearer ${token}`;
      } else {
        config.headers = { Authorization: `Bearer ${token}` } as any;
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    // Handle specific error cases
    if (error.response?.status === 401) {
      // Token might be expired, redirect to login
      console.error('Unauthorized access - redirecting to login');
      // In a real app, you might want to redirect to login page
      // window.location.href = '/auth/login';
    } else if (error.response?.status === 403) {
      console.error('Forbidden access');
    } else if (error.code === 'ECONNABORTED' || error.code === 'ENOTFOUND') {
      console.error('Network error or server not found');
    }

    return Promise.reject(error);
  }
);

// Export the API client
export default apiClient;

// Export specific API functions for tasks
export const taskApi = {
  // Get all tasks for a user
  getTasks: async (userId: string, params?: { completed?: boolean; limit?: number; offset?: number }) => {
    const response = await apiClient.get(`/api/v1/${userId}/tasks`, { params });
    return response.data;
  },

  // Create a new task
  createTask: async (userId: string, taskData: { title: string; description?: string; is_completed?: boolean }) => {
    const response = await apiClient.post(`/api/v1/${userId}/tasks`, taskData);
    return response.data;
  },

  // Get a specific task
  getTask: async (userId: string, taskId: number | string) => {
    const response = await apiClient.get(`/api/v1/${userId}/tasks/${taskId}`);
    return response.data;
  },

  // Update a task
  updateTask: async (userId: string, taskId: number | string, taskData: Partial<{ title: string; description?: string; is_completed?: boolean }>) => {
    const response = await apiClient.put(`/api/v1/${userId}/tasks/${taskId}`, taskData);
    return response.data;
  },

  // Delete a task
  deleteTask: async (userId: string, taskId: number | string) => {
    const response = await apiClient.delete(`/api/v1/${userId}/tasks/${taskId}`);
    return response.data;
  },

  // Update task completion status
  updateTaskCompletion: async (userId: string, taskId: number | string, isCompleted: boolean) => {
    const response = await apiClient.patch(`/api/v1/${userId}/tasks/${taskId}/complete`, { is_completed: isCompleted });
    return response.data;
  },
};

// Export specific API functions for auth if needed
export const authApi = {
  // Example auth functions (these would be implemented based on your auth provider)
  login: async (email: string, password: string) => {
    const response = await apiClient.post('/api/v1/auth/login', { email, password });
    return response.data;
  },

  register: async (email: string, password: string, name?: string) => {
    const response = await apiClient.post('/api/v1/auth/register', { email, password, name });
    return response.data;
  },

  logout: async () => {
    const response = await apiClient.post('/api/v1/auth/logout');
    return response.data;
  },
};
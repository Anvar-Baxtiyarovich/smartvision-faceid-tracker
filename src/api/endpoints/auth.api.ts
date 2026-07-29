import { apiClient } from '../client';
import type { User, LoginCredentials } from '../../types';

export const authApi = {
  login: (credentials: LoginCredentials) => apiClient.post<{ token: string; user: User }>('/auth/login', credentials),
  logout: () => apiClient.post('/auth/logout'),
  refreshToken: () => apiClient.post<{ token: string }>('/auth/refresh'),
  getCurrentUser: () => apiClient.get<User>('/auth/me'),
};

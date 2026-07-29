import { env } from '../config/env';

export class ApiError extends Error {
  constructor(public status: number, message: string, public data?: any) {
    super(message);
    this.name = 'ApiError';
  }
}

function getAuthToken(): string | null {
  return localStorage.getItem('smartvision_auth_token');
}

function clearAuthToken() {
  localStorage.removeItem('smartvision_auth_token');
}

async function fetchWrapper<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${env.API_BASE_URL}${endpoint}`;
  
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  
  const token = getAuthToken();
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(url, { ...options, headers });

  if (response.status === 401) {
    clearAuthToken();
    window.location.href = '/login';
    throw new ApiError(401, 'Unauthorized');
  }

  if (!response.ok) {
    let data;
    try {
      data = await response.json();
    } catch {
      data = null;
    }
    throw new ApiError(response.status, data?.message || response.statusText, data);
  }

  const text = await response.text();
  if (!text) {
    return {} as T;
  }
  return JSON.parse(text) as T;
}

export const apiClient = {
  get: <T>(endpoint: string) => fetchWrapper<T>(endpoint, { method: 'GET' }),
  post: <T>(endpoint: string, body?: any) => fetchWrapper<T>(endpoint, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  put: <T>(endpoint: string, body?: any) => fetchWrapper<T>(endpoint, { method: 'PUT', body: body ? JSON.stringify(body) : undefined }),
  delete: <T>(endpoint: string) => fetchWrapper<T>(endpoint, { method: 'DELETE' }),
};

export async function syncEmployeeWithBackend(employeeData: any) {
  return apiClient.post('/employees/sync', employeeData);
}

export async function triggerTelegramAlert(alertData: any) {
  return apiClient.post('/alerts/telegram', alertData);
}

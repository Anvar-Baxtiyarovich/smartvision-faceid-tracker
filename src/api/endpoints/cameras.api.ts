import { apiClient } from '../client';
import type { Camera } from '../../types';

export const camerasApi = {
  fetchCameras: () => apiClient.get<Camera[]>('/cameras'),
  createCamera: (camera: Partial<Camera>) => apiClient.post<Camera>('/cameras', camera),
  deleteCamera: (id: string) => apiClient.delete(`/cameras/${id}`),
  testConnection: (url: string) => apiClient.post<{ success: boolean; message: string }>('/cameras/test', { url }),
};

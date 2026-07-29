import { apiClient } from '../client';

export const detectionApi = {
  triggerTelegramAlert: (alertData: any) => apiClient.post('/alerts/telegram', alertData),
  vectorSearch: (embedding: number[]) => apiClient.post('/detection/search', { embedding }),
};

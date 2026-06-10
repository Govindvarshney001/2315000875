import axios from 'axios';
import type { ApiResponse, NotificationType } from '@/types/notification';

const api = axios.create({
  baseURL: 'http://4.224.186.213/evaluation-service',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface FetchNotificationsParams {
  limit?: number;
  page?: number;
  notification_type?: NotificationType;
}

export const notificationApi = {
  async getNotifications(params: FetchNotificationsParams = {}): Promise<ApiResponse> {
    const queryParams = new URLSearchParams();

    if (params.limit) queryParams.append('limit', params.limit.toString());
    if (params.page) queryParams.append('page', params.page.toString());
    if (params.notification_type) queryParams.append('notification_type', params.notification_type);

    const response = await api.get(`/notifications?${queryParams.toString()}`);
    return response.data;
  },
};

export default api;

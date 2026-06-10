import { notificationApi, type FetchNotificationsParams } from './api';
import type { Notification } from '@/types/notification';

const VIEWED_KEY = 'campus_notifications_viewed';

export const notificationService = {
  async getNotifications(params: FetchNotificationsParams = {}) {
    return notificationApi.getNotifications(params);
  },

  getViewedIds(): Set<string> {
    try {
      const stored = localStorage.getItem(VIEWED_KEY);
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  },

  markAsViewed(id: string): void {
    const viewed = this.getViewedIds();
    viewed.add(id);
    localStorage.setItem(VIEWED_KEY, JSON.stringify([...viewed]));
  },

  markAllAsViewed(notifications: Notification[]): void {
    const viewed = this.getViewedIds();
    notifications.forEach((n) => viewed.add(n.id));
    localStorage.setItem(VIEWED_KEY, JSON.stringify([...viewed]));
  },

  isViewed(id: string): boolean {
    return this.getViewedIds().has(id);
  },

  clearViewed(): void {
    localStorage.removeItem(VIEWED_KEY);
  },
};

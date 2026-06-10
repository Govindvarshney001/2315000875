import { useState, useEffect, useCallback } from 'react';
import { notificationService } from '@/services/notificationService';
import { rankNotifications, getTopPriorityNotifications, getNotificationStats } from '@/utils/priority';
import type { Notification, FilterOptions, SortOptions, NotificationStats, NotificationType } from '@/types/notification';

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchNotifications = useCallback(async () => {
    try {
      const data = await notificationService.getNotifications();
      const notificationsWithViewed = data.notifications.map((n: Notification) => ({
        ...n,
        read: notificationService.isViewed(n.id),
      }));
      const ranked = rankNotifications(notificationsWithViewed);
      setNotifications(ranked);
      setError(null);
    } catch (err) {
      setError('Failed to fetch notifications. Please check your connection and try again.');
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const refresh = useCallback(() => {
    setRefreshing(true);
    fetchNotifications();
  }, [fetchNotifications]);

  const markAsRead = useCallback((id: string) => {
    notificationService.markAsViewed(id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    notificationService.markAllAsViewed(notifications);
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, [notifications]);

  const filterByType = useCallback(async (type: NotificationType | 'all') => {
    setLoading(true);
    try {
      const data = await notificationService.getNotifications({
        notification_type: type !== 'all' ? type : undefined,
      });
      const notificationsWithViewed = data.notifications.map((n: Notification) => ({
        ...n,
        read: notificationService.isViewed(n.id),
      }));
      const ranked = rankNotifications(notificationsWithViewed);
      setNotifications(ranked);
      setError(null);
    } catch (err) {
      setError('Failed to filter notifications.');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    notifications,
    loading,
    error,
    refreshing,
    refresh,
    markAsRead,
    markAllAsRead,
    filterByType,
  };
}

export function useFilteredNotifications(
  notifications: Notification[],
  filters: FilterOptions,
  sort: SortOptions
) {
  const filtered = notifications.filter((n) => {
    if (filters.type !== 'all' && n.type !== filters.type) {
      return false;
    }

    if (filters.readStatus === 'read' && !n.read) {
      return false;
    }
    if (filters.readStatus === 'unread' && n.read) {
      return false;
    }

    if (filters.priority !== 'all' && n.priority !== filters.priority) {
      return false;
    }

    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      if (
        !n.title.toLowerCase().includes(searchLower) &&
        !n.message.toLowerCase().includes(searchLower)
      ) {
        return false;
      }
    }

    return true;
  });

  filtered.sort((a, b) => {
    let comparison = 0;

    switch (sort.field) {
      case 'timestamp':
        comparison = new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
        break;
      case 'priority':
        comparison = (b.score || 0) - (a.score || 0);
        break;
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
    }

    return sort.direction === 'desc' ? comparison : -comparison;
  });

  return filtered;
}

export function useTopPriorityNotifications(notifications: Notification[], limit = 10) {
  return getTopPriorityNotifications(notifications, limit);
}

export function useNotificationStats(notifications: Notification[]): NotificationStats {
  return getNotificationStats(notifications);
}

export type NotificationType = 'Event' | 'Result' | 'Placement';

export type NotificationPriority = 'high' | 'medium' | 'low';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read?: boolean;
  priority?: NotificationPriority;
  score?: number;
}

export interface NotificationStats {
  total: number;
  unread: number;
  highPriority: number;
  byType: Record<NotificationType, number>;
}

export interface FilterOptions {
  type: NotificationType | 'all';
  readStatus: 'all' | 'read' | 'unread';
  priority: NotificationPriority | 'all';
  searchTerm: string;
}

export interface SortOptions {
  field: 'timestamp' | 'priority' | 'title';
  direction: 'asc' | 'desc';
}

export interface PaginationOptions {
  page: number;
  limit: number;
}

export interface ApiResponse {
  notifications: Notification[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

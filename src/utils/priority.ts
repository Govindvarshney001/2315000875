import type { Notification, NotificationPriority, NotificationType } from '@/types/notification';

const typeWeights: Record<NotificationType, number> = {
  Placement: 10,
  Result: 8,
  Event: 5,
};

const keywordBoosts: Record<string, number> = {
  urgent: 5,
  important: 4,
  deadline: 4,
  due: 3,
  exam: 4,
  result: 4,
  placement: 5,
  interview: 4,
  mandatory: 4,
  required: 3,
  cancel: 3,
  change: 2,
  update: 2,
  offer: 5,
  selected: 4,
  shortlist: 3,
};

export function calculatePriority(notification: Notification): number {
  let score = 0;

  // Base score from notification type
  score += typeWeights[notification.type] || 5;

  // Boost for title keywords
  const titleLower = notification.title.toLowerCase();
  for (const [keyword, boost] of Object.entries(keywordBoosts)) {
    if (titleLower.includes(keyword)) {
      score += boost;
    }
  }

  // Boost for message keywords
  const messageLower = notification.message.toLowerCase();
  for (const [keyword, boost] of Object.entries(keywordBoosts)) {
    if (messageLower.includes(keyword)) {
      score += boost * 0.5;
    }
  }

  // Recency factor
  const notificationTime = new Date(notification.timestamp).getTime();
  const now = Date.now();
  const hoursSinceNotification = (now - notificationTime) / (1000 * 60 * 60);

  if (hoursSinceNotification < 1) {
    score += 3;
  } else if (hoursSinceNotification < 6) {
    score += 2;
  } else if (hoursSinceNotification < 24) {
    score += 1;
  }

  // Unread boost
  if (!notification.read) {
    score += 2;
  }

  return Math.round(score * 10) / 10;
}

export function determinePriority(score: number): NotificationPriority {
  if (score >= 15) return 'high';
  if (score >= 8) return 'medium';
  return 'low';
}

export function rankNotifications(notifications: Notification[]): Notification[] {
  return notifications
    .map((n) => ({
      ...n,
      score: calculatePriority(n),
      priority: determinePriority(calculatePriority(n)),
    }))
    .sort((a, b) => (b.score || 0) - (a.score || 0));
}

export function getTopPriorityNotifications(notifications: Notification[], limit = 10): Notification[] {
  return rankNotifications(notifications).slice(0, limit);
}

export function getNotificationStats(notifications: Notification[]): {
  total: number;
  unread: number;
  highPriority: number;
  byType: Record<NotificationType, number>;
} {
  const ranked = rankNotifications(notifications);

  return {
    total: notifications.length,
    unread: notifications.filter((n) => !n.read).length,
    highPriority: ranked.filter((n) => n.priority === 'high').length,
    byType: {
      Event: notifications.filter((n) => n.type === 'Event').length,
      Result: notifications.filter((n) => n.type === 'Result').length,
      Placement: notifications.filter((n) => n.type === 'Placement').length,
    },
  };
}

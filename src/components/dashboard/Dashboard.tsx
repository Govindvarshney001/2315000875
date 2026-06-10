import { Box } from '@mui/material';
import {
  Notifications as NotificationsIcon,
  NotificationsActive as NotificationsActiveIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';
import { StatsCard } from './StatsCard';
import type { NotificationStats } from '@/types/notification';

interface DashboardStatsProps {
  stats: NotificationStats;
  isDarkMode: boolean;
}

export function DashboardStats({ stats, isDarkMode }: DashboardStatsProps) {
  return (
    <Box
      sx={{
        mb: 4,
        display: 'grid',
        gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
        gap: 2,
      }}
    >
      <StatsCard
        title="Total Notifications"
        value={stats.total}
        icon={NotificationsIcon}
        bgColor={isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(37, 99, 235, 0.1)'}
        iconColor="#3b82f6"
        isDarkMode={isDarkMode}
      />
      <StatsCard
        title="Unread"
        value={stats.unread}
        icon={NotificationsActiveIcon}
        bgColor={isDarkMode ? 'rgba(249, 115, 22, 0.2)' : 'rgba(249, 115, 22, 0.1)'}
        iconColor="#f97316"
        isDarkMode={isDarkMode}
      />
      <StatsCard
        title="High Priority"
        value={stats.highPriority}
        icon={WarningIcon}
        bgColor={isDarkMode ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)'}
        iconColor="#ef4444"
        isDarkMode={isDarkMode}
      />
      <StatsCard
        title="Read"
        value={stats.total - stats.unread}
        icon={CheckCircleIcon}
        bgColor={isDarkMode ? 'rgba(34, 197, 94, 0.2)' : 'rgba(34, 197, 94, 0.1)'}
        iconColor="#22c55e"
        isDarkMode={isDarkMode}
      />
    </Box>
  );
}

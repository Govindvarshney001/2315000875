import { useState } from 'react';
import {
  Box,
  Typography,
  useMediaQuery,
  useTheme,
  Slider,
  Chip,
} from '@mui/material';
import { Toaster, toast } from 'sonner';
import { EmojiEvents as EmojiEventsIcon } from '@mui/icons-material';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { DashboardStats } from '@/components/dashboard/Dashboard';
import { NotificationCard } from '@/components/notifications/NotificationCard';
import { NotificationListSkeleton } from '@/components/common/Skeleton';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { FilterBar } from '@/components/notifications/NotificationFilters';
import {
  useNotifications,
  useFilteredNotifications,
  useTopPriorityNotifications,
  useNotificationStats,
} from '@/hooks/useNotifications';
import type { FilterOptions, SortOptions, NotificationType } from '@/types/notification';

const defaultFilters: FilterOptions = {
  type: 'all',
  readStatus: 'all',
  priority: 'all',
  searchTerm: '',
};

const defaultSort: SortOptions = {
  field: 'priority',
  direction: 'desc',
};

interface NotificationInboxProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export function NotificationInbox({ isDarkMode, onToggleDarkMode }: NotificationInboxProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>(defaultFilters);
  const [sort, setSort] = useState<SortOptions>(defaultSort);
  const [activeView, setActiveView] = useState<'priority' | 'all'>('priority');
  const [topN, setTopN] = useState(10);

  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));

  const {
    notifications,
    loading,
    error,
    refreshing,
    refresh,
    markAsRead,
    markAllAsRead,
    filterByType,
  } = useNotifications();

  const filteredNotifications = useFilteredNotifications(notifications, filters, sort);
  const topPriorityNotifications = useTopPriorityNotifications(notifications, topN);
  const stats = useNotificationStats(notifications);

  const handleTypeFilterChange = (type: NotificationType | 'all') => {
    setFilters((prev) => ({ ...prev, type }));
    filterByType(type);
  };

  const counts = {
    Event: notifications.filter((n) => n.type === 'Event').length,
    Result: notifications.filter((n) => n.type === 'Result').length,
    Placement: notifications.filter((n) => n.type === 'Placement').length,
  };

  const displayedNotifications = activeView === 'priority'
    ? topPriorityNotifications
    : filteredNotifications;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: isDarkMode ? '#0f172a' : '#f8fafc' }}>
      <Header
        unreadCount={stats.unread}
        onRefresh={refresh}
        isRefreshing={refreshing}
        isDarkMode={isDarkMode}
        onToggleDarkMode={onToggleDarkMode}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      <Box sx={{ display: 'flex', flex: 1 }}>
        {isMobile ? (
          <Sidebar
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            activeFilter={filters.type}
            onFilterChange={handleTypeFilterChange}
            counts={counts}
            isDarkMode={isDarkMode}
          />
        ) : (
          <Sidebar
            open={false}
            onClose={() => {}}
            activeFilter={filters.type}
            onFilterChange={handleTypeFilterChange}
            counts={counts}
            isDarkMode={isDarkMode}
          />
        )}

        <Box component="main" sx={{ flex: 1, p: { xs: 2, sm: 3, md: 4 }, maxWidth: '100%', overflowX: 'hidden' }}>
          <DashboardStats stats={stats} isDarkMode={isDarkMode} />

          {activeView === 'priority' && (
            <Box sx={{ mb: 3, p: 2, borderRadius: 2, backgroundColor: isDarkMode ? '#1e293b' : '#ffffff', border: 1, borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Box sx={{ p: 1, borderRadius: 1.5, backgroundColor: isDarkMode ? 'rgba(251, 191, 36, 0.2)' : 'rgba(251, 191, 36, 0.1)' }}>
                  <EmojiEventsIcon sx={{ color: '#fbbf24' }} />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ fontWeight: 600, fontSize: '1rem', color: isDarkMode ? '#f1f5f9' : '#1e293b' }}>
                    Priority Inbox
                  </Typography>
                  <Typography sx={{ fontSize: '0.75rem', color: isDarkMode ? '#94a3b8' : '#64748b' }}>
                    Showing top {topN} notifications ranked by priority score
                  </Typography>
                </Box>
                <Chip
                  label={`${topN} items`}
                  size="small"
                  color="primary"
                  sx={{ fontWeight: 600 }}
                />
              </Box>
              <Box sx={{ px: 1 }}>
                <Typography sx={{ fontSize: '0.75rem', color: isDarkMode ? '#94a3b8' : '#64748b', mb: 1, display: 'block' }}>
                  Adjust number of notifications: {topN}
                </Typography>
                <Slider
                  value={topN}
                  onChange={(_, value) => setTopN(value as number)}
                  min={5}
                  max={Math.min(50, notifications.length || 10)}
                  step={5}
                  marks={[
                    { value: 5, label: '5' },
                    { value: 10, label: '10' },
                    { value: 20, label: '20' },
                    { value: Math.min(50, notifications.length || 10), label: `${Math.min(50, notifications.length || 10)}` },
                  ]}
                  valueLabelDisplay="auto"
                  sx={{
                    width: '100%',
                    '& .MuiSlider-rail': {
                      backgroundColor: isDarkMode ? '#334155' : '#e2e8f0',
                    },
                  }}
                />
              </Box>
            </Box>
          )}

          {activeView === 'all' && (
            <FilterBar
              filters={filters}
              sort={sort}
              onFilterChange={setFilters}
              onSortChange={setSort}
              unreadCount={stats.unread}
              onMarkAllRead={() => {
                markAllAsRead();
                toast.success('All notifications marked as read');
              }}
              isDarkMode={isDarkMode}
            />
          )}

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {loading ? (
              <NotificationListSkeleton isDarkMode={isDarkMode} />
            ) : error ? (
              <ErrorState message={error} onRetry={refresh} isDarkMode={isDarkMode} />
            ) : displayedNotifications.length === 0 ? (
              <EmptyState
                title={activeView === 'priority' ? 'No priority notifications' : 'No notifications'}
                message={
                  activeView === 'priority'
                    ? 'There are no high-priority notifications at the moment.'
                    : 'There are no notifications matching your current filters.'
                }
                isDarkMode={isDarkMode}
              />
            ) : (
              displayedNotifications.map((notification) => (
                <NotificationCard
                  key={notification.id}
                  notification={notification}
                  onMarkAsRead={(id) => {
                    markAsRead(id);
                    toast.success('Notification marked as read');
                  }}
                  isDarkMode={isDarkMode}
                />
              ))
            )}
          </Box>

          {activeView === 'all' && filteredNotifications.length > 0 && !loading && (
            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Typography sx={{ fontSize: '0.75rem', color: isDarkMode ? '#64748b' : '#94a3b8' }}>
                Showing {filteredNotifications.length} of {notifications.length} notifications
              </Typography>
            </Box>
          )}
        </Box>
      </Box>

      <Toaster position="top-right" richColors closeButton toastOptions={{ duration: 3000 }} />
    </Box>
  );
}

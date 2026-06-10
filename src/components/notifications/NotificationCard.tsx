import {
  Card,
  CardContent,
  Box,
  Typography,
  Chip,
  IconButton,
  Tooltip,
} from '@mui/material';
import type { SvgIconComponent } from '@mui/icons-material';
import {
  Event as EventIcon,
  Assessment as AssessmentIcon,
  Work as WorkIcon,
  Check as CheckIcon,
  Done as DoneIcon,
  ArrowUpward as ArrowUpIcon,
  ArrowDownward as ArrowDownIcon,
  Remove as RemoveIcon,
} from '@mui/icons-material';
import type { Notification, NotificationType, NotificationPriority } from '@/types/notification';

const typeIcons: Record<NotificationType, SvgIconComponent> = {
  Event: EventIcon,
  Result: AssessmentIcon,
  Placement: WorkIcon,
};

const typeColors: Record<NotificationType, { bg: string; color: string }> = {
  Event: { bg: 'rgba(34, 197, 94, 0.15)', color: '#22c55e' },
  Result: { bg: 'rgba(168, 85, 247, 0.15)', color: '#a855f7' },
  Placement: { bg: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6' },
};

const priorityIcons: Record<NotificationPriority, SvgIconComponent> = {
  high: ArrowUpIcon,
  medium: RemoveIcon,
  low: ArrowDownIcon,
};

const priorityColors: Record<NotificationPriority, { bg: string; color: string }> = {
  high: { bg: 'rgba(239, 68, 68, 0.15)', color: '#ef4444' },
  medium: { bg: 'rgba(234, 179, 8, 0.15)', color: '#eab308' },
  low: { bg: 'rgba(34, 197, 94, 0.15)', color: '#22c55e' },
};

function formatTime(timestamp: string): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

interface NotificationCardProps {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
  isDarkMode: boolean;
}

export function NotificationCard({ notification, onMarkAsRead, isDarkMode }: NotificationCardProps) {
  const Icon = typeIcons[notification.type];
  const PriorityIcon = priorityIcons[notification.priority || 'medium'];
  const typeStyle = typeColors[notification.type];
  const priorityStyle = priorityColors[notification.priority || 'medium'];
  const isUnread = !notification.read;

  return (
    <Card
      sx={{
        borderRadius: 2,
        backgroundColor: isUnread
          ? isDarkMode
            ? 'rgba(59, 130, 246, 0.08)'
            : 'rgba(37, 99, 235, 0.04)'
          : isDarkMode
          ? '#1e293b'
          : '#ffffff',
        border: 1,
        borderColor: isUnread
          ? isDarkMode
            ? 'rgba(59, 130, 246, 0.3)'
            : 'rgba(37, 99, 235, 0.2)'
          : isDarkMode
          ? 'rgba(255,255,255,0.1)'
          : 'rgba(0,0,0,0.08)',
        cursor: isUnread ? 'pointer' : 'default',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        },
      }}
      onClick={() => isUnread && onMarkAsRead(notification.id)}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Box
            sx={{
              p: 1.25,
              borderRadius: 2,
              backgroundColor: typeStyle.bg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Icon sx={{ fontSize: 20, color: typeStyle.color }} />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1 }}>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: isUnread ? 600 : 500,
                  color: isUnread
                    ? isDarkMode
                      ? '#f1f5f9'
                      : '#1e293b'
                    : isDarkMode
                    ? '#94a3b8'
                    : '#64748b',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {notification.title}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>
                {notification.score && (
                  <Chip
                    size="small"
                    icon={<PriorityIcon sx={{ fontSize: 14 }} />}
                    label={notification.score}
                    sx={{
                      height: 24,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      backgroundColor: priorityStyle.bg,
                      color: priorityStyle.color,
                      '& .MuiChip-icon': {
                        color: priorityStyle.color,
                      },
                    }}
                  />
                )}

                {isUnread ? (
                  <Tooltip title="Mark as read">
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        onMarkAsRead(notification.id);
                      }}
                      sx={{
                        backgroundColor: isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(37, 99, 235, 0.1)',
                        '&:hover': {
                          backgroundColor: isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(37, 99, 235, 0.2)',
                        },
                      }}
                    >
                      <CheckIcon sx={{ fontSize: 16, color: '#3b82f6' }} />
                    </IconButton>
                  </Tooltip>
                ) : (
                  <DoneIcon sx={{ fontSize: 18, color: isDarkMode ? '#64748b' : '#94a3b8' }} />
                )}
              </Box>
            </Box>

            <Typography
              variant="body2"
              sx={{
                mt: 0.5,
                color: isDarkMode ? '#94a3b8' : '#64748b',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                lineHeight: 1.5,
              }}
            >
              {notification.message}
            </Typography>

            <Box sx={{ mt: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
              <Chip
                size="small"
                label={notification.type}
                sx={{
                  height: 22,
                  fontSize: '0.7rem',
                  fontWeight: 500,
                  backgroundColor: isDarkMode ? '#334155' : '#f1f5f9',
                  color: isDarkMode ? '#94a3b8' : '#64748b',
                  textTransform: 'capitalize',
                }}
              />
              <Typography
                variant="caption"
                sx={{ color: isDarkMode ? '#64748b' : '#94a3b8' }}
              >
                {formatTime(notification.timestamp)}
              </Typography>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

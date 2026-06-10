import { Box, Typography, SvgIcon } from '@mui/material';
import { NotificationsOff as NotificationsOffIcon } from '@mui/icons-material';

interface EmptyStateProps {
  title?: string;
  message?: string;
  isDarkMode: boolean;
}

export function EmptyState({
  title = 'No notifications',
  message = 'There are no notifications matching your current filters.',
  isDarkMode,
}: EmptyStateProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 8,
        px: 2,
        textAlign: 'center',
      }}
    >
      <Box
        sx={{
          p: 3,
          borderRadius: 3,
          backgroundColor: isDarkMode ? '#334155' : '#f1f5f9',
          mb: 3,
        }}
      >
        <SvgIcon
          component={NotificationsOffIcon}
          sx={{ fontSize: 40, color: isDarkMode ? '#64748b' : '#94a3b8' }}
        />
      </Box>
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          color: isDarkMode ? '#f1f5f9' : '#1e293b',
          mb: 0.5,
        }}
      >
        {title}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: isDarkMode ? '#94a3b8' : '#64748b',
          maxWidth: 300,
        }}
      >
        {message}
      </Typography>
    </Box>
  );
}

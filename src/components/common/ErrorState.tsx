import { Box, Typography, Button, SvgIcon } from '@mui/material';
import { Error as ErrorIcon, Refresh as RefreshIcon } from '@mui/icons-material';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
  isDarkMode: boolean;
}

export function ErrorState({ message, onRetry, isDarkMode }: ErrorStateProps) {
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
          backgroundColor: isDarkMode ? 'rgba(239, 68, 68, 0.15)' : 'rgba(239, 68, 68, 0.1)',
          mb: 3,
        }}
      >
        <SvgIcon
          component={ErrorIcon}
          sx={{ fontSize: 40, color: '#ef4444' }}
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
        Something went wrong
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: isDarkMode ? '#94a3b8' : '#64748b',
          maxWidth: 300,
          mb: 3,
        }}
      >
        {message}
      </Typography>
      {onRetry && (
        <Button
          variant="contained"
          startIcon={<RefreshIcon />}
          onClick={onRetry}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
          }}
        >
          Try again
        </Button>
      )}
    </Box>
  );
}

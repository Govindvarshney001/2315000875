import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Box,
  Tooltip,
  useTheme,
  Drawer,
  useMediaQuery,
  Button,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Refresh as RefreshIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
  Menu as MenuIcon,
  EmojiEvents as EmojiEventsIcon,
  List as ListIcon,
} from '@mui/icons-material';

interface HeaderProps {
  unreadCount: number;
  onRefresh: () => void;
  isRefreshing: boolean;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  activeView: 'priority' | 'all';
  onViewChange: (view: 'priority' | 'all') => void;
}

export function Header({
  unreadCount,
  onRefresh,
  isRefreshing,
  isDarkMode,
  onToggleDarkMode,
  activeView,
  onViewChange,
}: HeaderProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(8px)',
        borderBottom: 1,
        borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
      }}
    >
      <Toolbar sx={{ gap: 2 }}>
        {isMobile && (
          <IconButton
            edge="start"
            onClick={() => setMobileMenuOpen(true)}
            sx={{ color: isDarkMode ? '#f1f5f9' : '#1e293b' }}
          >
            <MenuIcon />
          </IconButton>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 40,
              height: 40,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)',
            }}
          >
            <NotificationsIcon sx={{ color: 'white', fontSize: 22 }} />
          </Box>
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: isDarkMode ? '#f1f5f9' : '#1e293b',
                lineHeight: 1.2,
              }}
            >
              Campus Inbox
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: isDarkMode ? '#94a3b8' : '#64748b' }}
            >
              Priority Notifications
            </Typography>
          </Box>
        </Box>

        {!isMobile && (
          <Box sx={{ ml: 4, display: 'flex', gap: 1 }}>
            <Button
              startIcon={<EmojiEventsIcon />}
              onClick={() => onViewChange('priority')}
              variant={activeView === 'priority' ? 'contained' : 'outlined'}
              size="small"
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              Priority Inbox
            </Button>
            <Button
              startIcon={<ListIcon />}
              onClick={() => onViewChange('all')}
              variant={activeView === 'all' ? 'contained' : 'outlined'}
              size="small"
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              All Notifications
            </Button>
          </Box>
        )}

        <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tooltip title="Refresh">
            <IconButton
              onClick={onRefresh}
              disabled={isRefreshing}
              sx={{
                color: isDarkMode ? '#94a3b8' : '#64748b',
              }}
            >
              <RefreshIcon sx={{ animation: isRefreshing ? 'spin 1s linear infinite' : 'none' }} />
            </IconButton>
          </Tooltip>

          <Tooltip title="Toggle theme">
            <IconButton
              onClick={onToggleDarkMode}
              sx={{ color: isDarkMode ? '#94a3b8' : '#64748b' }}
            >
              {isDarkMode ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Tooltip>

          <Tooltip title="Notifications">
            <IconButton sx={{ color: isDarkMode ? '#94a3b8' : '#64748b' }}>
              <Badge
                badgeContent={unreadCount > 9 ? '9+' : unreadCount}
                color="error"
                max={99}
              >
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>

      <Drawer
        anchor="left"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
            },
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography sx={{ fontWeight: 600, fontSize: '0.875rem', mb: 2, color: isDarkMode ? '#94a3b8' : '#64748b' }}>
            Navigation
          </Typography>
          <Button
            fullWidth
            startIcon={<EmojiEventsIcon />}
            onClick={() => {
              onViewChange('priority');
              setMobileMenuOpen(false);
            }}
            variant={activeView === 'priority' ? 'contained' : 'outlined'}
            sx={{ mb: 1, justifyContent: 'flex-start', borderRadius: 2 }}
          >
            Priority Inbox
          </Button>
          <Button
            fullWidth
            startIcon={<ListIcon />}
            onClick={() => {
              onViewChange('all');
              setMobileMenuOpen(false);
            }}
            variant={activeView === 'all' ? 'contained' : 'outlined'}
            sx={{ justifyContent: 'flex-start', borderRadius: 2 }}
          >
            All Notifications
          </Button>
        </Box>
      </Drawer>

      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </AppBar>
  );
}

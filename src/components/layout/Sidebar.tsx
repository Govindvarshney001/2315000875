import {
  Drawer,
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Badge,
  useTheme,
  useMediaQuery,
  Divider,
  IconButton,
} from '@mui/material';
import type { SvgIconComponent } from '@mui/icons-material';
import {
  Event as EventIcon,
  Assessment as AssessmentIcon,
  Work as WorkIcon,
  Apps as AppsIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import type { NotificationType } from '@/types/notification';

const filterItems: { type: NotificationType | 'all'; label: string; icon: SvgIconComponent }[] = [
  { type: 'all', label: 'All Notifications', icon: AppsIcon },
  { type: 'Placement', label: 'Placement', icon: WorkIcon },
  { type: 'Result', label: 'Result', icon: AssessmentIcon },
  { type: 'Event', label: 'Event', icon: EventIcon },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  activeFilter: NotificationType | 'all';
  onFilterChange: (type: NotificationType | 'all') => void;
  counts: Record<NotificationType, number>;
  isDarkMode: boolean;
}

export function Sidebar({
  open,
  onClose,
  activeFilter,
  onFilterChange,
  counts,
  isDarkMode,
}: SidebarProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const drawerContent = (
    <Box
      sx={{
        width: 280,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
      }}
    >
      {isMobile && (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, color: isDarkMode ? '#f1f5f9' : '#1e293b' }}>
            Filters
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      )}

      {!isMobile && (
        <Box sx={{ p: 3 }}>
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2, fontWeight: 600 }}>
            NOTIFICATION TYPES
          </Typography>
        </Box>
      )}

      <Divider />

      <List sx={{ px: 1, py: 1 }}>
        {filterItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeFilter === item.type;
          const count = item.type === 'all'
            ? Object.values(counts).reduce((a, b) => a + b, 0)
            : counts[item.type];

          return (
            <ListItemButton
              key={item.type}
              selected={isActive}
              onClick={() => {
                onFilterChange(item.type);
                if (isMobile) onClose();
              }}
              sx={{
                borderRadius: 2,
                mx: 1,
                mb: 0.5,
                '&.Mui-selected': {
                  backgroundColor: isDarkMode
                    ? 'rgba(59, 130, 246, 0.15)'
                    : 'rgba(37, 99, 235, 0.08)',
                  '&:hover': {
                    backgroundColor: isDarkMode
                      ? 'rgba(59, 130, 246, 0.25)'
                      : 'rgba(37, 99, 235, 0.12)',
                  },
                },
                '&:hover': {
                  backgroundColor: isDarkMode
                    ? 'rgba(255, 255, 255, 0.05)'
                    : 'rgba(0, 0, 0, 0.04)',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: isActive
                    ? '#3b82f6'
                    : isDarkMode
                    ? '#94a3b8'
                    : '#64748b',
                }}
              >
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                sx={{
                  '& .MuiListItemText-primary': {
                    fontWeight: isActive ? 600 : 500,
                    fontSize: '0.875rem',
                    color: isActive
                      ? isDarkMode ? '#60a5fa' : '#2563eb'
                      : isDarkMode ? '#f1f5f9' : '#1e293b',
                  },
                }}
              />
              <Badge
                badgeContent={count}
                color="primary"
                sx={{
                  '& .MuiBadge-badge': {
                    backgroundColor: isActive
                      ? '#3b82f6'
                      : isDarkMode
                      ? '#334155'
                      : '#e2e8f0',
                    color: isActive
                      ? 'white'
                      : isDarkMode
                      ? '#94a3b8'
                      : '#64748b',
                    fontWeight: 600,
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );

  if (isMobile) {
    return (
      <Drawer
        anchor="left"
        open={open}
        onClose={onClose}
        slotProps={{
          paper: {
            sx: { width: 280, backgroundColor: isDarkMode ? '#1e293b' : '#ffffff' },
          },
        }}
      >
        {drawerContent}
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 280,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 280,
          boxSizing: 'border-box',
          borderRight: 1,
          borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
          backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
          position: 'relative',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
}

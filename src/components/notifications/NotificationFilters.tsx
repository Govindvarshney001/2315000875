import { useState } from 'react';
import {
  Box,
  TextField,
  IconButton,
  Button,
  Paper,
  Menu,
  MenuItem,
  ToggleButton,
  ToggleButtonGroup,
  useTheme,
  useMediaQuery,
  InputAdornment,
} from '@mui/material';
import {
  Search as SearchIcon,
  Clear as ClearIcon,
  FilterList as FilterIcon,
  Check as CheckIcon,
  Sort as SortIcon,
  ArrowUpward as ArrowUpIcon,
  ArrowDownward as ArrowDownIcon,
} from '@mui/icons-material';
import type { FilterOptions, SortOptions } from '@/types/notification';

interface FilterBarProps {
  filters: FilterOptions;
  sort: SortOptions;
  onFilterChange: (filters: FilterOptions) => void;
  onSortChange: (sort: SortOptions) => void;
  unreadCount: number;
  onMarkAllRead: () => void;
  isDarkMode: boolean;
}

export function FilterBar({
  filters,
  sort,
  onFilterChange,
  onSortChange,
  unreadCount,
  onMarkAllRead,
  isDarkMode,
}: FilterBarProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [sortAnchorEl, setSortAnchorEl] = useState<null | HTMLElement>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 2 }}>
        <TextField
          size="small"
          placeholder="Search notifications..."
          value={filters.searchTerm}
          onChange={(e) => onFilterChange({ ...filters, searchTerm: e.target.value })}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: isDarkMode ? '#64748b' : '#94a3b8', fontSize: 20 }} />
                </InputAdornment>
              ),
              endAdornment: filters.searchTerm ? (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => onFilterChange({ ...filters, searchTerm: '' })}>
                    <ClearIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ) : null,
            },
          }}
          sx={{
            flex: 1,
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
            },
            '& input': {
              color: isDarkMode ? '#f1f5f9' : '#1e293b',
            },
          }}
        />

        <Button
          variant={showFilters ? 'contained' : 'outlined'}
          startIcon={<FilterIcon />}
          onClick={() => setShowFilters(!showFilters)}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
            minWidth: 100,
          }}
        >
          Filters
        </Button>

        <Button
          variant="text"
          startIcon={<SortIcon />}
          onClick={(e) => setSortAnchorEl(e.currentTarget)}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
            minWidth: 100,
            color: isDarkMode ? '#94a3b8' : '#64748b',
          }}
        >
          Sort
        </Button>

        {unreadCount > 0 && (
          <Button
            variant="contained"
            color="primary"
            startIcon={<CheckIcon />}
            onClick={onMarkAllRead}
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 600,
              minWidth: 130,
            }}
          >
            Mark all read
          </Button>
        )}
      </Box>

      <Menu
        anchorEl={sortAnchorEl}
        open={Boolean(sortAnchorEl)}
        onClose={() => setSortAnchorEl(null)}
        slotProps={{
          paper: {
            sx: {
              borderRadius: 2,
              mt: 1,
              backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
            },
          },
        }}
      >
        {(['priority', 'timestamp', 'title'] as const).map((field) => (
          <MenuItem
            key={field}
            onClick={() => {
              onSortChange({
                ...sort,
                field,
                direction: sort.field === field && sort.direction === 'desc' ? 'asc' : 'desc',
              });
              setSortAnchorEl(null);
            }}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              minWidth: 160,
              color: isDarkMode ? '#f1f5f9' : '#1e293b',
              textTransform: 'capitalize',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {field}
              {sort.field === field && (
                <Box sx={{ ml: 1 }}>
                  {sort.direction === 'asc' ? (
                    <ArrowUpIcon sx={{ fontSize: 16 }} />
                  ) : (
                    <ArrowDownIcon sx={{ fontSize: 16 }} />
                  )}
                </Box>
              )}
            </Box>
          </MenuItem>
        ))}
      </Menu>

      {showFilters && (
        <Paper
          sx={{
            mt: 2,
            p: 2,
            borderRadius: 2,
            backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
            border: 1,
            borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 2, alignItems: isMobile ? 'flex-start' : 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              <Box sx={{ fontSize: '0.75rem', fontWeight: 600, px: 1, py: 0.5, borderRadius: 1, bgcolor: isDarkMode ? '#334155' : '#f1f5f9', color: isDarkMode ? '#94a3b8' : '#64748b' }}>
                Status
              </Box>
              <ToggleButtonGroup
                size="small"
                value={filters.readStatus}
                exclusive
                onChange={(_, value) => value && onFilterChange({ ...filters, readStatus: value })}
                sx={{
                  '& .MuiToggleButton-root': {
                    borderRadius: 1.5,
                    textTransform: 'none',
                    px: 1.5,
                    fontSize: '0.75rem',
                    color: isDarkMode ? '#94a3b8' : '#64748b',
                    borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                    '&.Mui-selected': {
                      backgroundColor: '#3b82f6',
                      color: 'white',
                      borderColor: '#3b82f6',
                      '&:hover': {
                        backgroundColor: '#2563eb',
                      },
                    },
                  },
                }}
              >
                <ToggleButton value="all">All</ToggleButton>
                <ToggleButton value="unread">Unread</ToggleButton>
                <ToggleButton value="read">Read</ToggleButton>
              </ToggleButtonGroup>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              <Box sx={{ fontSize: '0.75rem', fontWeight: 600, px: 1, py: 0.5, borderRadius: 1, bgcolor: isDarkMode ? '#334155' : '#f1f5f9', color: isDarkMode ? '#94a3b8' : '#64748b' }}>
                Priority
              </Box>
              <ToggleButtonGroup
                size="small"
                value={filters.priority}
                exclusive
                onChange={(_, value) => value && onFilterChange({ ...filters, priority: value })}
                sx={{
                  '& .MuiToggleButton-root': {
                    borderRadius: 1.5,
                    textTransform: 'none',
                    px: 1.5,
                    fontSize: '0.75rem',
                    color: isDarkMode ? '#94a3b8' : '#64748b',
                    borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                    '&.Mui-selected': {
                      backgroundColor: '#3b82f6',
                      color: 'white',
                      borderColor: '#3b82f6',
                      '&:hover': {
                        backgroundColor: '#2563eb',
                      },
                    },
                  },
                }}
              >
                <ToggleButton value="all">All</ToggleButton>
                <ToggleButton value="high">High</ToggleButton>
                <ToggleButton value="medium">Medium</ToggleButton>
                <ToggleButton value="low">Low</ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Box>
        </Paper>
      )}
    </Box>
  );
}

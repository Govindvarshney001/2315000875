import { Card, CardContent, Box, Typography } from '@mui/material';
import type { SvgIconComponent } from '@mui/icons-material';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: SvgIconComponent;
  bgColor: string;
  iconColor: string;
  isDarkMode: boolean;
}

export function StatsCard({ title, value, icon: Icon, bgColor, iconColor, isDarkMode }: StatsCardProps) {
  return (
    <Card
      sx={{
        borderRadius: 3,
        backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
        border: 1,
        borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              backgroundColor: bgColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon sx={{ fontSize: 28, color: iconColor }} />
          </Box>
          <Box>
            <Typography
              variant="body2"
              sx={{
                color: isDarkMode ? '#94a3b8' : '#64748b',
                fontWeight: 500,
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: isDarkMode ? '#f1f5f9' : '#1e293b',
                lineHeight: 1.2,
              }}
            >
              {value}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

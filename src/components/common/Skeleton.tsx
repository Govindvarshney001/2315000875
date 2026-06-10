import { Card, CardContent, Box, Skeleton as MuiSkeleton } from '@mui/material';

export function NotificationSkeleton({ isDarkMode }: { isDarkMode: boolean }) {
  return (
    <Card
      sx={{
        borderRadius: 2,
        backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
        border: 1,
        borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <MuiSkeleton variant="rounded" width={40} height={40} sx={{ flexShrink: 0 }} />
          <Box sx={{ flex: 1 }}>
            <MuiSkeleton variant="text" width="75%" height={20} />
            <MuiSkeleton variant="text" width="100%" height={16} />
            <MuiSkeleton variant="text" width="60%" height={16} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export function NotificationListSkeleton({ isDarkMode }: { isDarkMode: boolean }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <NotificationSkeleton key={i} isDarkMode={isDarkMode} />
      ))}
    </Box>
  );
}

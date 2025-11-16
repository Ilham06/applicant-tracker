// src/app/page.tsx
'use client';

import { Box, Grid, Paper, Typography, Stack } from '@mui/material';

const StatCard = ({ label, value }: { label: string; value: string | number }) => (
  <Paper sx={{ p: 2.5 }}>
    <Typography variant="subtitle2" color="text.secondary">
      {label}
    </Typography>
    <Typography variant="h5" mt={1}>
      {value}
    </Typography>
  </Paper>
);

export default function DashboardPage() {
  // Dummy stats, nanti ambil dari API
  const stats = {
    totalApplicants: 42,
    newThisWeek: 8,
    interviewsScheduled: 5,
    hired: 3,
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={2} mb={3}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard label="Total Applicants" value={stats.totalApplicants} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard label="New This Week" value={stats.newThisWeek} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard label="Interviews Scheduled" value={stats.interviewsScheduled} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard label="Hired" value={stats.hired} />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper sx={{ p: 2.5, height: 360 }}>
            <Typography variant="h6" gutterBottom>
              Applications by Status
            </Typography>
            <Box
              sx={{
                height: '100%',
                borderRadius: 2,
                border: '1px dashed rgba(145,158,171,0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'text.secondary',
              }}
            >
              Chart placeholder (nanti pakai Recharts / MUI X Charts)
            </Box>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 2.5, height: 360 }}>
            <Typography variant="h6" gutterBottom>
              Recent Applicants
            </Typography>
            <Stack spacing={1.5}>
              {['John Doe', 'Jane Smith', 'Alex Tan'].map((name) => (
                <Box
                  key={name}
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: 'background.default',
                  }}
                >
                  <Typography variant="subtitle2">{name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Frontend Developer · 2h ago
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

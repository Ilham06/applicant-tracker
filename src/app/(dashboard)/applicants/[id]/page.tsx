// src/app/applicants/[id]/page.tsx
'use client';

import { useParams } from 'next/navigation';
import {
  Box,
  Chip,
  Grid,
  Paper,
  Stack,
  Typography,
  Button,
  Divider,
} from '@mui/material';

const dummyApplicant = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+62 812 3456 7890',
  position: 'Frontend Developer',
  source: 'LinkedIn',
  status: 'INTERVIEW_1',
  resumeUrl: '#',
  notes: 'Strong React experience.',
  timeline: [
    { status: 'NEW', date: '2025-11-08', note: 'Imported from LinkedIn' },
    { status: 'SCREENING', date: '2025-11-09', note: 'CV reviewed' },
    { status: 'INTERVIEW_1', date: '2025-11-10', note: 'Scheduled with HR' },
  ],
};

export default function ApplicantDetailPage() {
  const params = useParams();
  const id = params?.id;

  // TODO: fetch data by id from API
  const applicant = dummyApplicant;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Applicant Detail
      </Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper sx={{ p: 2.5, mb: 2 }}>
            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography variant="h6">{applicant.name}</Typography>
              <Chip label={applicant.status} color="primary" variant="outlined" />
            </Box>
            <Typography variant="body2" color="text.secondary">
              {applicant.position} · {applicant.source}
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Stack spacing={1}>
              <Typography variant="body2">Email: {applicant.email}</Typography>
              <Typography variant="body2">Phone: {applicant.phone}</Typography>
              <Typography variant="body2">
                Resume:{' '}
                <a href={applicant.resumeUrl} target="_blank">
                  View CV
                </a>
              </Typography>
              <Typography variant="body2">Notes: {applicant.notes}</Typography>
            </Stack>
          </Paper>

          <Paper sx={{ p: 2.5 }}>
            <Box display="flex" justifyContent="space-between" mb={2}>
              <Typography variant="h6">Status Timeline</Typography>
              <Button variant="outlined" size="small">
                Update Status
              </Button>
            </Box>
            <Stack spacing={1.5}>
              {applicant.timeline.map((item) => (
                <Box
                  key={item.status + item.date}
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: 'background.default',
                  }}
                >
                  <Typography variant="subtitle2">{item.status}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {item.date} · {item.note}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 2.5, mb: 2 }}>
            <Typography variant="h6" gutterBottom>
              Interview & Tasks
            </Typography>
            <Typography variant="body2" color="text.secondary">
              (Nanti isi dari calendar / events)
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

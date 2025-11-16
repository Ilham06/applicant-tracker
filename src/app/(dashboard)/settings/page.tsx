// src/app/settings/page.tsx
'use client';

import { useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Grid,
  Paper,
  Typography,
  Stack,
} from '@mui/material';
import MailOutlineIcon from '@mui/icons-material/MailOutline';

export default function SettingsPage() {
  // sementara dummy state, nanti ganti dari API / useSWR
  const [connected, setConnected] = useState(false);

  const handleConnect = () => {
    // nanti di sini redirect ke route OAuth, misal:
    // window.location.href = '/api/auth/google';
    console.log('TODO: redirect to Google OAuth');
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 2.5 }}>
            <Stack direction="row" spacing={2} alignItems="center" mb={1}>
              <MailOutlineIcon color="primary" />
              <Box>
                <Typography variant="h6">Gmail Integration</Typography>
                <Typography variant="body2" color="text.secondary">
                  Automatically import job applications from your Gmail inbox.
                </Typography>
              </Box>
            </Stack>

            <Box mt={2} display="flex" alignItems="center" gap={2}>
              <Chip
                label={connected ? 'Connected' : 'Not Connected'}
                color={connected ? 'success' : 'default'}
                variant={connected ? 'filled' : 'outlined'}
              />
              {!connected ? (
                <Button variant="contained" onClick={handleConnect}>
                  Connect Gmail
                </Button>
              ) : (
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => setConnected(false)}
                >
                  Disconnect
                </Button>
              )}
            </Box>

            {connected && (
              <Box mt={2}>
                <Typography variant="body2" color="text.secondary">
                  Connected as: user@gmail.com
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Last sync: 5 minutes ago
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

'use client';

import {
  Avatar,
  Box,
  Button,
  Paper,
  Stack,
  Typography,
  Divider,
  Chip,
} from '@mui/material';

const dummyUser = {
  name: 'Imanul Mujid',
  email: 'iman@example.com',
  connectedGmail: true,
  gmailAccount: 'imanul@gmail.com',
};

export default function ProfilePage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Profile
      </Typography>

      <Paper sx={{ p: 3, maxWidth: 500 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar sx={{ width: 64, height: 64 }}>
            {dummyUser.name[0]}
          </Avatar>
          <Box>
            <Typography variant="h6">{dummyUser.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {dummyUser.email}
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
          Gmail Integration
        </Typography>

        {dummyUser.connectedGmail ? (
          <Stack spacing={1.5}>
            <Chip label="Connected" color="success" sx={{ width: 'fit-content' }} />
            <Typography variant="body2" color="text.secondary">
              Connected as <b>{dummyUser.gmailAccount}</b>
            </Typography>
            <Button variant="outlined" color="error">
              Disconnect Gmail
            </Button>
          </Stack>
        ) : (
          <Button variant="contained">Connect Gmail</Button>
        )}
      </Paper>
    </Box>
  );
}

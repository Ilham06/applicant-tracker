'use client';

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Divider,
  Stack,
  Link as MuiLink,
} from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <Paper
      sx={{
        width: 400,
        p: 4,
        borderRadius: 3,
      }}
    >
      <Typography variant="h5" fontWeight={600} textAlign="center" mb={3}>
        Create Account
      </Typography>

      <Stack spacing={2}>
        <TextField label="Full Name" fullWidth />
        <TextField label="Email" type="email" fullWidth />
        <TextField label="Password" type="password" fullWidth />

        <Button variant="contained" size="large" fullWidth>
          Register
        </Button>

        <Divider>OR</Divider>

        <Button
          variant="outlined"
          size="large"
          fullWidth
          startIcon={<GoogleIcon />}
          sx={{ textTransform: 'none' }}
          onClick={() => {
            // TODO: Google OAuth redirect
          }}
        >
          Sign up with Google
        </Button>
      </Stack>

      <Typography textAlign="center" mt={3} color="text.secondary">
        Already have an account?{' '}
        <MuiLink component={Link} href="/login">
          Login
        </MuiLink>
      </Typography>
    </Paper>
  );
}

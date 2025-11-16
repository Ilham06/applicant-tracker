// src/app/layout.tsx
'use client';

import { ReactNode } from 'react';
import { ThemeProvider, CssBaseline, Box, Toolbar } from '@mui/material';
import { theme } from '@/theme';
import { Sidebar } from '@/components/layouts/sidebar';
import { Topbar } from '@/components/layouts/topbar';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Sidebar />
          <Topbar />
          <Box
            component="main"
            sx={{
              ml: '240px',
              mt: '64px',
              p: 3,
              minHeight: '100vh',
              bgcolor: 'background.default',
            }}
          >
            {children}
          </Box>
        </ThemeProvider>
      </body>
    </html>
  );
}

// src/components/layout/Topbar.tsx
'use client';

import { AppBar, Box, IconButton, Toolbar, Typography, Avatar } from '@mui/material';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import { sidebarWidth } from './sidebar';
import Link from 'next/link';

export function Topbar() {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        ml: `${sidebarWidth}px`,
        width: `calc(100% - ${sidebarWidth}px)`,
        bgcolor: 'background.paper',
        color: 'text.primary',
        borderBottom: '1px solid rgba(145, 158, 171, 0.24)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="subtitle1">Applicant Tracking System</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <IconButton>
            <NotificationsNoneIcon />
          </IconButton>
          <Link href={'profile'}>
          <Avatar sx={{ width: 32, height: 32 }}>IM</Avatar></Link>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

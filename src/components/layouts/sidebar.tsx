// src/components/layout/Sidebar.tsx
'use client';

import { Box, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import BarChartIcon from '@mui/icons-material/BarChart';
import SettingsIcon from '@mui/icons-material/Settings';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const drawerWidth = 240;

const menu = [
  { label: 'Dashboard', href: '/dashboard', icon: <DashboardIcon /> },
  { label: 'Applicants', href: '/applicants', icon: <PeopleIcon /> },
  { label: 'Calendar', href: '/calendar', icon: <CalendarMonthIcon /> },
  { label: 'Statistics', href: '/stats', icon: <BarChartIcon /> },
  { label: 'Settings', href: '/settings', icon: <SettingsIcon /> },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <Box
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        borderRight: '1px solid rgba(145, 158, 171, 0.24)',
        bgcolor: 'background.paper',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
      }}
    >
      <Toolbar sx={{ px: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
          ATS Panel
        </Typography>
      </Toolbar>
      <List>
        {menu.map((item) => {
          const active = pathname === item.href;
          return (
            <ListItemButton
              key={item.href}
              component={Link}
              href={item.href}
              selected={active}
              sx={{
                mx: 1,
                mb: 0.5,
                borderRadius: 2,
                ...(active && {
                  bgcolor: 'primary.lighter',
                  color: 'primary.main',
                }),
              }}
            >
              <ListItemIcon sx={{ color: active ? 'primary.main' : 'text.secondary' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );
}

export const sidebarWidth = drawerWidth;

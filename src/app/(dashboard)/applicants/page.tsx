// src/app/applicants/page.tsx
'use client';

import { useMemo } from 'react';
import { Box, Button, Paper, Typography } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import Link from 'next/link';

const rows = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    position: 'Frontend Developer',
    source: 'LinkedIn',
    status: 'INTERVIEW_1',
    createdAt: '2025-11-10',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    position: 'Backend Engineer',
    source: 'Kalibrr',
    status: 'SCREENING',
    createdAt: '2025-11-09',
  },
];

export default function ApplicantsPage() {
  const columns: GridColDef[] = useMemo(
    () => [
      {
        field: 'name',
        headerName: 'Name',
        flex: 1,
        renderCell: (params) => (
          <Link href={`/applicants/${params.row.id}`}>{params.value}</Link>
        ),
      },
      { field: 'email', headerName: 'Email', flex: 1 },
      { field: 'position', headerName: 'Position', flex: 1 },
      { field: 'source', headerName: 'Source', width: 130 },
      { field: 'status', headerName: 'Status', width: 150 },
      { field: 'createdAt', headerName: 'Created At', width: 140 },
    ],
    []
  );

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4">Applicants</Typography>
        <Button variant="contained">Add Applicant</Button>
      </Box>

      <Paper sx={{ height: 520 }}>
        <DataGrid
          rows={rows}
          columns={columns}
          pageSizeOptions={[5, 10]}
          initialState={{
            pagination: { paginationModel: { pageSize: 5, page: 0 } },
          }}
        />
      </Paper>
    </Box>
  );
}

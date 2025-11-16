// src/app/calendar/page.tsx
'use client';

import { useState } from 'react';
import { Box, Drawer, Typography } from '@mui/material';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

const dummyEvents = [
  {
    id: '1',
    title: 'Interview - John Doe',
    start: new Date().toISOString(),
    extendedProps: {
      applicantId: '1',
      type: 'interview',
      description: 'HR interview via Google Meet',
    },
  },
];

export default function CalendarPage() {
  const [selectedEvent, setSelectedEvent] = useState<any | null>(null);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Calendar
      </Typography>

      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        height="80vh"
        events={dummyEvents}
        eventClick={(info: { event: any; }) => setSelectedEvent(info.event)}
      />

      <Drawer
        anchor="right"
        open={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
      >
        {selectedEvent && (
          <Box p={3} minWidth={320}>
            <Typography variant="h6">{selectedEvent.title}</Typography>
            <Typography variant="body2" mt={1}>
              {selectedEvent.extendedProps?.description}
            </Typography>
            <Typography variant="body2" mt={2}>
              Start: {selectedEvent.start?.toLocaleString()}
            </Typography>
            {selectedEvent.end && (
              <Typography variant="body2">
                End: {selectedEvent.end?.toLocaleString()}
              </Typography>
            )}
            {selectedEvent.extendedProps?.applicantId && (
              <Typography
                variant="body2"
                mt={2}
                sx={{ color: 'primary.main', cursor: 'pointer' }}
                onClick={() =>
                  (window.location.href = `/applicants/${selectedEvent.extendedProps.applicantId}`)
                }
              >
                → Open Applicant
              </Typography>
            )}
          </Box>
        )}
      </Drawer>
    </Box>
  );
}

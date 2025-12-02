import { Box, CircularProgress, Container } from '@mui/material';
import PropTypes from 'prop-types';
import EventsCalendar from './EventsCalendar';
import Filters from './Filters';

const EventsContent = ({
  isLoading,
  calendarView,
  events,
  onEventClick,
  onDateClick,
  filterProps,
}) => {
  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="300px"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container sx={{ padding: '0 !important' }} maxWidth="100%">
      <Filters {...filterProps} />
      
      <EventsCalendar
        calendarView={calendarView}
        events={events}
        onEventClick={onEventClick}
        onDateClick={onDateClick}
      />
    </Container>
  );
};

EventsContent.propTypes = {
  isLoading: PropTypes.bool.isRequired,
  calendarView: PropTypes.string.isRequired,
  events: PropTypes.array.isRequired,
  onEventClick: PropTypes.func.isRequired,
  onDateClick: PropTypes.func.isRequired,
  filterProps: PropTypes.object.isRequired,
};

export default EventsContent; 
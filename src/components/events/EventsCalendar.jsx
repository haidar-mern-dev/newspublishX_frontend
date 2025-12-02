import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useRef } from 'react';
import palette from '../../theme/palette';

const EventsCalendar = ({
  calendarView,
  events,
  onEventClick,
  onDateClick,
}) => {
  const calendarRef = useRef(null);

  const renderEventContent = (eventInfo) => {
    return (
      <Box sx={{
        padding: '1px 4px',
        overflow: 'hidden'
      }}>
        <Box sx={{
          fontWeight: 'bold',
          fontSize: '14px',
          lineHeight: 1.2,
          marginBottom: '2px',
          display: 'flex',
          alignItems: 'center'
        }}>
          <Box sx={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: 'blue',
            marginRight: '4px',
            flexShrink: 0
          }} />
          <Typography component="span" sx={{ fontWeight: 'normal', marginRight: '4px', fontSize: '14px'  }}>
            {eventInfo.timeText}
          </Typography>
          <Typography component="span" sx={{ fontWeight: 'bold', fontSize: '14px' }}>
            {eventInfo.event.title}
          </Typography>
        </Box>

        {eventInfo.event.extendedProps.description && (
          <Typography sx={{
            fontSize: '12px',
            opacity: 0.9,
            lineHeight: 1.1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical'
          }}>
            {eventInfo.event.extendedProps.description}
          </Typography>
        )}
      </Box>
    );
  };

  const createHoverButton = (arg) => {
    const button = document.createElement('button');
    button.innerText = '+';
    button.className = 'hover-plus-btn';
    button.style.position = 'absolute';
    button.style.bottom = '5px';
    button.style.right = '5px';
    button.style.backgroundColor = palette.primary[700];
    button.style.color = 'white';
    button.style.border = 'none';
    button.style.borderRadius = '50%';
    button.style.width = '24px';
    button.style.display = 'flex';
    button.style.alignItems = 'center';
    button.style.justifyContent = 'center';
    button.style.height = '24px';
    button.style.cursor = 'pointer';
    button.title = 'Add Event';
    button.style.display = 'none';
    button.style.fontSize = '20px';
    
    button.onclick = (e) => {
      e.stopPropagation();
      onDateClick({ date: arg.date });
    };

    return button;
  };

  const handleDayCellMount = (arg) => {
    const button = createHoverButton(arg);
    
    arg.el.appendChild(button);
    arg.el.style.position = 'relative';

    arg.el.addEventListener('mouseenter', () => {
      button.style.display = 'block';
    });

    arg.el.addEventListener('mouseleave', () => {
      button.style.display = 'none';
    });
  };

  return (
    <Box className="eventsCalendar">
      <FullCalendar
        ref={calendarRef}
        plugins={[
          dayGridPlugin,
          timeGridPlugin,
          listPlugin,
          interactionPlugin,
        ]}
        headerToolbar={{
          left: '',
          center: '',
          right: 'title prev,next today,timeGridDay,timeGridWeek,dayGridMonth',
        }}
        initialView="dayGridMonth"
        view={calendarView}
        eventClick={onEventClick}
        eventContent={renderEventContent}
        events={events.map((event) => ({
          title: event.title,
          start: event.start,
          description: event.at_description,
          end: event.end,
          backgroundColor: event.color,
          textColor: 'white',
          extendedProps: {
            fullEvent: event,
          },
        }))}
        dayCellDidMount={handleDayCellMount}
        eventTimeFormat={{
          hour: '2-digit',
          minute: '2-digit',
          meridiem: 'short',
        }}
      />
    </Box>
  );
};

EventsCalendar.propTypes = {
  calendarView: PropTypes.string.isRequired,
  events: PropTypes.array.isRequired,
  onEventClick: PropTypes.func.isRequired,
  onDateClick: PropTypes.func.isRequired,
};

export default EventsCalendar; 
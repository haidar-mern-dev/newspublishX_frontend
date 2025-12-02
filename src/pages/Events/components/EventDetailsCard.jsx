import { Box, Grid, Typography } from '@mui/material';
import {
  Clock1,
  FilePen,
  FileText,
  MapPin,
  PenLineIcon,
  Rows2,
  Users,
} from 'lucide-react';
import PropTypes from 'prop-types';
import CustomButton from '../../../components/form/Button';
import palette from '../../../theme/palette';

const EventDetailsItem = ({ icon: Icon, title, value }) => (
  <Box sx={{ display: 'flex' }}>
    <Box
      className="ar-gaps"
      sx={{
        minWidth: '24px',
        marginRight: '20px',
      }}
    >
      <Icon size={24} color={palette.neutral[500]} />
    </Box>
    <Box>
      <Typography
        variant="body1"
        mb={1}
        fontWeight={700}
        sx={{
          letterSpacing: '-0.25px',
          color: palette.neutral[600],
        }}
      >
        {title}
      </Typography>
      <Typography
        variant="body"
        fontWeight={400}
        sx={{
          letterSpacing: '-0.25px',
          color: palette.neutral[800],
        }}
      >
        {value || 'NA'}
      </Typography>
    </Box>
  </Box>
);

EventDetailsItem.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string.isRequired,
  value: PropTypes.string,
};

const EventDetailsCard = ({ eventData, onEdit, onViewLogs }) => {
  const eventDetails = [
    { icon: Clock1, title: 'Start Time', value: eventData?.startDate },
    { icon: Clock1, title: 'End Time', value: eventData?.endDate },
    { icon: Users, title: 'Group Name', value: eventData?.group?.group_id },
    { icon: FileText, title: 'Publication', value: eventData?.event_pub?.PUB_NAME },
    { icon: Rows2, title: 'Section', value: eventData?.event_sec?.SEC_NAME },
    { icon: MapPin, title: 'Location', value: eventData?.event_location },
  ];

  return (
    <Box className="card-bg" mb={7}>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'flex-wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
          color={palette.neutral[900]}
          letterSpacing="-0.5px"
        >
          Event: {eventData?.event_name}
        </Typography>

        <Box>
          <CustomButton
            variant="text"
            color="primary"
            size="medium"
            className="gap-lr0"
            onClick={onEdit}
          >
            <PenLineIcon size={16} />
          </CustomButton>
          <CustomButton
            variant="text"
            color="primary"
            size="medium"
            onClick={onViewLogs}
          >
            Event Logs
          </CustomButton>
        </Box>
      </Box>
      
      <Grid container spacing={4} mt={2}>
        {eventDetails.map((detail, index) => (
          <Grid item xs={12} sm={6} md={6} key={index}>
            <EventDetailsItem
              icon={detail.icon}
              title={detail.title}
              value={detail.value}
            />
          </Grid>
        ))}
        
        <Grid item xs={12} sm={12} md={12}>
          <EventDetailsItem
            icon={FilePen}
            title="Description"
            value={eventData?.event_desc}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

EventDetailsCard.propTypes = {
  eventData: PropTypes.object,
  onEdit: PropTypes.func.isRequired,
  onViewLogs: PropTypes.func.isRequired,
};

export default EventDetailsCard; 
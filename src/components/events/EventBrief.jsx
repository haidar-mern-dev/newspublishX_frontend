import { Box, Grid, Link, Typography } from '@mui/material';
import 'assets/scss/eventBrief.scss';
import {
  ArrowRight,
  Clock1,
  FilePen,
  FileText,
  MapPin,
  Rows2,
  Users,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { formatTime2Digit } from '../../utils';
import { formatDateYMD } from '../../utils/storiesMediaUtils/storiesUtils';


const EventBrief = ({ event, footerButton = false }) => {

  return (
    <Box className={'eventBrief'}>
      <Grid container spacing={2}>
        {event.start && (
          <Grid item xs={6} className="briefEntry">
            <Box display="flex">
              <Clock1 />
              <Box>
                <Typography variant="h4" component={'h4'}>
                  Start Time
                </Typography>
                <Typography variant="body2">
                  {formatDateYMD(event.start)} {formatTime2Digit(event.start)}
                </Typography>
              </Box>
            </Box>
          </Grid>
        )}
        {event.end && (
          <Grid item xs={6} className="briefEntry">
            <Box display="flex">
              <Clock1 />
              <Box>
                <Typography variant="h4" component={'h4'}>
                  End Time
                </Typography>
                <Typography variant="body2">
                  {formatDateYMD(event.end)} {formatTime2Digit(event.end)}
                </Typography>
              </Box>
            </Box>
          </Grid>
        )}
        {event.groupName && (
          <Grid item xs={6} className="briefEntry">
            <Box display="flex">
              <Users />
              <Box>
                <Typography variant="h4" component={'h4'}>
                  Group Name
                </Typography>
                <Typography variant="body2">{event.groupName}</Typography>
              </Box>
            </Box>
          </Grid>
        )}
        {event.publication && (
          <Grid item xs={6} className="briefEntry">
            <Box display="flex">
              <FileText />
              <Box>
                <Typography variant="h4" component={'h4'}>
                  Publication
                </Typography>
                <Typography variant="body2">{event.publication}</Typography>
              </Box>
            </Box>
          </Grid>
        )}
        {event.section && (
          <Grid item xs={6} className="briefEntry">
            <Box display="flex">
              <Rows2 />
              <Box>
                <Typography variant="h4" component={'h4'}>
                  Section
                </Typography>
                <Typography variant="body2">{event.section}</Typography>
              </Box>
            </Box>
          </Grid>
        )}
        {event.location && (
          <Grid item xs={6} className="briefEntry">
            <Box display="flex">
              <MapPin />
              <Box>
                <Typography variant="h4" component={'h4'}>
                  Location
                </Typography>
                <Typography variant="body2">{event.location}</Typography>
              </Box>
            </Box>
          </Grid>
        )}
        {event.description && (
          <Grid item xs={12} className="briefEntry">
            <Box display="flex">
              <FilePen />
              <Box>
                <Typography variant="h4" component={'h4'}>
                  Description
                </Typography>
                <Typography variant="body2">{event.description}</Typography>
              </Box>
            </Box>
          </Grid>
        )}
      </Grid>
      {footerButton && (
        <Box display="flex" justifyContent="flex-end" sx={{ marginTop: 2 }}>
          <Link
            href={`/event/${event.id}`}
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
            }}
          >
            <Typography variant="body2" sx={{ marginRight: 1 }}>
              View
            </Typography>
            <ArrowRight />
          </Link>
        </Box>
      )}
    </Box>
  );
};

EventBrief.propTypes = {
  event: PropTypes.object.isRequired,
  footerButton: PropTypes.bool,
  
};


export default EventBrief;

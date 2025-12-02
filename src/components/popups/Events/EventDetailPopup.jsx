import { Box, Grid, Typography } from '@mui/material';
import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import {
  ArrowRight,
  Clock1,
  FilePen,
  FileText,
  MapPin,
  Rows2,
  Users,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PATHS } from '../../../routes/routePaths';
import palette from '../../../theme/palette';
import ReusableModal from '../../common/ReusableModal';
import * as UiComponents from '../../ui';

dayjs.extend(utc);
dayjs.extend(timezone);

const EventDetailPopup = ({ open, handleClose, event }) => {
  if (!event) return null;

  const start = dayjs
    .utc(event.event_start_date)
    .local()
    .format('DD-MM-YYYY hh:mm A');
  const end = dayjs
    .utc(event.event_end_date)
    .local()
    .format('DD-MM-YYYY hh:mm A');

  const navigate = useNavigate();
  return (
    <>
      <ReusableModal
        open={open}
        handleClose={handleClose}
        title={`Event: ${event?.event_name}`}
      >
        <Box className="formPad noPad noBg">
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6} md={6}>
              <Box
                sx={{
                  display: 'flex',
                }}
              >
                <Box
                  className="ar-gaps"
                  sx={{
                    minWidth: '24px',
                    marginRight: '20px',
                  }}
                >
                  <Clock1 size={24} color={palette.neutral[500]} />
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
                    Start Time
                  </Typography>
                  <Typography
                    variant="body"
                    fontWeight={400}
                    sx={{
                      letterSpacing: '-0.25px',
                      color: palette.neutral[800],
                    }}
                  >
                    {start}
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <Box
                sx={{
                  display: 'flex',
                }}
              >
                <Box
                  className="ar-gaps"
                  sx={{
                    minWidth: '24px',
                    marginRight: '20px',
                  }}
                >
                  <Clock1 size={24} color={palette.neutral[500]} />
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
                    End Time
                  </Typography>
                  <Typography
                    variant="body"
                    fontWeight={400}
                    sx={{
                      letterSpacing: '-0.25px',
                      color: palette.neutral[800],
                    }}
                  >
                    {end}
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <Box
                sx={{
                  display: 'flex',
                }}
              >
                <Box
                  className="ar-gaps"
                  sx={{
                    minWidth: '24px',
                    marginRight: '20px',
                  }}
                >
                  <Users size={24} color={palette.neutral[500]} />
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
                    Group Name
                  </Typography>
                  <Typography
                    variant="body"
                    fontWeight={400}
                    sx={{
                      letterSpacing: '-0.25px',
                      color: palette.neutral[800],
                    }}
                  >
                    {event?.group?.gm_name || 'NA'}
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <Box
                sx={{
                  display: 'flex',
                }}
              >
                <Box
                  className="ar-gaps"
                  sx={{
                    minWidth: '24px',
                    marginRight: '20px',
                  }}
                >
                  <FileText size={24} color={palette.neutral[500]} />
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
                    Publication
                  </Typography>
                  <Typography
                    variant="body"
                    fontWeight={400}
                    sx={{
                      letterSpacing: '-0.25px',
                      color: palette.neutral[800],
                    }}
                  >
                    {event?.event_pub?.PUB_NAME}
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <Box
                sx={{
                  display: 'flex',
                }}
              >
                <Box
                  className="ar-gaps"
                  sx={{
                    minWidth: '24px',
                    marginRight: '20px',
                  }}
                >
                  <Rows2 size={24} color={palette.neutral[500]} />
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
                    Section
                  </Typography>
                  <Typography
                    variant="body"
                    fontWeight={400}
                    sx={{
                      letterSpacing: '-0.25px',
                      color: palette.neutral[800],
                    }}
                  >
                    {event?.event_sec?.SEC_NAME}
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={6}>
              <Box
                sx={{
                  display: 'flex',
                }}
              >
                <Box
                  className="ar-gaps"
                  sx={{
                    minWidth: '24px',
                    marginRight: '20px',
                  }}
                >
                  <MapPin size={24} color={palette.neutral[500]} />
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
                    Location
                  </Typography>
                  <Typography
                    variant="body"
                    fontWeight={400}
                    sx={{
                      letterSpacing: '-0.25px',
                      color: palette.neutral[800],
                    }}
                  >
                    {event?.event_location}
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} sm={12} md={12}>
              <Box
                sx={{
                  display: 'flex',
                }}
              >
                <Box
                  className="ar-gaps"
                  sx={{
                    minWidth: '24px',
                    marginRight: '20px',
                  }}
                >
                  <FilePen size={24} color={palette.neutral[500]} />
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
                    Description
                  </Typography>
                  <Typography
                    variant="body"
                    fontWeight={400}
                    sx={{
                      letterSpacing: '-0.25px',
                      color: palette.neutral[800],
                    }}
                  >
                    {event?.event_desc || ''}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>

          <Box mt={7}>
            <UiComponents.CustomButton
              variant="text"
              color="primary"
              endIcon={<ArrowRight size={16} />}
              onClick={() =>
                navigate(
                  `/plan/${PATHS.EVENT_DETAIL_NEW.replace(
                    ':event_id',
                    event.event_id
                  )}`
                )
              }
              // onClick={() => navigate(PATHS.EVENT_DETAIL_NEW)}
            >
              View
            </UiComponents.CustomButton>
          </Box>
        </Box>
      </ReusableModal>
    </>
  );
};

PATHS.EVENT_DETAIL_NEW;

export default EventDetailPopup;

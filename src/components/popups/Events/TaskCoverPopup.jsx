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
  Trash2,
  User,
  Users,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { Link, useNavigate } from 'react-router-dom';
import { PATHS } from '../../../routes/routePaths';
import palette from '../../../theme/palette';
import ReusableModal from '../../common/ReusableModal';
import * as UiComponents from '../../ui';

dayjs.extend(utc);
dayjs.extend(timezone);

const TaskCoverPopup = ({ open, handleClose, task, onDelete }) => {
  const navigate = useNavigate();
  if (!task) return null;

  const start = dayjs
    .utc(task.at_start_date)
    .local()
    .format('DD-MM-YYYY hh:mm A');
  const end = dayjs.utc(task.at_end_date).local().format('DD-MM-YYYY hh:mm A');



  return (
    <>
      <ReusableModal
        open={open}
        handleClose={handleClose}
        title={`Task: ${task?.title}`}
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
                    Groups
                  </Typography>
                  <Typography
                    variant="body"
                    fontWeight={400}
                    sx={{
                      letterSpacing: '-0.25px',
                      color: palette.neutral[800],
                    }}
                  >
                    Not getting in API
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
                    {task.at_publication?.PUB_NAME}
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
                    {task.at_section?.SEC_NAME}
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
                    {task.at_place}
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
                  sx={{
                    minWidth: '24px',
                    marginRight: '20px',
                  }}
                >
                  <User size={24} color={palette.neutral[500]} />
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
                    Assigned To
                  </Typography>
                  <Typography
                    variant="body"
                    fontWeight={400}
                    sx={{
                      letterSpacing: '-0.25px',
                      color: palette.neutral[800],
                    }}
                  >
                    {task.at_assignedto?.USERNAME}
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
                    Event Name
                  </Typography>
                  <Typography
                    variant="body"
                    fontWeight={400}
                    sx={{
                      letterSpacing: '-0.25px',
                      color: palette.neutral[800],
                    }}
                  >
                    <Link>Dummy Data(Event Name)</Link>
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
                    Event Description
                  </Typography>
                  <Typography
                    variant="body"
                    fontWeight={400}
                    sx={{
                      letterSpacing: '-0.25px',
                      color: palette.neutral[800],
                    }}
                  >
                    Dummy Description for Event Name
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  display: 'flex',
                }}
              >
                <Box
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
                    {task.at_description}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>

          <Box
            mt={7}
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <UiComponents.CustomButton
              variant="text"
              color="error"
              size="large"
              startIcon={<Trash2 size={16} />}
              onClick={() => onDelete(task)}
            >
              Delete
            </UiComponents.CustomButton>

            <UiComponents.CustomButton
              onClick={() =>
                navigate(
                  PATHS.EVENT_DETAIL_NEW.replace(':event_id', task?.at_id)
                )
              }
              variant="outlined"
              color="primary"
              size="large"
              endIcon={<ArrowRight size={16} />}
            >
              View Task
            </UiComponents.CustomButton>
          </Box>
        </Box>
      </ReusableModal>
    </>
  );
};

TaskCoverPopup.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  task: PropTypes.object.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default TaskCoverPopup;

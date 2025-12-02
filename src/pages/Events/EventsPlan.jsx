import {
  Box,
  CircularProgress,
  Container,
  Grid,
  Pagination,
  Typography,
} from '@mui/material';

import 'assets/scss/EventsCalendar.scss';
import 'assets/scss/Form.scss';
import 'assets/scss/StoriesList.scss';

import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import { Clock1, FilePen, FileText, MapPin, Rows2, Users } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from 'components/common/Header';
import { searchEvents } from '../../api/stories';

import FiltersPlan from '../../components/events/FiltersPlan';
import TaskAndEventBtn from '../../components/events/TaskAndEventBtn';
import AddEventsPopup from '../../components/popups/Events/AddEventsPopup';
import AddTaskPopup from '../../components/popups/Events/AddTaskPopup';
import * as UiComponents from '../../components/ui';
import useDebounce from '../../hooks/useDebounce';
import { useEventCreation } from '../../hooks/useEventCreation';
import { PATHS } from '../../routes/routePaths';
import palette from '../../theme/palette';

dayjs.extend(utc);
dayjs.extend(timezone);

const EventsPlan = ({ searchDrawer = false, showTopbar = true }) => {
  const navigate = useNavigate();
  // const [breadcrumbs, setBreadcrumps] = useState([]);
  const [eventsList, setEventsList] = useState([]);
  const [paginationData, setPaginationData] = useState({});
  const [eventsLoading, setEventsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [addEventPopup, setAddEventPopup] = useState(false);
  const [addTaskPopup, setAddTaskPopup] = useState(false);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [selectedStartDate, setSelectedStartDate] = useState(() => {
    const today = new Date();
    const oneMonthAgo = new Date(today);
    oneMonthAgo.setMonth(today.getMonth() - 1);
    return oneMonthAgo;
  });
  const [selectedEndDate, setSelectedEndDate] = useState(() => new Date());
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);

  const fetchEvents = async () => {
    try {
      setEventsLoading(true);

      const payload = {
        search_criteria: debouncedSearch,
        start_date_range: {
          from: selectedStartDate
            ? dayjs(selectedStartDate).format('YYYY-MM-DD')
            : null,
          to: selectedEndDate
            ? dayjs(selectedEndDate).format('YYYY-MM-DD')
            : null,
        },
        group_ids: selectedGroup ? [selectedGroup.value] : [],
        publication_ids: selectedChannel ? [selectedChannel.value] : [],
        section_ids: selectedType ? [selectedType.value] : [],
        per_page: 10,
        current_page: currentPage,
      };

      const res = await searchEvents(payload, true);
      if (res?.success && Array.isArray(res?.data)) {
        const mappedEvents = res.data.map((event) => ({
          ...event,
          event_start_date_local: dayjs
            .utc(event.event_start_date)
            .local()
            .format('DD-MM-YYYY HH:mm'),
          event_end_date_local: dayjs
            .utc(event.event_end_date)
            .local()
            .format('DD-MM-YYYY HH:mm'),
        }));

        setPaginationData(res.pagination);
        setEventsList(mappedEvents);
      } else {
        console.error('Error fetching events:', res?.message);
      }
    } catch (error) {
      console.error('API call failed:', error);
    } finally {
      setEventsLoading(false);
    }
  };

  const handleFilterSave = () => {
    setCurrentPage(1);
    fetchEvents();
  };

  const breadcrumbs = [
    { label: 'Events', to: `/plan/${PATHS.EVENTS.replace(/^\//, '')}` },

    { label: 'Events Plan', to: '' },
  ];
  const timezone = dayjs.tz.guess();
  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };
  useEffect(() => {
    fetchEvents();
  }, [debouncedSearch, currentPage]);
  const { saveEvent, loading: saveEventLoading } = useEventCreation(
    async () => {
      await fetchEvents();
      setAddEventPopup(false);
    }
  );

  const handleEventClick = (event) => {
    const event_id = event.event_id;
    if (searchDrawer) {
      navigate(`../event_detail/${event_id}`);
    } else {
      navigate(
        `/plan/${PATHS.EVENT_DETAIL_NEW.replace(':event_id', event_id)}`
      );
    }
  };

  return (
    <>
      <Box id="headerHeight">
        {showTopbar && (
          <Header title="Events" breadcrumbs={breadcrumbs}>
            <TaskAndEventBtn
              setAddTaskPopup={setAddTaskPopup}
              setAddEventPopup={setAddEventPopup}
            />
          </Header>
        )}
      </Box>

      <Container
        sx={{ padding: '0 !important', height: '100%' }}
        maxWidth="100%"
      >
        <Box sx={{ display: 'flex' }}>
          <Box>
            <UiComponents.CustomSearchBar
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Box>
          <FiltersPlan
            filterDrawerOpen={filterDrawerOpen}
            toggleFilterDrawer={setFilterDrawerOpen}
            selectedGroup={selectedGroup}
            setSelectedGroup={setSelectedGroup}
            selectedChannel={selectedChannel}
            setSelectedChannel={setSelectedChannel}
            selectedType={selectedType}
            setSelectedType={setSelectedType}
            selectedStartDate={selectedStartDate}
            setSelectedStartDate={setSelectedStartDate}
            selectedEndDate={selectedEndDate}
            setSelectedEndDate={setSelectedEndDate}
            searchTerm={searchTerm}
            onSave={handleFilterSave}
          />
        </Box>
        {eventsLoading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : eventsList.length === 0 ? (
          <Typography>No events available.</Typography>
        ) : (
          eventsList.map((event, index) => (
            <Box className="card-bg search-event-card" mb={3} key={index}>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'flex-wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <Typography
                  variant="body1"
                  fontWeight={700}
                  color={palette.neutral[900]}
                  letterSpacing="-0.25px"
                  sx={{ cursor: 'pointer' }}
                  onClick={() => handleEventClick(event)}
                >
                  {event.event_name}
                </Typography>
              </Box>

              <Grid container spacing={3} mt={0} mb={3}>
                <Grid item xs={12} sm={6} md={4} lg={3}>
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
                        variant="body1"
                        fontWeight={400}
                        sx={{
                          letterSpacing: '-0.25px',
                          color: palette.neutral[800],
                        }}
                      >
                        {event?.event_start_date_local}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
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
                        {event?.event_end_date_local}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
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
                        need key
                        {/* {event?.event_group_id} */}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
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
                <Grid item xs={12} sm={6} md={4} lg={3}>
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
                <Grid item xs={12} sm={6} md={4} lg={3}>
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
                <Grid item xs={12} sm={12} md={12} lg={6}>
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
                        {event?.event_desc}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          ))
        )}
        {!eventsLoading &&
          eventsList.length > 0 &&
          paginationData?.total_pages > 1 && (
            <Box display="flex" mt={4}>
              <Pagination
                count={paginationData?.total_pages}
                page={currentPage}
                onChange={handlePageChange}
                color="primary"
              />
            </Box>
          )}

        {addTaskPopup && (
          <AddTaskPopup
            open={addTaskPopup}
            handleClose={() => setAddTaskPopup(false)}
          />
        )}

        {/* Add Event popup */}
        {addEventPopup && (
          <AddEventsPopup
            open={addEventPopup}
            handleClose={() => setAddEventPopup(false)}
            onSubmit={saveEvent}
            loading={saveEventLoading}
          />
        )}
      </Container>
    </>
  );
};

EventsPlan.propTypes = {
  showTopbar: PropTypes.bool,
  searchDrawer: PropTypes.bool,
  addTaskPopup: PropTypes.bool,
};

export default EventsPlan;

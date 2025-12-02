import { Box, Typography, Grid } from '@mui/material';

import 'assets/scss/common/TableStyle.scss';
import 'assets/scss/eventDetail.scss';
import { SquarePen } from 'lucide-react';
import { useEffect, useState } from 'react';

import Header from '../../components/common/Header';
import TableComponent from '../../components/common/TableComponent';
import EventBrief from "../../components/events/EventBrief"
import CustomButton from '../../components/form/Button';
import { PATHS } from '../../routes/routePaths';
import fetchData from '../../utils/fetchData';
import Images from '../../utils/images';
import EventMediaCard from './components/EventMediaCard';


const EventDetail = () => {
  const [eventData, setEventData] = useState({});
  
  // Sample media data for demonstration
  const sampleMediaData = [
    {
      im_files_id: 1,
      main_image_url: Images.defaultImage,
      im_files_title: 'Event Opening Ceremony',
      im_files_upload_date: '2024-01-15',
      size_text: '2.5 MB',
    },
    {
      im_files_id: 2,
      main_image_url: Images.defaultImage,
      im_files_title: 'Guest Speakers Panel',
      im_files_upload_date: '2024-01-15',
      size_text: '1.8 MB',
    },
    {
      im_files_id: 3,
      main_image_url: Images.defaultImage,
      im_files_title: 'Networking Session',
      im_files_upload_date: '2024-01-15',
      size_text: '3.2 MB',
    },
    {
      im_files_id: 4,
      main_image_url: Images.defaultImage,
      im_files_title: 'Award Ceremony',
      im_files_upload_date: '2024-01-15',
      size_text: '2.1 MB',
    },
    {
      im_files_id: 5,
      main_image_url: Images.defaultImage,
      im_files_title: 'Group Photo',
      im_files_upload_date: '2024-01-15',
      size_text: '4.5 MB',
    },
    {
      im_files_id: 6,
      main_image_url: Images.defaultImage,
      im_files_title: 'Closing Remarks',
      im_files_upload_date: '2024-01-15',
      size_text: '1.9 MB',
    },
  ];
  const breadcrumbs = [
    { label: 'Events', to: PATHS.EVENTS },
    { label: 'Event Detail', to: PATHS.EVENT_DETAIL },
  ];
  const functionMap = {
    setEventData,
  };
  const tasksColumns = [
    { label: 'Name', key: 'title', type: 'string' },
    { label: 'Section', key: 'section', type: 'string' },
    { label: 'Start Date', key: 'start', type: 'string' },
    { label: 'End Date', key: 'end', type: 'string' },
    { label: 'Location', key: 'location', type: 'string' },
    { label: 'Group Name', key: 'groupName', type: 'string' },
    { label: 'Status', key: 'status', type: 'string' },
  ];
  const relatedArticlesColumns = [
    { label: 'Name', key: 'name', type: 'string' },
    { label: 'Title', key: 'title', type: 'string' },
    { label: 'Status', key: 'status', type: 'string' },
    { label: 'Assigned To', key: 'assigned_to', type: 'string' },
    { label: 'Issue Date', key: 'issue_date', type: 'string' },
  ];

  useEffect(() => {
    const apiConfigs = [
      { url: '/json/eventDetail.json', action: 'setEventData' },
      // Add more configurations as needed
    ];

    fetchData(apiConfigs)
      .then((response) => {
        response.forEach(({ action, data }) => {
          const functionToCall = functionMap[action];
          if (functionToCall) {
            functionToCall(data); // Call the function
          } else {
            console.warn(`Function ${action} not found`);
          }
        });
      })
      .catch((error) => {
        console.error('An error occurred while fetching data:', error);
      });
  }, [fetchData]); // Depend only on fetchData and editableFilters

  const goBack = () => {
    window.history.back();
  };

  return (
    <>
      <Header
        title={
          <>
            <SquarePen onClick={() => goBack()} /> Event Detail
          </>
        }
        breadcrumbs={breadcrumbs}
      />
      <div>
        <div className="whiteBlock">
          <Box className="header">
            <Typography variant="h5" component="h1" className="title">
              {eventData.title}
            </Typography>
            <CustomButton
              variant="text"
              color="primary"
              size="large"
              onClick={() => {}}
            >
              Event logs
            </CustomButton>
          </Box>
          <EventBrief event={eventData} />
        </div>
        <div className="whiteBlock">
          <Box className="header">
            <Typography variant="h5" component="h1" className="title">
              Related Tasks
            </Typography>
            <CustomButton
              variant="outlined"
              color="primary"
              size="large"
              startIcon={<SquarePen size={16} />}
            >
              Add Task
            </CustomButton>
          </Box>
          {eventData.related_tasks && eventData.related_tasks.length > 0 ? (
            <TableComponent
              columns={tasksColumns}
              data={eventData.related_tasks}
            />
          ) : (
            <>Loading</>
          )}
        </div>
        <div className="whiteBlock">
          <Box className="header">
            <Typography variant="h5" component="h1" className="title">
              Related Articles
            </Typography>
            <CustomButton
              variant="outlined"
              color="primary"
              size="large"
              startIcon={<SquarePen size={16} />}
            >
              New Article
            </CustomButton>
          </Box>
          {eventData.related_articles &&
          eventData.related_articles.length > 0 ? (
            <TableComponent
              columns={relatedArticlesColumns}
              data={eventData.related_articles}
            />
          ) : (
            <>Loading</>
          )}
        </div>
        <div className="whiteBlock">
          <Box className="header">
            <Typography variant="h5" component="h1" className="title">
              Event images
            </Typography>
            <CustomButton
              variant="outlined"
              color="primary"
              size="large"
              startIcon={<SquarePen size={16} />}
            >
              Upload Image
            </CustomButton>
          </Box>
          <Grid container spacing={3} sx={{ marginTop: '16px' }}>
            {sampleMediaData.map((media, index) => (
              <Grid item xs={12} sm={6} md={4} key={media.im_files_id || index}>
                <EventMediaCard data={media} />
              </Grid>
            ))}
          </Grid>
        </div>
      </div>
    </>
  );
};

export default EventDetail;

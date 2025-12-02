import { Grid, Card, CardContent, Typography, Button } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { endPoints } from '../../../../api/endpoints';
import { postApiCall } from '../../../../api/methods';

const EventsComponent = ({ searchQuery }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      setError(null);

      const payload = {
        search_criteria: searchQuery,
        page: 1,
        sort_by: 'event_name',
        sort_order: 'asc',
      };

      try {
        const response = await postApiCall(
          endPoints.stories.storiesEvents,
          payload
        );

        setData(response?.data || []);
      } catch (err) {
        setError('Failed to fetch events. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [searchQuery]);

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  return (
    <Grid container spacing={4}>
      {data.length > 0 ? (
        data.map((item) => (
          <Grid item key={item.id} xs={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">{item?.event_name}</Typography>
                <Typography variant="body2">{item.event_name}</Typography>
                {/* <Typography variant="body2">{item.location}</Typography> */}
                <Button>View Event</Button>
              </CardContent>
            </Card>
          </Grid>
        ))
      ) : (
        <Typography>No events found for "{searchQuery}".</Typography>
      )}
    </Grid>
  );
};

EventsComponent.propTypes = {
  searchQuery: PropTypes.string.isRequired,
};

export default EventsComponent;

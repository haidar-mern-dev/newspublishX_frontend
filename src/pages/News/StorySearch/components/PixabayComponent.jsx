import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
} from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { endPoints } from '../../../../api/endpoints';
import { postApiCall } from '../../../../api/methods';
import { CustomImage } from '../../../../components/ui';

const PixabayComponent = ({ searchQuery }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPixabay = async () => {
      if (!searchQuery) {
        setData([]);
        setError(null);
        return;
      }

      setLoading(true);
      setError(null);

      const payload = {
        provider: 'Pixabay',
        search_term: searchQuery,
        page: 1,
      };

      try {
        const response = await postApiCall(
          endPoints.stories.storiesImages,
          payload
        );

        if (response && response.data && response.data.total_records === 0) {
          setData([]);
          setError('No images found for your search term.');
        } else {
          setData(response?.data?.results || []);
        }
      } catch (err) {
        setError('Failed to fetch images. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPixabay();
  }, [searchQuery]);

  if (loading) {
    return <Typography sx={{ padding: '16px' }}>Loading...</Typography>;
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  if (!searchQuery) {
    return (
      <Typography
        sx={{
          fontSize: '16px',
          lineHeight: '20px',
        }}
      >
        Type something to show images
      </Typography>
    );
  }

  return (
    <Grid container spacing={4}>
      {data.length > 0 ? (
        data.map((item) => (
          <Grid item key={item.id} xs={6} md={3} className="imageType">
            <Card
              sx={{
                boxShadow: 'none',
                marginBottom: '5px',
              }}
            >
              <CardContent>
                <Box className="imageType-top">
                  <CustomImage
                    className="fullWidth"
                    src={item.medium_size_url || item.small_size_url}
                    alt={item.name}
                  />
                </Box>
                <Box className="imageType-content">
                  {/* <Typography>{item.name}</Typography> */}
                  <Typography className="imageType-imgName">
                    Image Name Image NameImage NameImage NameImage NameImage
                    Name
                  </Typography>
                  {/* on button click add class 'added' in button*/}
                  <Button className="btn-adds" sx={{}}>
                    + Add
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))
      ) : (
        <Typography>No images found for "{searchQuery}".</Typography>
      )}
    </Grid>
  );
};

PixabayComponent.propTypes = {
  searchQuery: PropTypes.string.isRequired,
};

export default PixabayComponent;

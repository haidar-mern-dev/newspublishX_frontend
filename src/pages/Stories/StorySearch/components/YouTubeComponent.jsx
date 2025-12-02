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
import { useDispatch } from 'react-redux';
import { endPoints } from '../../../../api/endpoints';
import { postApiCall } from '../../../../api/methods';
import { CustomImage, CustomInput } from '../../../../components/ui';
import useDebounce from '../../../../hooks/useDebounce';
import { setYoutubeVideoId } from '../../../../store/actions/storiesActions';

const YouTubeComponent = ({ searchQuery, setSearchQuery }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const [youtubeLoading, setYoutubeImage] = useState(false);

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  useEffect(() => {
    const fetchYouTube = async () => {
      if (!debouncedSearchQuery) {
        setData([]);
        setError(null);
        return;
      }

      setLoading(true);
      setError(null);

      const payload = {
        // CDIQAA
        page_token: '',
        search_term: debouncedSearchQuery,
      };

      try {
        const response = await postApiCall(
          endPoints.stories.storiesYoutube,
          payload
        );

        // Check if the response indicates no records
        if (response && response.data && response.data.total_records === 0) {
          setData([]);
          setError('No videos found for your search term.');
        } else {
          setData(response.data.results || []);
        }
      } catch (err) {
        setError('Failed to fetch videos. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchYouTube();
  }, [debouncedSearchQuery]);


  return (
    <Box>
      <Box sx={{ marginBottom: '20px' }}>
        <CustomInput
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e)}
        />
      </Box>
      {!searchQuery && (
        <Typography
          sx={{
            fontSize: '16px',
            lineHeight: '20px',
          }}
        >
          Type something to show videos
        </Typography>
      )}
      {searchQuery && <Box>
        {loading ? (
          <Typography>Loading...</Typography>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : (
          <Grid container spacing={4}>
            {searchQuery && data.length > 0 ? (
              data.map((item) => (
                <Grid item key={item.id} xs={6} md={3} className="videoType">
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
                          src={item?.medium_size_url}
                          alt={item?.description}
                        />
                      </Box>
                      <Box className="imageType-content">
                        <Typography className="imageType-imgName">
                          {item?.description}
                        </Typography>
                        <Button
                          className="btn-adds"
                          onClick={() => {
                            setYoutubeImage(true);
                            dispatch(
                              setYoutubeVideoId({
                                id: item?.id,
                                description: item?.description,
                              })
                            )
                            setYoutubeImage(false);
                          }
                          }
                          disabled={youtubeLoading}
                        >
                          + Add
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))
            ) : (
              <Box sx={{padding: '16px'}}>
                <Typography>No videos found for `{searchQuery}`.</Typography>
              </Box>
            )}
          </Grid>
        )}
      </Box>}
    </Box>
  );
};

YouTubeComponent.propTypes = {
  searchQuery: PropTypes.string.isRequired,
  setSearchQuery: PropTypes.func.isRequired,
};

export default YouTubeComponent;


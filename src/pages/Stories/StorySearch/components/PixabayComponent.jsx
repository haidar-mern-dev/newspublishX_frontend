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
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { endPoints } from '../../../../api/endpoints';
import { postApiCall } from '../../../../api/methods';
import { CustomImage, CustomInput } from '../../../../components/ui';
import useDebounce from '../../../../hooks/useDebounce';
import { fetchRelatedMedia } from '../../../../store/actions/storiesActions';

const PixabayComponent = ({ searchQuery, setSearchQuery }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { story_id } = useParams();
  const [loadingImage, setLoadingImage] = useState(null);
  const dispatch = useDispatch();

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const handleClick = async (item) => {
    
    setLoadingImage(item.id);
    const payload = {
      story_id: story_id,
      media_url: item.large_size_url,
    };
    try {
      await postApiCall(endPoints.stories.addPixabayImage, payload);
      toast.success('Image added successfully');
      dispatch(fetchRelatedMedia(story_id));
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingImage(null);
    }
  };

  useEffect(() => {
    const fetchPixabay = async () => {
      if (!debouncedSearchQuery) {
        setData([]);
        setError(null);
        return;
      }

      setLoading(true);
      setError(null);

      const payload = {
        provider: 'Pixabay',
        search_term: debouncedSearchQuery,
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
      } catch (error) {
        setError('Failed to fetch images. Please try again later.', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPixabay();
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
        <Typography>Type something to show images</Typography>
      )}
      {searchQuery && (
        <Grid container spacing={4}>
          {loading ? (
            <Box sx={{padding: '16px'}}>
              <Typography>Loading...</Typography>
            </Box>            
          ) : data.length > 0 ? (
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
                      <Typography className="imageType-imgName">
                        {item?.description}
                      </Typography>
                      <Button
                        disabled={loadingImage === item.id}
                        className="btn-adds"
                        onClick={() => handleClick(item)}
                      >
                        + Add
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))
          ) : (error ? (
            <Box sx={{padding: '16px'}}>
            <Typography color="error">{error}</Typography>
            </Box>
          ) : (
            <Box sx={{padding: '16px'}}>
              <Typography>No images found for `{searchQuery}`.</Typography>
            </Box>
          ))}
        </Grid>
      )}
    </Box>
  );
};

PixabayComponent.propTypes = {
  searchQuery: PropTypes.string.isRequired,
  setSearchQuery: PropTypes.func.isRequired,
};

export default PixabayComponent;

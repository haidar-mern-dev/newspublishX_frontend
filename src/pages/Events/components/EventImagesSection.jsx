import { Box, CircularProgress, Grid, Typography } from '@mui/material';
import { ImagePlus } from 'lucide-react';
import PropTypes from 'prop-types';
import CustomButton from '../../../components/form/Button';
import palette from '../../../theme/palette';
import EventMediaCard from './EventMediaCard';

const EventImagesSection = ({ onUpload, images, loading }) => {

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
          Event Images
        </Typography>

        <CustomButton
          variant="outlined"
          color="primary"
          size="medium"
          startIcon={<ImagePlus size={16} />}
          onClick={onUpload}
        >
          Upload Image
        </CustomButton>
      </Box>

      <Box mt={4}>
        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="200px"
            width="100%"
          >
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {images.map((media, index) => (
              <Grid item xs={12} sm={6} md={4} key={media.im_files_id || index}>
                <EventMediaCard data={media} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Box>
  );
};

EventImagesSection.propTypes = {
  eventID: PropTypes.string || PropTypes.number,
  onUpload: PropTypes.func.isRequired,
  images: PropTypes.array,
  loading: PropTypes.bool,
};

export default EventImagesSection; 
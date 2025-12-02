import {
  Box,
  CardMedia,
  CircularProgress,
  Grid,
  Typography,
} from '@mui/material';
import PropTypes from 'prop-types';

import defaultImage from '../../../assets/images/default.svg';
import ReusableModal from '../../../components/common/ReusableModal';
import { CustomImage } from '../../../components/ui';

const InfoModal = ({ isModalOpen, setIsModalOpen, videoData, setSearchParams, setVideoData }) => {
  const isSaving = false;

  const handleClose = () => {
    setIsModalOpen(false);
    setSearchParams({});
    setVideoData(null);
  };

  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={handleClose}
      title="Info Modal"
    >
      <Box className="formPad noPad">
        {isSaving ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <CardMedia
                  component="iframe"
                  src={videoData?.video_url}
                  allowFullScreen
                  sx={{ height: 250, borderRadius: '8px' }}
                />
              </Grid>
              <Grid item xs={12} >
                <Box sx={{ display: 'flex', gap: 4, mt: 3 }}>
                  <Box>
                    <Box sx={{ width: 110, height: 90 }}>
                      <CustomImage
                        src={videoData?.thumbnail || defaultImage}
                        alt="..."
                        className="fit-cover"
                        width="100%"
                        height="100%"
                        style={{ borderRadius: '8px' }}
                      />
                    </Box>
                  </Box>
                  <Box>
                    <Box>
                      <Box sx={{ display: 'flex', mb: 1 }}>
                        <Typography variant="subtitle2" sx={{ minWidth: 120 }}>Title:</Typography>
                        <Typography variant="body1">{videoData?.title || '-'}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', mb: 1 }}>
                        <Typography variant="subtitle2" sx={{ minWidth: 120 }}>Description:</Typography>
                        <Typography variant="body1">{videoData?.description || '-'}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', mb: 1 }}>
                        <Typography variant="subtitle2" sx={{ minWidth: 120 }}>Channel:</Typography>
                        <Typography variant="body1">{videoData?.channel || '-'}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', mb: 1 }}>
                        <Typography variant="subtitle2" sx={{ minWidth: 120 }}>Upload Date:</Typography>
                        <Typography variant="body1">
                          {videoData?.upload_date
                            ? new Date(videoData.upload_date).toLocaleDateString()
                            : '-'}
                        </Typography>
                      </Box>
                    </Box>
              
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </>
        )}
      </Box>
    </ReusableModal>
  );
};

InfoModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  videoData: PropTypes.object.isRequired,
  setSearchParams: PropTypes.func.isRequired,
  setVideoData: PropTypes.func.isRequired,
};

export default InfoModal;

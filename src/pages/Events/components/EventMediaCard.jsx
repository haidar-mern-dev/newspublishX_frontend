import { Box, Card, CardContent, Stack, Typography } from '@mui/material';
import { Image } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';
import ImageZoomModal from '../../../components/common/ImageZoomModal';
import styles from '../../../components/mediaList/MediaCard.module.scss';
import { CustomBadge, CustomImage } from '../../../components/ui';
import palette from '../../../theme/palette';
import { hexToRgba } from '../../../utils';
import Images from '../../../utils/images';

const EventMediaCard = ({ data, listMode = 'grid' }) => {
  const [zoomedImage, setZoomedImage] = useState(null);

  // Default status for event images
  const selectedStatus = data?.status?.IMG_STA_NAME || 'Event Photo';
  const statusColor = data?.status?.IMG_STA_COLOR || '#10B981';

  const handleImageClick = () => {
    setZoomedImage(data?.main_image_url || data?.media);
  };

  return (
    <>
      <Card sx={{ height: '100%', cursor: 'pointer' }} onClick={handleImageClick}>
        <CardContent
          className={styles.cardContent}
          sx={{ display: 'flex', flexDirection: 'column' }}
        >
          <Box sx={{ flexGrow: 1, display: listMode === 'grid' ? '' : 'flex' }}>
            <CustomImage
              className={`pointer ${styles.cardImage}`}
              src={data?.main_image_url || data?.media || Images.defaultImage}
              alt="Event media"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = Images.defaultImage;
              }}
              style={{
                width: listMode === 'grid' ? '100%' : '172px',
                marginRight: listMode === 'grid' ? '' : '16px',
              }}
            />
            <Box sx={{ marginBottom: '8px', marginTop: '4px' }}>
              <Typography
                mb={1}
                variant="body1"
                component="h4"
                fontWeight={700}
                sx={{ color: palette.neutral[900] }}
              >
                {data?.im_files_title || data?.title || data?.name || 'Event Image'}
              </Typography>
              <Typography
                mb={1}
                variant="body2"
                component="p"
                sx={{ color: palette.neutral[800] }}
              >
                Upload Date:{' '} 123
                {data?.im_files_upload_date
                  ? new Date(data?.im_files_upload_date).toLocaleDateString()
                  : data?.upload_date || 'N/A'}
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ mt: listMode === 'grid' ? '0' : 3 }}>
            <Typography
              mb={2}
              variant="small"
              component="p"
              color={palette.neutral[600]}
              sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <Image size={16} /> {data?.size_text || 'Click to view'}
            </Typography>
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: '4px' }}>
              <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                <CustomBadge
                  label={selectedStatus}
                  size="small"
                  color={statusColor}
                  variant="outlined"
                  sx={{
                    borderColor: statusColor,
                    color: statusColor,
                    backgroundColor: hexToRgba(statusColor, 0.1),
                    cursor: 'default',
                  }}
                />
              </Stack>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {zoomedImage && (
        <ImageZoomModal
          open={!!zoomedImage}
          onClose={() => setZoomedImage(null)}
          imageUrl={zoomedImage}
        />
      )}
    </>
  );
};

EventMediaCard.propTypes = {
  data: PropTypes.object.isRequired,
  listMode: PropTypes.string,
};

export default EventMediaCard; 
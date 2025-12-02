import { Box, CircularProgress, Stack, Typography } from '@mui/material';
import { ZoomIn } from 'lucide-react';
import PropTypes from 'prop-types';

import { useEffect, useState } from 'react';
import { storyRelatedMedia } from '../../api/stories';
import { useError } from '../../contexts/ErrorContext';
import ImageZoomModal from '../common/ImageZoomModal';
import ReusableModal from '../common/ReusableModal';
import * as UiComponents from '../ui';
import styles from './StoryImagesModal.module.scss';

const StoryImagesModal = ({ open, onClose, clickedMediaId }) => {
  const { handleApiError } = useError();
  const [data, setData] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [zoomedImage, setZoomedImage] = useState(null);
  useEffect(() => {
    const fetchRelatedMedia = async () => {
      setLoading(true);
      const response = await storyRelatedMedia({ story_id: clickedMediaId }, handleApiError);
      
      if (response?.success) {
        setData(response.data || []);
      } else {
        setData([]);
      }
      setLoading(false);
    };

    fetchRelatedMedia();
  }, [clickedMediaId, handleApiError]);

  return (
    <ReusableModal
      title={`Story Name: ${clickedMediaId}`}
      open={open}
      handleClose={onClose}
    >
      {isLoading && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(255, 255, 255, 0.7)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 10,
          }}
        >
          <CircularProgress />
        </Box>
      )}

      <Box className={styles.storyImagesModal}>
        <Box className={styles.storyImagesModalGrid}>
          {data.map((item, index) => (
            <Box
              key={index}
              className={styles.storyImagesModalGridItem}
              sx={{ overflow: 'hidden' }}
            >
              <Box className={styles.storyImagesModalGridItemImage}>
                <UiComponents.CustomImage
                  src={item.main_image_url}
                  alt=""
                  width="100%"
                  height="98px"
                  className={styles.storyImagesModalGridItemImage}
                />
                <UiComponents.CustomIconButton className={styles.zoomBtn} onClick={() => setZoomedImage(item.main_image_url)}>
                  <ZoomIn size={14} />
                </UiComponents.CustomIconButton>
              </Box>
              <Box>
                <Box className={styles.itemImageInfo}>
                  <Typography
                    variant="body2"
                    fontWeight={600}
                    className={styles.itemImageInfoText}
                  >
                    ID
                  </Typography>
                  <Typography
                    variant="body2"
                    className={`${styles.itemImageInfoText} ${styles.twoLineText}`}
                  >
                    {item.im_files_id}
                  </Typography>
                </Box>
                <Box className={styles.itemImageInfo}>
                  <Typography
                    variant="body2"
                    fontWeight={600}
                    className={styles.itemImageInfoText}
                  >
                    Image Name:
                  </Typography>
                  <Typography
                    variant="body2"
                    className={`${styles.itemImageInfoText} ${styles.twoLineText}`}
                  >
                    {item.im_files_title}
                  </Typography>
                </Box>
                <Box className={styles.itemImageInfo}>
                  <Typography
                    variant="body2"
                    fontWeight={600}
                    className={styles.itemImageInfoText}
                  >
                    Caption
                  </Typography>
                  <Typography
                    variant="body2"
                    className={`${styles.itemImageInfoText} ${styles.twoLineText}`}
                  >
                    {item.im_files_caption}
                  </Typography>
                </Box>
                <Box className={styles.itemImageInfo}>
                  <Typography
                    variant="body2"
                    fontWeight={600}
                    className={styles.itemImageInfoText}
                  >
                    DPI
                  </Typography>
                  <Typography
                    variant="body2"
                    className={`${styles.itemImageInfoText} ${styles.twoLineText}`}
                  >
                    17690
                  </Typography>
                </Box>
                <Box className={styles.itemImageInfo}>
                  <Typography
                    variant="body2"
                    fontWeight={600}
                    className={styles.itemImageInfoText}
                  >
                    Dimentions
                  </Typography>
                  <Typography
                    variant="body2"
                    className={`${styles.itemImageInfoText} ${styles.twoLineText}`}
                  >
                    X
                  </Typography>
                </Box>
              </Box>
              <Box>
                <Stack direction="row" flexWrap="wrap" gap={1}>
                  <UiComponents.CustomBadge
                    label="For Retouching"
                    // variant="outlined"
                    color="primary"
                    sx={{ width: '100%' }}
                  />
                </Stack>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
      <ImageZoomModal
        open={!!zoomedImage}
        onClose={() => setZoomedImage(null)}
        imageUrl={zoomedImage || ''}
      />
    </ReusableModal>
  );
};

StoryImagesModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  clickedMediaId: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]).isRequired,
};

export default StoryImagesModal;

import { Box, Typography } from '@mui/material';
import { Upload } from 'lucide-react';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { openPopup } from '../../store/actions/storiesActions';
import palette from '../../theme/palette';
import MediaDragAndDrap from '../storyDetail/MediaDragAndDrap';
import { CustomButton } from '../ui';

const MediaSection = ({ styles, relatedMedia, mediaLoading }) => {
  const dispatch = useDispatch();

  const handleUploadBtn = () => {
    dispatch(openPopup('Upload'));
  };

  return (
    <Box className={styles.formBody}>
      <Box
        className={styles.formHead}
        sx={{
          gridColumn: 'span 2',
          paddingBottom: 3,
          borderBottom: `1px solid ${palette.neutral[200]}`,
          marginTop: '-32px ',
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
          component="h4"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
          }}
        >
          Media
        </Typography>
        <CustomButton
          variant="text"
          size="small"
          onClick={handleUploadBtn}
        >
          <Upload size={20} />
        </CustomButton>
      </Box>
      <MediaDragAndDrap
        styles={styles}
        data={relatedMedia}
        loading={mediaLoading}
      />
    </Box>
  );
};

MediaSection.propTypes = {
  styles: PropTypes.object.isRequired,
  relatedMedia: PropTypes.array,
  mediaLoading: PropTypes.bool,
};

export default MediaSection; 
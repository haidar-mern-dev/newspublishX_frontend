import { Box } from '@mui/material';
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import * as UiComponents from '../../components/ui';
import { fetchRelatedMedia } from '../../store/actions/storiesActions';
import styles from './PrepareStoryForm/PrepareStoryForm.module.scss';

const ShimmerImage = () => (
  <Box
    className={styles.mediaItem}
    sx={{
      padding: '10px',
      margin: '10px',
      width: '120px',
      textAlign: 'center',
      background: 'linear-gradient(90deg, #d3d9f2 25%, #c5d6ff 50%, #e0e3ff 75%)',
      backgroundSize: '200% 100%',
      animation: 'shimmer 1.5s infinite',
      height: '110px',
      borderRadius: '4px',
      '@keyframes shimmer': {
        '0%': {
          backgroundPosition: '200% 0',
        },
        '100%': {
          backgroundPosition: '-200% 0',
        },
      },
    }}
  />
);

function MediaStories() {
  const dispatch = useDispatch();
  const { story_id } = useParams();
  const relatedMedia = useSelector((state) => state.storiesState.relatedMedia);
  const mediaLoading = useSelector((state) => state.storiesState.relatedMediaLoading);
  const mediaError = useSelector((state) => state.storiesState.relatedMediaError);

  useEffect(() => {
    if (story_id) {
      dispatch(fetchRelatedMedia(story_id));
    }
  }, [story_id, dispatch]);

  if (mediaLoading) {
    return (
      <Box>
        {[...Array(5)].map((_, index) => (
          <ShimmerImage key={index} />
        ))}
      </Box>
    );
  }

  if (mediaError) {
    return (
      <Box sx={{ padding: '20px', textAlign: 'center' }}>
        <p>Error loading media: {mediaError}</p>
      </Box>
    );
  }

  return (
    <Box>
      {relatedMedia.map((item) => (
        <Box
          key={item.im_files_id}
          className={styles.mediaItem}
          sx={{
            cursor: 'move',
            padding: '5px',
            width: '120px',
            textAlign: 'center',
          }}
        >
          <UiComponents.CustomImage
            src={item.main_image_url}
            alt={item.im_files_title}
            width="100%"
            className="fit-cover"
            height={110}
          />
        </Box>
      ))}
    </Box>
  );
}

export default MediaStories
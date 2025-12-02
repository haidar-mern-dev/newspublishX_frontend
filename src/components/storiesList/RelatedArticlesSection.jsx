import { Box, Stack, Typography } from '@mui/material';
import { Plus } from 'lucide-react';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import StoryRelatedArticles from '../../pages/Stories/PrepareStoryForm/StoryRelatedArticles';
import { setInternalStoryLink } from '../../store/actions/storiesActions';
import palette from '../../theme/palette';
import {
  CustomBadge,
  CustomButton,
} from '../ui';

const RelatedArticlesSection = ({
  styles,
  dropdownData,
  loading,
  onExternalLinksClick,
}) => {
  const dispatch = useDispatch();

  const handleLinkArticlesClick = () => {
    dispatch({
      type: 'OPEN_DRAWER',
      payload: {
        drawerType: 'Search',
        source: 'linkArticles',
      },
    });
    dispatch(setInternalStoryLink(true));
  };

  return (
    <Box>
      <Box
        className={styles.formHead}
        sx={{
          gridColumn: 'span 2',
          paddingBottom: 3,
          borderBottom: `1px solid ${palette.neutral[200]}`,
          marginTop: '-12px ',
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
          Related Articles{' '}
          <Stack>
            <CustomBadge
              label={dropdownData?.relatedStories?.length || 0}
              size="small"
              color="secondary"
              extraStyles={{
                borderRadius: '10px',
              }}
            />
          </Stack>
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <CustomButton
            variant="text"
            size="small"
            startIcon={<Plus size={14} />}
            onClick={onExternalLinksClick}
          >
            External Articles
          </CustomButton>
          <CustomButton
            variant="text"
            startIcon={<Plus size={14} />}
            size="small"
            onClick={handleLinkArticlesClick}
          >
            Link Articles
          </CustomButton>
        </Box>
      </Box>
      <StoryRelatedArticles
        data={dropdownData?.relatedStories}
        loading={loading}
      />
    </Box>
  );
};

RelatedArticlesSection.propTypes = {
  styles: PropTypes.object.isRequired,
  dropdownData: PropTypes.object,
  loading: PropTypes.bool,
  onExternalLinksClick: PropTypes.func.isRequired,
};

export default RelatedArticlesSection; 
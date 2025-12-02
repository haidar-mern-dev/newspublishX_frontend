import { Box, Stack, Typography } from '@mui/material';
import { Plus } from 'lucide-react';
import PropTypes from 'prop-types';
import StoryRelatedArticles from '../../pages/Stories/PrepareStoryForm/StoryRelatedArticles';
import palette from '../../theme/palette';
import {
  CustomBadge,
  CustomButton,
} from '../ui';

const PollsSection = ({ styles, loading, onAddPollClick, pollData }) => {
  console.log(pollData, "pollData 123 xxx");
  return (
    <Box>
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
          Polls{' '}
          <Stack>
            <CustomBadge
              label={pollData?.questions?.length}
              size="small"
              color="secondary"
              extraStyles={{
                borderRadius: '10px',
              }}
            />
          </Stack>
        </Typography>
        <CustomButton
          variant="text"
          size="small"
          startIcon={<Plus size={14} />}
          onClick={onAddPollClick}
        >
          Add New
        </CustomButton>
      </Box>
      <StoryRelatedArticles data={[]} loading={Boolean(loading)} />
    </Box>
  );
};

PollsSection.propTypes = {
  styles: PropTypes.object.isRequired,
  loading: PropTypes.bool,
  onAddPollClick: PropTypes.func.isRequired,
  pollData: PropTypes.array.isRequired,
};

export default PollsSection; 
import { Box, Typography } from '@mui/material';
import { PencilLine } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';
import palette from '../../theme/palette';
import {
  CustomIconButton,
  CustomLabel,
} from '../ui';
import SetLimitModal from './SetLimitModal';

const StoryInfoTab = ({ styles, initialData, onCommentsClick }) => {

  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <Box className={styles.formBody}>
        <Box>
          <CustomLabel label="Creator" size="large" />
          <Typography
            variant="body2"
            fontWeight={600}
            component="p"
            color={palette.neutral[800]}
            mt={2}
          >
            Sample Article Details
          </Typography>
        </Box>
        <Box>
          <CustomLabel label="Author" size="large" />
          <Typography
            variant="body2"
            fontWeight={600}
            component="p"
            color={palette.neutral[800]}
            mt={2}
          >
            External Author
          </Typography>
        </Box>
        <Box>
          <CustomLabel label="Event Name" size="large" />
          <Typography
            variant="body2"
            fontWeight={600}
            component="p"
            color={palette.neutral[800]}
            mt={2}
          >
            Sample Article Details
          </Typography>
        </Box>
        <Box>
          <CustomLabel label="Comments" size="large" />
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              mt: 3,
            }}
          >
            <Typography
              fontWeight={600}
              variant="body2"
              sx={{
                color: palette.primary[700],
                display: 'flex',
              }}
            >
              0 / 0
            </Typography>
            <CustomIconButton
              onClick={() => onCommentsClick(initialData?.A_ID || null)}
            >
              <PencilLine />
            </CustomIconButton>
          </Box>
        </Box>
        <Box>
          <CustomLabel
            label="Article Limits"
            size="large"
          />
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              mt: 3,
            }}
          >
            <Typography
              variant="body2"
              fontWeight={600}
              sx={{
                color: palette.primary[700],
                display: 'flex',
              }}
              onClick={() => setOpen(true)}
            >
              Set Limits
            </Typography>
            <CustomIconButton>
              <PencilLine />
            </CustomIconButton>
          </Box>
        </Box>
      </Box>
      {open &&
        <SetLimitModal isModalOpen={open} setIsModalOpen={setOpen} />
      }
    </Box>
  );
};

StoryInfoTab.propTypes = {
  styles: PropTypes.object.isRequired,
  initialData: PropTypes.object,
  onCommentsClick: PropTypes.func.isRequired,
};

export default StoryInfoTab; 
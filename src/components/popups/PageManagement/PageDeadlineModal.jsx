import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import ReusableModal from '../../common/ReusableModal';
import { CustomButton, CustomInput, CustomLabel } from '../../ui';

const PageDeadlineModal = ({ open, handleClose }) => {
  return (
    <ReusableModal open={open} handleClose={handleClose} title="Page Deadline">
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Box
          sx={{
            display: 'grid',
            flexWrap: 'wrap',
            gap: 2,
            gridTemplateColumns: 'repeat(4, 1fr)',
          }}
        >
          <CustomLabel label="Time" />
          <CustomInput type="number" />
          <CustomInput type="number" />
        </Box>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <CustomButton size="small" variant="outline" onClick={handleClose}>
            Reset
          </CustomButton>
          <CustomButton size="small" onClick={handleClose}>
            Set
          </CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

PageDeadlineModal.propTypes = {
  open: PropTypes.bool,
  handleClose: PropTypes.func,
};

export default PageDeadlineModal;

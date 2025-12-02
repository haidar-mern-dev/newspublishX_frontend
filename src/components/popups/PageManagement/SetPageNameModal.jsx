import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import ReusableModal from '../../common/ReusableModal';
import { CustomButton, CustomInput } from '../../ui';

const SetPageNameModal = ({ open, handleClose }) => {
  return (
    <ReusableModal open={open} handleClose={handleClose} title="Set Page Name">
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <CustomInput label="Set Page Name" type="text" />
        </Box>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <CustomButton size="small" onClick={handleClose}>
            Save
          </CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

SetPageNameModal.propTypes = {
  open: PropTypes.bool,
  handleClose: PropTypes.func,
};

export default SetPageNameModal;

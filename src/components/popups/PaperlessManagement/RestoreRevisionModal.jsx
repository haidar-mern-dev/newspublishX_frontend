import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import ReusableModal from '../../common/ReusableModal';
import { CustomButton } from '../../ui';

const RestoreRevisionModal = ({ open, handleClose }) => {
  return (
    <ReusableModal
      title="Restore Revisions"
      open={open}
      handleClose={handleClose}
    >
      <Box>
        <Typography variant="body2" component="h4">
          Are you sure you want to restore the revisions?
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', gap: 3, justifyContent: 'flex-end', mt: 8 }}>
        <CustomButton variant="outlined">Cancel</CustomButton>
        <CustomButton>Yes</CustomButton>
      </Box>
    </ReusableModal>
  );
};

RestoreRevisionModal.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default RestoreRevisionModal;

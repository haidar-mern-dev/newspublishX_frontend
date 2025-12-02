import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import ReusableModal from '../../common/ReusableModal';
import { CustomButton, CustomTextarea } from '../../ui';

const NoteModal = ({ open, handleClose }) => {
  return (
    <ReusableModal title="Note" open={open} handleClose={handleClose}>
      <Box>
        <CustomTextarea minRows={8} placeholder="Add a note" />
      </Box>
      <Box sx={{ display: 'flex', gap: 3, justifyContent: 'flex-end', mt: 8 }}>
        <CustomButton variant="outlined">Close</CustomButton>
        <CustomButton>Save</CustomButton>
      </Box>
    </ReusableModal>
  );
};

NoteModal.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default NoteModal;

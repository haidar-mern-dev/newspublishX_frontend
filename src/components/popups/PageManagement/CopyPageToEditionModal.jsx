import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import ReusableModal from '../../common/ReusableModal';
import { CustomButton, CustomSelect } from '../../ui';

const CopyPageToEditionModal = ({ open, handleClose }) => {
  const channelOptions = [
    {
      label: 'Channel 1',
      value: 1,
    },
    {
      label: 'Channel 2',
      value: 2,
    },
  ];
  return (
    <ReusableModal
      open={open}
      handleClose={handleClose}
      title="Copy Page to Edition"
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 4,
          }}
        >
          <CustomSelect label="Copy page to channel" options={channelOptions} />
        </Box>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <CustomButton size="small" onClick={handleClose}>
            Copy Page to Edition
          </CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

CopyPageToEditionModal.propTypes = {
  open: PropTypes.bool,
  handleClose: PropTypes.func,
};

export default CopyPageToEditionModal;

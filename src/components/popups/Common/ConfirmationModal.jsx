import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import ReusableModal from '../../common/ReusableModal';
import { CustomButton } from '../../ui';

const ConfirmationModal = ({
  open,
  handleClose,
  title,
  message,
  confirmFunc,
  confirmText,
  isDeleteModal = true,
  loading = false,
  disabled = false,
}) => {
  return (
    <ReusableModal open={open} handleClose={handleClose} title={title}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Typography variant="body1" component="h4">
          {message}
        </Typography>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <CustomButton variant="text" size="large" onClick={handleClose}>
            Cancel
          </CustomButton>
          {isDeleteModal ? (
            <CustomButton
              size="large"
              color="error"
              onClick={confirmFunc}
              loading={loading}
              disabled={disabled}
            >
              {confirmText}
            </CustomButton>
          ) : (
            <CustomButton
              size="large"
              color="primary"
              onClick={confirmFunc}
              loading={loading}
            >
              {confirmText}
            </CustomButton>
          )}
        </Box>
      </Box>
    </ReusableModal>
  );
};

ConfirmationModal.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  confirmFunc: PropTypes.func,
  confirmText: PropTypes.string,
  isDeleteModal: PropTypes.bool,
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
};

export default ConfirmationModal;

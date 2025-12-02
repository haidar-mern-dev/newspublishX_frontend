import { Box, CircularProgress } from '@mui/material';
import PropTypes from 'prop-types';

import ReusableModal from '../../../components/common/ReusableModal';
import { CustomButton } from '../../../components/ui';

const ResetPlanDocumentSize = ({ isModalOpen, setIsModalOpen }) => {
  const isSaving = false;

  return (
    <ReusableModal
      open={isModalOpen}
      bottomPadding={true}
      handleClose={() => setIsModalOpen(false)}
      title="Page Deadline"
    >
      <Box className="formPad noPad">
        {isSaving ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <Box sx={{ mb: 3 }}>
            <p>Are you sure you want to reset plan document size</p>
            <Box
              className="formActions"
              sx={{
                position: 'sticky',
                bottom: 0,
                backgroundColor: '#fff',
                padding: '5px 0px 24px  0px',
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '10px',
                width: '100%',
              }}
            >
              <CustomButton
                variant="contained"
                color="primary"
                size="medium"
                type="submit"
                onClick={() => setIsModalOpen(false)}
                disabled={isSaving}
              >
                {isSaving ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Reset'
                )}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>
    </ReusableModal>
  );
};

ResetPlanDocumentSize.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  // isEdit: PropTypes.bool.isRequired,
};

export default ResetPlanDocumentSize;

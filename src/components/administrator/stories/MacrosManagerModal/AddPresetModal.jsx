import { Box, CircularProgress } from '@mui/material';
import PropTypes from 'prop-types';

import ReusableModal from '../../../common/ReusableModal';
import { CustomButton, CustomInput } from '../../../ui';

const AddPresetModal = ({
  isModalOpen,
  setIsModalOpen,
  name,
  setName,
  isSaving,
  handleSavePreset,
}) => {
  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={() => setIsModalOpen(false)}
      title="Add Macros Management Preset"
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
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box
              sx={{
                display: 'flex',
                marginTop: '0 -6px 0 ',
                width: '100%',
                flexWrap: 'wrap',
              }}
            >
              <Box sx={{ width: '100%', padding: '0 6px' }}>
                <CustomInput
                  id="name"
                  name="name"
                  label="Preset Name"
                  required={true}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Box>
            </Box>
            <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
              <CustomButton
                variant="contained"
                color="primary"
                size="medium"
                type="button"
                onClick={handleSavePreset}
                disabled={isSaving}
              >
                {isSaving ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Save'
                )}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>
    </ReusableModal>
  );
};

AddPresetModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  name: PropTypes.string.isRequired,
  setName: PropTypes.func.isRequired,
  isSaving: PropTypes.bool.isRequired,
  handleSavePreset: PropTypes.func.isRequired,
};

export default AddPresetModal;

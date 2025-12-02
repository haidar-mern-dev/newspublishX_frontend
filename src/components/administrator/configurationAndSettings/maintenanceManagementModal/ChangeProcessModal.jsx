import { Box, CircularProgress } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { toast } from 'sonner';
import { endPoints } from '../../../../api/endpoints';
import { postApiCallSafe } from '../../../../api/methods';
import ReusableModal from '../../../common/ReusableModal';
import { CustomButton, CustomSelect } from '../../../ui';

const ChangeProcessModal = ({ isModalOpen, setIsModalOpen, id }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState('');
  const saveProcess = async () => {
    setLoading(true);
    const response = await postApiCallSafe(
      endPoints.admin.updateProcessMaintenanceManagement,
      {
        id: id,
        process_number: formData.value,
      }
    );
    if (response?.success) {
      toast.success('Process updated successfully');
      setFormData('');
      setIsModalOpen(false);
    } else toast.error(response?.message || 'Failed to update process');
    setLoading(false);
  };
  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={() => setIsModalOpen(false)}
      title="Change Process Modal"
    >
      <Box className="formPad noPad">
        {loading ? (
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
                <CustomSelect
                  name="process"
                  label="Process"
                  required={true}
                  value={formData}
                  onChange={(e) => setFormData(e.target.value)}
                  options={[
                    { value: 1, label: 'Process 1' },
                    { value: 2, label: 'Process 2' },
                    { value: 3, label: 'Process 3' },
                    { value: 4, label: 'Process 4' },
                    { value: 5, label: 'Process 5' },
                    { value: 6, label: 'Process 6' },
                    { value: 7, label: 'Process 7' },
                    { value: 8, label: 'Process 8' },
                    { value: 9, label: 'Process 9' },
                    { value: 10, label: 'Process 10' },
                  ]}
                />
              </Box>
            </Box>
            <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
              <CustomButton
                variant="contained"
                color="primary"
                size="medium"
                type="submit"
                onClick={saveProcess}
                disabled={loading}
              >
                {loading ? (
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

ChangeProcessModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  id: PropTypes.number,
};

export default ChangeProcessModal;

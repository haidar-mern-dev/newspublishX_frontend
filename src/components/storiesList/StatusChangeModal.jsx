import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import ReusableModal from '../common/ReusableModal';
import * as UiComponents from '../ui';

const StatusChangeModal = ({
  open,
  onClose,
  selectedStatus,
  statusOptions,
  onSubmit,
  loading,
}) => {
  const [localSelectedStatus, setLocalSelectedStatus] = useState();

  const statusOptionsList = statusOptions.map((option) => ({
    label: option.STA_NAME || option.IMG_STA_NAME,
    value: option.STA_NAME || option.IMG_STA_NAME,
    color: option.STA_COLOR || option.IMG_STA_COLOR,
  }));

  useEffect(() => {
    if (selectedStatus) {
      const selectedStatusOriginal = statusOptionsList.find(option => option.label === selectedStatus);
      if (selectedStatusOriginal) {
        setLocalSelectedStatus(selectedStatusOriginal);
      }
    }
  }, [selectedStatus]);
  
  
  const handleStatusChange = (event) => {
    setLocalSelectedStatus(event.target.value);
  };

  const handleSubmit = () => {
    onSubmit(localSelectedStatus);
  };

  return (
    <ReusableModal title="Change Status" open={open} handleClose={onClose}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Box sx={{ minHeight: '100px' }}>
          <UiComponents.CustomSelect
            label="Status"
            size='large'
            options={statusOptionsList}
            value={localSelectedStatus}
            onChange={handleStatusChange}
            placeholder="Select Status"
            maxWidth="100%"
          />
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            size='large'
            onClick={handleSubmit}
            disabled={loading}
            loading={loading}
            sx={{ minWidth: '75px' }}
          >
            Submit
          </UiComponents.CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

StatusChangeModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  selectedStatus: PropTypes.string,
  statusOptions: PropTypes.array.isRequired,
  onSubmit: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
};

export default StatusChangeModal;

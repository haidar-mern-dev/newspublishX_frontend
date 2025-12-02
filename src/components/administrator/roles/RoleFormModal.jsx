import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { addRole, updateRole } from '../../../api/admin';
import { useError } from '../../../contexts/ErrorContext';
import ReusableModal from '../../common/ReusableModal';
import CustomButton from '../../form/Button';
import { CustomInput } from '../../ui';

const RoleFormModal = ({ open, handleClose, onSuccess, editData }) => {
  const { handleApiError } = useError();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });

  useEffect(() => {
    if (editData) {
      setFormData({
        name: editData.Name || '',
        description: editData.Description || '',
      });
    } else {
      setFormData({
        name: '',
        description: '',
      });
    }
  }, [editData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    const payload = {
      name: formData.name,
      description: formData.description,
    };

    if (editData) {
      payload.id = editData.RoleID;
    }

    const response = await (editData
      ? updateRole(payload, handleApiError)
      : addRole(payload, handleApiError));

    if (response?.success) {
      handleClose();
      onSuccess();
    }
  };

  return (
    <ReusableModal
      open={open}
      title={editData ? 'Edit Role' : 'Add New Role'}
      handleClose={handleClose}
    >
      <Box
        sx={{
          display: 'flex',
          marginTop: '0 -6px 0 ',
          width: '100%',
          flexWrap: 'wrap',
        }}
      >
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            id="name"
            label="Name"
            name="name"
            required={true}
            value={formData.name}
            onChange={handleInputChange}
          />
        </Box>
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            id="description"
            label="Description"
            name="description"
            required={true}
            value={formData.description}
            onChange={handleInputChange}
          />
        </Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
        <CustomButton
          variant="contained"
          color="primary"
          size="medium"
          onClick={handleSubmit}
        >
          {editData ? 'Update' : 'Save'}
        </CustomButton>
      </Box>
    </ReusableModal>
  );
};

RoleFormModal.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  onSuccess: PropTypes.func.isRequired,
  editData: PropTypes.object,
};

export default RoleFormModal;

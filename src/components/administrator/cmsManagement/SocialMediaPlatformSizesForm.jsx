import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';

import ReusableModal from '../../common/ReusableModal';
import { CustomButton, CustomInput } from '../../ui';

const SocialMediaPlatformSizesForm = ({
  open,
  onClose,
  onSave,
  isEdit,
  initialData,
  loading = false
}) => {
  const [formData, setFormData] = useState({
    smps_name: '',
    smps_width: '',
    smps_height: ''
  });

  const [errors, setErrors] = useState({
    smps_name: '',
    smps_width: '',
    smps_height: ''
  });

  useEffect(() => {
    if (isEdit && initialData) {
      setFormData({
        smps_name: initialData.smps_name || '',
        smps_width: initialData.smps_width?.toString() || '',
        smps_height: initialData.smps_height?.toString() || ''
      });
    } else {
      setFormData({
        smps_name: '',
        smps_width: '',
        smps_height: ''
      });
    }
    // Clear errors when modal opens/closes or data changes
    setErrors({
      smps_name: '',
      smps_width: '',
      smps_height: ''
    });
  }, [isEdit, initialData, open]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      smps_name: '',
      smps_width: '',
      smps_height: ''
    };

    let isValid = true;

    // Validate name
    const nameValue = formData.smps_name?.toString().trim() || '';
    if (nameValue === '') {
      newErrors.smps_name = 'Name is required';
      isValid = false;
    }

    // Validate width
    const widthValue = formData.smps_width?.toString().trim() || '';
    if (widthValue === '') {
      newErrors.smps_width = 'Width is required';
      isValid = false;
    } else {
      const widthNum = Number(widthValue);
      if (isNaN(widthNum) || widthNum <= 0) {
        newErrors.smps_width = 'Width must be a positive number';
        isValid = false;
      }
    }

    // Validate height
    const heightValue = formData.smps_height?.toString().trim() || '';
    if (heightValue === '') {
      newErrors.smps_height = 'Height is required';
      isValid = false;
    } else {
      const heightNum = Number(heightValue);
      if (isNaN(heightNum) || heightNum <= 0) {
        newErrors.smps_height = 'Height must be a positive number';
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    const payload = {
      name: formData.smps_name,
      width: Number(formData.smps_width),
      height: Number(formData.smps_height)
    };

    onSave(payload);
  };

  const handleClose = () => {
    setFormData({
      smps_name: '',
      smps_width: '',
      smps_height: ''
    });
    setErrors({
      smps_name: '',
      smps_width: '',
      smps_height: ''
    });
    onClose();
  };

  return (
    <ReusableModal
      bottomPadding={true}
      open={open}
      title={isEdit ? 'Edit Social Media Platform Sizes' : 'Add New Social Media Platform Sizes'}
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
            id="smps_name"
            label="Name"
            name="smps_name"
            value={formData.smps_name}
            onChange={(e) => handleInputChange('smps_name', e.target.value)}
            required
            error={!!errors.smps_name}
            helperText={errors.smps_name}
          />
        </Box>
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            id="smps_width"
            label="Width"
            name="smps_width"
            type="number"
            value={formData.smps_width}
            onChange={(e) => handleInputChange('smps_width', e.target.value)}
            required
            error={!!errors.smps_width}
            helperText={errors.smps_width}
          />
        </Box>
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomInput
            id="smps_height"
            label="Height"
            name="smps_height"
            type="number"
            value={formData.smps_height}
            onChange={(e) => handleInputChange('smps_height', e.target.value)}
            required
            error={!!errors.smps_height}
            helperText={errors.smps_height}
          />
        </Box>
      </Box>
      <Box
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
          variant="outlined"
          color="primary"
          size="medium"
          onClick={handleClose}
          disabled={loading}
        >
          Cancel
        </CustomButton>
        <CustomButton
          variant="contained"
          color="primary"
          size="medium"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Save'}
        </CustomButton>
      </Box>
    </ReusableModal>
  );
};

SocialMediaPlatformSizesForm.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  isEdit: PropTypes.bool,
  initialData: PropTypes.object,
  loading: PropTypes.bool,
};

export default SocialMediaPlatformSizesForm; 
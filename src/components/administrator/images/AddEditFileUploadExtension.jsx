import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import ReusableModal from '../../common/ReusableModal';
import {
  CustomButton,
  CustomCheckbox,
  CustomInput,
  CustomSelect,
} from '../../ui';

const AddEditFileUploadExtension = ({
  open,
  title,
  initialData,
  mimeTypes = [],
  loading = false,
  onSubmit,
  onClose,
}) => {
  const [formData, setFormData] = useState(initialData);

  useEffect(() => {
    setFormData(initialData);
  }, [initialData]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSave = async () => {
    if (!formData.ext_name || !formData.ext_mime_type) return;
    await onSubmit(formData);
  };

  return (
    <ReusableModal open={open} title={title} handleClose={onClose}>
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
            id="ext_name"
            label="Extension Name"
            name="ext_name"
            value={formData.ext_name}
            onChange={handleInputChange}
            required
            disabled={loading}
          />
        </Box>
        <Box sx={{ width: '50%', padding: '0 6px' }}>
          <CustomSelect
            id="ext_mime_type"
            label="Extension MIME Type"
            name="ext_mime_type"
            value={formData.ext_mime_type}
            onChange={handleInputChange}
            required
            isMultiple={false}
            options={mimeTypes}
            disabled={loading}
          />
        </Box>
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomCheckbox
            label="Forbid On Print"
            name="ext_forbid_on_print"
            checked={formData.ext_forbid_on_print}
            onChange={handleInputChange}
            disabled={loading}
          />
        </Box>
        <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
          <CustomCheckbox
            label="Forbid On CMS"
            name="ext_forbid_on_cms"
            checked={formData.ext_forbid_on_cms}
            onChange={handleInputChange}
            disabled={loading}
          />
        </Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
        <CustomButton
          variant="outlined"
          color="primary"
          size="medium"
          onClick={onClose}
          disabled={loading}
        >
          Cancel
        </CustomButton>
        <CustomButton
          variant="contained"
          color="primary"
          size="medium"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? 'Saving…' : 'Save'}
        </CustomButton>
      </Box>
    </ReusableModal>
  );
};

AddEditFileUploadExtension.propTypes = {
  open: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
  initialData: PropTypes.shape({
    ext_id: PropTypes.any,
    ext_name: PropTypes.string,
    ext_mime_type: PropTypes.string,
    ext_forbid_on_print: PropTypes.bool,
    ext_forbid_on_cms: PropTypes.bool,
  }).isRequired,
  mimeTypes: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string,
      value: PropTypes.any,
    })
  ).isRequired,
  loading: PropTypes.bool,
  onSubmit: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};

AddEditFileUploadExtension.defaultProps = {
  mimeTypes: [],
  loading: false,
};

export default AddEditFileUploadExtension; 
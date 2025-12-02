import { Box, CircularProgress } from '@mui/material';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import * as Yup from 'yup';

import ReusableModal from '../../../common/ReusableModal';
import { CustomButton, CustomInput } from '../../../ui';


const AddModal = ({
  isModalOpen,
  setIsModalOpen,
  selectedConfig,
  handleSave,
}) => {
  const [isSaving, setIsSaving] = useState(false);

  // Formik setup
  const formik = useFormik({
    initialValues: {
      value: selectedConfig?.arr_value || '', // Pre-fill value if selectedConfig exists
    },
    validationSchema: Yup.object().shape({
      value: Yup.string().required('Value is required'),
    }),
    onSubmit: async (values) => {
      setIsSaving(true); // Show loading spinner inside the button
      await handleSave(values); // Call the save function passed as prop
      setIsSaving(false); // Hide loading spinner after save
    },
  });

  // Reset form and close modal on close
  useEffect(() => {
    if (selectedConfig) {
      formik.setValues({ value: selectedConfig?.arr_value || '' });
    }
  }, [selectedConfig]); // Ensure values are updated when selectedConfig changes

  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={() => {
        setIsModalOpen(false);
        formik.resetForm(); // Reset form when closing the modal
      }}
      title="Edit Config and Language"
    >
      <Box className="formPad noPad">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box
            sx={{
              display: 'flex',
              marginTop: '0 -6px 0 ',
              width: '100%',
              flexWrap: 'wrap',
            }}
          >
            <Box sx={{ width: '100%' }}>
              {/* Use CustomInput here */}
              <CustomInput
                name="value"
                label="Value"
                value={formik.values.value} // Formik value
                onChange={formik.handleChange} // Formik handleChange
                error={formik.touched.value && Boolean(formik.errors.value)} // Show error if touched and invalid
                helperText={formik.touched.value && formik.errors.value} // Display error message
              />
            </Box>
          </Box>
          <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
            <CustomButton
              variant="contained"
              color="primary"
              size="medium"
              onClick={formik.handleSubmit} // Submit form on button click
              disabled={isSaving} // Disable the button when saving
              startIcon={
                isSaving ? <CircularProgress size={24} color="inherit" /> : null
              } // Show the spinner inside the button when saving
            >
              {isSaving ? 'Saving...' : 'Save'}
            </CustomButton>
          </Box>
        </Box>
      </Box>
    </ReusableModal>
  );
};

AddModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  selectedConfig: PropTypes.object,
  handleSave: PropTypes.func.isRequired,
};

export default AddModal;

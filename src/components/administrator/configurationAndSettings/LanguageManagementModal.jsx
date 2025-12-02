import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { 
  addLanguageManagement, 
  updateLanguageManagement
} from '../../../api/admin';
import { LANGUAGES_ALIGN, LANGUAGES_DIRECTIONS } from '../../../utils/constants/AdminConstants';
import ReusableModal from '../../common/ReusableModal';
import { CustomButton, CustomInput, CustomSelect } from '../../ui';

const LanguageManagementModal = ({ 
  open, 
  onClose, 
  editingLanguage = null, 
  onSuccess,
}) => {
  const [formData, setFormData] = useState({
    lm_lang_name: '',
    lm_main_type: '',
    lm_dir: '',
    lm_align: '',
    lm_file_url: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);


  const getDirectionLabel = (value) => {
    const direction = LANGUAGES_DIRECTIONS?.find((dir) => dir.value === value);
    return direction || null;
  };

  const getAlignmentLabel = (value) => {
    const language = LANGUAGES_ALIGN?.find((align) => align.value === value);
    return language || null;
  };

  useEffect(() => {
    if (open) {
      if (editingLanguage) {
        setFormData({
          lm_lang_name: editingLanguage.lm_lang_name || '',
          lm_main_type: editingLanguage.lm_main_type || '',
          lm_dir: getDirectionLabel(editingLanguage.lm_dir) || '',
          lm_align: getAlignmentLabel(editingLanguage.lm_align) || '',
          lm_file_url: editingLanguage.lm_file_url || '',
        });
      } else {
        setFormData({
          lm_lang_name: '',
          lm_main_type: '',
          lm_dir: '',
          lm_align: '',
          lm_file_url: ''
        });
      }
    }
  }, [open, editingLanguage]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.lm_lang_name.trim()) {
      toast.error('Language name is required');
      return false;
    }

    if (!formData.lm_main_type.trim()) {
      toast.error('Language initials are required');
      return false;
    }

    if (!formData.lm_dir) {
      toast.error('Direction is required');
      return false;
    }

    if (!formData.lm_file_url.trim()) {
      toast.error('Language file URL is required');
      return false;
    }

    try {
      new URL(formData.lm_file_url);
    } catch {
      toast.error('Please enter a valid URL for the language file');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const payload = {
      name: formData.lm_lang_name,
      main_type: formData.lm_main_type,
      dir: formData.lm_dir?.value,
      align: formData.lm_align?.value,
      file_url: formData.lm_file_url,
    };

    try {
      if (editingLanguage) {
        const response = await updateLanguageManagement({
          id: editingLanguage.lm_id,
          ...payload
        });
        if (response.success) {
          toast.success('Language updated successfully');
          onSuccess?.();
          onClose();
        } else {
          toast.error(response.message || 'Failed to update language');
        }
      } else {
        // Create new language
        const response = await addLanguageManagement(payload);
        if (response.success) {
          toast.success('Language added successfully');
          onSuccess?.();
          onClose();
        } else {
          toast.error(response.message || 'Failed to add language');
        }
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('An error occurred while saving the language');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
    }
  };

  return (
    <ReusableModal
      open={open}
      handleClose={handleClose}
      title={`${editingLanguage ? 'Edit' : 'Add'} Language Management`}
    >
      <Box className="formPad noPad">
        <form onSubmit={handleSubmit}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box
              sx={{
                display: 'flex',
                marginTop: '0 -6px 0 ',
                width: '100%',
                flexWrap: 'wrap',
              }}
            >
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Language"
                  id="lm_lang_name"
                  name="lm_lang_name"
                  value={formData.lm_lang_name}
                  onChange={handleInputChange}
                  required={true}
                  placeholder="Language name"
                  disabled={isSubmitting}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Initials"
                  id="lm_main_type"
                  name="lm_main_type"
                  value={formData.lm_main_type}
                  onChange={handleInputChange}
                  required={true}
                  placeholder="e.g., EN, AR, FR"
                  disabled={isSubmitting}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomSelect
                  isMultiple={false}
                  required={true}
                  name="lm_dir"
                  label="Direction"
                  value={formData.lm_dir}
                  onChange={(value) => handleSelectChange('lm_dir', value)}
                  options={LANGUAGES_DIRECTIONS}
                  disabled={isSubmitting}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomSelect
                  isMultiple={false}
                  required={false}
                  name="lm_align"
                  label="Align"
                  value={formData.lm_align}
                  onChange={(value) => handleSelectChange('lm_align', value)}
                  options={LANGUAGES_ALIGN}
                  disabled={isSubmitting}
                />
              </Box>
              <Box sx={{ width: '100%', padding: '0 6px' }}>
                <CustomInput
                  label="Language File"
                  id="lm_file_url"
                  name="lm_file_url"
                  value={formData.lm_file_url}
                  onChange={handleInputChange}
                  required={true}
                  type="url"
                  placeholder="Language File URL"
                  disabled={isSubmitting}
                />
              </Box>
            </Box>
            <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
              <CustomButton
                variant="contained"
                color="primary"
                size="medium"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : 'Save'}
              </CustomButton>
              <CustomButton
                variant="outlined"
                color="secondary"
                size="medium"
                onClick={handleClose}
                disabled={isSubmitting}
              >
                Cancel
              </CustomButton>
            </Box>
          </Box>
        </form>
      </Box>
    </ReusableModal>
  );
};

LanguageManagementModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  editingLanguage: PropTypes.object,
  onSuccess: PropTypes.func,
};

export default LanguageManagementModal; 
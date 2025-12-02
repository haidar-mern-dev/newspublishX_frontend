import { Box, CircularProgress } from '@mui/material';
import dayjs from 'dayjs';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { isValidHexColor } from '../../../../utils/admin/adminUtils';
import ReusableModal from '../../../common/ReusableModal';
import {
  CustomButton,
  CustomCheckbox,
  CustomDatePicker,
  CustomInput,
  CustomSelect,
} from '../../../ui';

const AddEditModal = ({
  isModalOpen,
  setIsModalOpen,
  isEdit,
  formData,
  setFormData,
  dropdownOptions,
}) => {
  const [tempData, setTempData] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      setTempData(formData);
    }
  }, [isModalOpen, formData, isEdit]);

  const handleSave = async () => {
    try {
      setIsSaving(true);

      if (tempData.font_color && !isValidHexColor(tempData.font_color) || 
          tempData.background_color && !isValidHexColor(tempData.background_color)) {
        toast.error('Color must be in #FFFFFF format');
        setIsSaving(false);
        return;
      }

      // Required fields validation
      if (!tempData.screen_url || !tempData.name || !tempData.screen_type) {
        toast.error('Please fill all required fields');
        setIsSaving(false);
        return;
      }

      setFormData(tempData);
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error saving screen:', error);
      toast.error(`Error ${isEdit ? 'updating' : 'creating'} screen`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleDateChange = (e) => {
    const date = e.target.value;
    setTempData((prev) => ({
      ...prev,
      issue_date: date ? dayjs(date) : null,
    }));
  };
  return (
    <ReusableModal
      bottomPadding={true}
      open={isModalOpen}
      handleClose={handleCancel}
      title={`${isEdit ? 'Edit' : 'Add New'} Screen Management`}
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
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Screen Url"
                  id="Screen"
                  name="Screen"
                  required={true}
                  value={tempData.screen_url}
                  onChange={(e) =>
                    setTempData({
                      ...tempData,
                      screen_url: e.target.value,
                    })
                  }
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomSelect
                  label="Screen Type"
                  id="screenType"
                  name="screenType"
                  isMultiple={false}
                  required={true}
                  options={dropdownOptions.screenTypes}
                  value={tempData.screen_type}
                  onChange={(e) =>
                    setTempData({
                      ...tempData,
                      screen_type: e.target.value,
                    })
                  }
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Name"
                  id="name"
                  name="name"
                  required={true}
                  value={tempData.name}
                  onChange={(e) =>
                    setTempData({
                      ...tempData,
                      name: e.target.value,
                    })
                  }
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomSelect
                  label="Language"
                  id="Language"
                  name="Language"
                  isMultiple={false}
                  options={dropdownOptions.languages}
                  value={tempData.language}
                  onChange={(e) =>
                    setTempData({
                      ...tempData,
                      language: e.target.value,
                    })
                  }
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Allowed IP"
                  id="Allowed IP"
                  name="Allowed IP"
                  value={tempData.allowed_ip}
                  onChange={(e) =>
                    setTempData({
                      ...tempData,
                      allowed_ip: e.target.value,
                    })
                  }
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Font Size"
                  id="Font Size"
                  name="Font Size"
                  value={tempData.font_size}
                  onChange={(e) =>
                    setTempData({
                      ...tempData,
                      font_size: e.target.value,
                    })
                  }
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Font Color"
                  id="Font Color"
                  name="Font Color"
                  required={true}
                  value={tempData.font_color}
                  placeholder="#000000"
                  onChange={(e) => {
                    const colorValue = e.target.value;
                    setTempData({
                      ...tempData,
                      font_color: colorValue,
                    });
                  }}
                  onBlur={(e) => {
                    const colorValue = e.target.value;
                    if (colorValue && !isValidHexColor(colorValue)) {
                      toast.error('Font color must be in #FFFFFF format');
                    }
                  }}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Background Color"
                  id="background Color"
                  name="background Color"
                  value={tempData.background_color}
                  placeholder="#FFFFFF"
                  onChange={(e) => {
                    const colorValue = e.target.value;
                    setTempData({
                      ...tempData,
                      background_color: colorValue,
                    });
                  }}
                  onBlur={(e) => {
                    const colorValue = e.target.value;
                    if (colorValue && !isValidHexColor(colorValue)) {
                      toast.error('Background color must be in #FFFFFF format');
                    }
                  }}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomSelect
                  label="Channel"
                  id="Channel"
                  name="Channel"
                  isMultiple={false}
                  options={dropdownOptions.channels}
                  value={tempData.channel_id}
                  onChange={(e) =>
                    setTempData({
                      ...tempData,
                      channel_id: e.target.value,
                    })
                  }
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomSelect
                  label="Section"
                  id="Section"
                  name="Section"
                  isMultiple={false}
                  options={dropdownOptions.sections}
                  value={tempData.section_id}
                  onChange={(e) =>
                    setTempData({
                      ...tempData,
                      section_id: e.target.value,
                    })
                  }
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Refresh Rate (In seconds)"
                  id="Refresh Rate"
                  name="Refresh Rate"
                  value={tempData.refresh_rate}
                  onChange={(e) =>
                    setTempData({
                      ...tempData,
                      refresh_rate: e.target.value,
                    })
                  }
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomDatePicker
                  label="Issue Date"
                  size="small"
                  value={dayjs(tempData.issue_date).isValid() ? dayjs(tempData.issue_date) : null}
                  onChange={handleDateChange}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomSelect
                  label="News Filters"
                  id="News Filters"
                  name="News Filters"
                  isMultiple={false}
                  options={dropdownOptions.newsFilters}
                  value={tempData.news_filter_id}
                  onChange={(e) =>
                    setTempData({
                      ...tempData,
                      news_filter_id: e.target.value,
                    })
                  }
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
                <CustomCheckbox
                  label="Display Latest News"
                  name="Display Latest News"
                  checked={tempData.display_latest_news}
                  onChange={(e) =>
                    setTempData({
                      ...tempData,
                      display_latest_news: e.target.checked,
                    })
                  }
                />
              </Box>
            </Box>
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
                variant="outlined"
                color="primary"
                size="medium"
                onClick={handleCancel}
                disabled={isSaving}
              >
                Cancel
              </CustomButton>
              <CustomButton
                variant="contained"
                color="primary"
                size="medium"
                type="submit"
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? (
                  <CircularProgress size={24} color="inherit" />
                ) : isEdit ? (
                  'Update'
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

AddEditModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
  formData: PropTypes.object.isRequired,
  setFormData: PropTypes.func.isRequired,
  dropdownOptions: PropTypes.shape({
    screenTypes: PropTypes.array,
    languages: PropTypes.array,
    newsFilters: PropTypes.array,
    channels: PropTypes.array,
    sections: PropTypes.array
  }).isRequired
};

export default AddEditModal;

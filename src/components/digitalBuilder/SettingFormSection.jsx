import { Box, Typography, CircularProgress } from '@mui/material';
import { ArrowLeft, Copy } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';

import { useSelector } from 'react-redux';
import { toast } from 'sonner';
import { updateGlobalSetting } from '../../api/digitalBuilder';
import palette from '../../theme/palette';
import DynamicForm from '../dynamicForm/DynamicForm';
import * as UiComponents from '../ui';

const FormSection = ({
  formData,
  selectedSection,
  handleBackToSettings,
  loading,
}) => {
  const activeChannelId = useSelector(
    (state) => state.digitalBuilder.editingPublication.publication
  );

  const handleCopyClick = () => {
    if (selectedSection?.selector) {
      navigator.clipboard
        .writeText(selectedSection.selector)
        .then(() => {
          toast.success('Text copied');
        })
        .catch((err) => {
          toast.error('Failed to copy text!');
          console.error('Error copying text: ', err);
        });
    }
  };

  const handleFormSubmit = async (values) => {
    const payload = new FormData();

    payload.append('channel_id', activeChannelId);

    Object.keys(values).forEach((key) => {
      const value = values[key];

      const matchedField = formData.find((field) => field.name === key);

      if (matchedField) {
        const newKey = `global_settings_data[${key}]`;

        payload.append(newKey, value);
      }
    });

    try {
      const response = await updateGlobalSetting(payload);

      toast.success('Settings updated successfully!');
    } catch (error) {
      console.error('API Error:', error);
      toast.error('Failed to update settings. Please try again.');
    }
  };

  return (
    <Box sx={{ padding: '16px 12px', height: '100%' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          cursor: 'pointer',
          marginBottom: 5,
        }}
      >
        <Box sx={{ width: '100%' }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              mb: 2,
              width: '100%',
            }}
            onClick={handleBackToSettings}
          >
            <UiComponents.CustomIconButton color="secondary">
              <ArrowLeft />
            </UiComponents.CustomIconButton>
            <Typography
              variant="small"
              fontWeight={600}
              sx={{ color: palette.neutral[500] }}
            >
              {selectedSection?.title}
            </Typography>
          </Box>
          {selectedSection?.title && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Typography
                variant="small"
                fontWeight={600}
                color={palette.neutral[800]}
              >
                {selectedSection?.selector}
              </Typography>

              <UiComponents.CustomIconButton
                color="secondary"
                onClick={handleCopyClick}
              >
                <Copy />
              </UiComponents.CustomIconButton>
            </Box>
          )}
        </Box>
      </Box>

      {loading ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="50vh"
        >
          <CircularProgress />
        </Box>
      ) : (
        <Box className="bynamic-button" sx={{ height: 'calc(100% - 32px)' }}>
          <DynamicForm data={formData} onSubmit={handleFormSubmit} />
        </Box>
      )}
    </Box>
  );
};

FormSection.propTypes = {
  formData: PropTypes.array.isRequired,
  selectedSection: PropTypes.object.isRequired,
  handleBackToSettings: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
};

export default FormSection;

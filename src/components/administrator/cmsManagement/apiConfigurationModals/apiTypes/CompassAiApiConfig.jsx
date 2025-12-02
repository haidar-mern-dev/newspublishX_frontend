import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const CompassAiApiConfig = ({ config = {}, onChange }) => {
  // Additional validation schema for Compass AI specific fields
  const [initialValues, setInitialValues] = useState({});
  const additionalValidationSchema = {
    compass_ai_api_url: Yup.string()
      .required('API URL is required')
      .url('Must be a valid URL'),
    compass_ai_api_key: Yup.string()
      .required('API Key is required')
      .min(20, 'API Key must be at least 20 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    compass_ai_api_url: config.compass_ai_api_url || '',
    compass_ai_api_key: config.compass_ai_api_key || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        compass_ai_api_url: config.ac_api_connection_data_json?.compass_ai_api_url || '',
        compass_ai_api_key: config.ac_api_connection_data_json?.compass_ai_api_key || '',
      });
  }, [config]);

  return (
    <BaseApiConfig
      config={extendedConfig}
      onChange={onChange}
      additionalValidationSchema={additionalValidationSchema}
      initialValues={initialValues}
    >
      {({ formik, handleFieldChange }) => (
        <>
          <Grid item xs={12} sm={6}>
            <CustomInput
              label="API URL"
              id="compass_ai_api_url"
              name="compass_ai_api_url"
              required
              value={formik.values.compass_ai_api_url || ''}
              onChange={(e) => handleFieldChange('compass_ai_api_url', e.target.value)}
              error={formik.touched.compass_ai_api_url && Boolean(formik.errors.compass_ai_api_url)}
              helperText={formik.touched.compass_ai_api_url && formik.errors.compass_ai_api_url}
              placeholder="Enter Compass AI API URL"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="API Key"
              id="compass_ai_api_key"
              name="compass_ai_api_key"
              required
              type="password"
              value={formik.values.compass_ai_api_key || ''}
              onChange={(e) => handleFieldChange('compass_ai_api_key', e.target.value)}
              error={formik.touched.compass_ai_api_key && Boolean(formik.errors.compass_ai_api_key)}
              helperText={formik.touched.compass_ai_api_key && formik.errors.compass_ai_api_key}
              placeholder="Enter Compass AI API Key"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

CompassAiApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    compass_ai_api_url: PropTypes.string,
    compass_ai_api_key: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default CompassAiApiConfig; 
import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const OneSignalApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for OneSignal specific fields
  const additionalValidationSchema = {
    ONE_SIGNAL_API_URL: Yup.string()
      .required('OneSignal API URL is required')
      .url('Please enter a valid URL'),
    APP_ID: Yup.string()
      .min(8, 'App ID must be at least 8 characters'),
    API_KEY: Yup.string()
      .required('API Key is required')
      .min(10, 'API Key must be at least 10 characters'),
    IMAGES_URL: Yup.string()
      .required('Images URL is required')
      .url('Please enter a valid URL'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    ONE_SIGNAL_API_URL: config.ONE_SIGNAL_API_URL || '',
    APP_ID: config.APP_ID || '',
    API_KEY: config.API_KEY || '',
    IMAGES_URL: config.IMAGES_URL || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        ONE_SIGNAL_API_URL: config.ac_api_connection_data_json?.one_signal_api_url || '',
        APP_ID: config.ac_api_connection_data_json?.one_signal_app_id || '',
        API_KEY: config.ac_api_connection_data_json?.one_signal_api_key || '',
        IMAGES_URL: config.ac_api_connection_data_json?.one_signal_web_theme || '',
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
              label="OneSignal API URL"
              id="ONE_SIGNAL_API_URL"
              name="ONE_SIGNAL_API_URL"
              required
              type="url"
              value={formik.values.ONE_SIGNAL_API_URL || ''}
              onChange={(e) => handleFieldChange('ONE_SIGNAL_API_URL', e.target.value)}
              error={formik.touched.ONE_SIGNAL_API_URL && Boolean(formik.errors.ONE_SIGNAL_API_URL)}
              helperText={formik.touched.ONE_SIGNAL_API_URL && formik.errors.ONE_SIGNAL_API_URL}
              placeholder="https://onesignal.com/api/v1"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="App ID"
              id="APP_ID"
              name="APP_ID"
              value={formik.values.APP_ID || ''}
              onChange={(e) => handleFieldChange('APP_ID', e.target.value)}
              error={formik.touched.APP_ID && Boolean(formik.errors.APP_ID)}
              helperText={formik.touched.APP_ID && formik.errors.APP_ID}
              placeholder="Enter OneSignal App ID (optional)"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="API Key"
              id="API_KEY"
              name="API_KEY"
              required
              type="password"
              value={formik.values.API_KEY || ''}
              onChange={(e) => handleFieldChange('API_KEY', e.target.value)}
              error={formik.touched.API_KEY && Boolean(formik.errors.API_KEY)}
              helperText={formik.touched.API_KEY && formik.errors.API_KEY}
              placeholder="Enter OneSignal API Key"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Images URL"
              id="IMAGES_URL"
              name="IMAGES_URL"
              required
              type="url"
              value={formik.values.IMAGES_URL || ''}
              onChange={(e) => handleFieldChange('IMAGES_URL', e.target.value)}
              error={formik.touched.IMAGES_URL && Boolean(formik.errors.IMAGES_URL)}
              helperText={formik.touched.IMAGES_URL && formik.errors.IMAGES_URL}
              placeholder="https://your-domain.com/images"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

OneSignalApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    ONE_SIGNAL_API_URL: PropTypes.string,
    APP_ID: PropTypes.string,
    API_KEY: PropTypes.string,
    IMAGES_URL: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default OneSignalApiConfig; 
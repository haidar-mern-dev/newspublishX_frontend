import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const WebsiteMenuManagementApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for Website Menu Management specific fields
  const additionalValidationSchema = {
    one_signal_api_url: Yup.string()
      .required('OneSignal API URL is required')
      .url('Please enter a valid URL'),
    one_signal_app_id: Yup.string()
      .min(8, 'App ID must be at least 8 characters'),
    one_signal_api_key: Yup.string()
      .required('API Key is required')
      .min(10, 'API Key must be at least 10 characters'),
    IMAGES_URL: Yup.string()
      .required('Images URL is required')
      .url('Please enter a valid URL'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    one_signal_api_url: config.one_signal_api_url || '',
    one_signal_app_id: config.one_signal_app_id || '',
    one_signal_api_key: config.one_signal_api_key || '',
    IMAGES_URL: config.IMAGES_URL || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        one_signal_api_url: config.ac_api_connection_data_json?.one_signal_api_url || '',
        one_signal_app_id: config.ac_api_connection_data_json?.one_signal_app_id || '',
        one_signal_api_key: config.ac_api_connection_data_json?.one_signal_api_key || '',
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
              id="one_signal_api_url"
              name="one_signal_api_url"
              required
              type="url"
              value={formik.values.one_signal_api_url || ''}
              onChange={(e) => handleFieldChange('one_signal_api_url', e.target.value)}
              error={formik.touched.one_signal_api_url && Boolean(formik.errors.one_signal_api_url)}
              helperText={formik.touched.one_signal_api_url && formik.errors.one_signal_api_url}
              placeholder="https://onesignal.com/api/v1"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="App ID"
              id="one_signal_app_id"
              name="one_signal_app_id"
              value={formik.values.one_signal_app_id || ''}
              onChange={(e) => handleFieldChange('one_signal_app_id', e.target.value)}
              error={formik.touched.one_signal_app_id && Boolean(formik.errors.one_signal_app_id)}
              helperText={formik.touched.one_signal_app_id && formik.errors.one_signal_app_id}
              placeholder="Enter App ID (optional)"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="API Key"
              id="one_signal_api_key"
              name="one_signal_api_key"
              required
              type="password"
              value={formik.values.one_signal_api_key || ''}
              onChange={(e) => handleFieldChange('one_signal_api_key', e.target.value)}
              error={formik.touched.one_signal_api_key && Boolean(formik.errors.one_signal_api_key)}
              helperText={formik.touched.one_signal_api_key && formik.errors.one_signal_api_key}
              placeholder="Enter API Key"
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

WebsiteMenuManagementApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    one_signal_api_url: PropTypes.string,
    one_signal_app_id: PropTypes.string,
    one_signal_api_key: PropTypes.string,
    IMAGES_URL: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default WebsiteMenuManagementApiConfig; 
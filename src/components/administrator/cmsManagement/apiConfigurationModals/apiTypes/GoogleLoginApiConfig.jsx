import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const GoogleLoginApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for Google Login specific fields
  const additionalValidationSchema = {
    google_login_client_id: Yup.string()
      .required('Client ID is required')
      .min(10, 'Client ID must be at least 10 characters'),
    google_login_client_secret: Yup.string()
      .required('Client Secret is required')
      .min(10, 'Client Secret must be at least 10 characters'),
    google_login_redirect_uri: Yup.string()
      .required('Redirect URI is required')
      .url('Please enter a valid URL'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    google_login_client_id: config.google_login_client_id || '',
    google_login_client_secret: config.google_login_client_secret || '',
    google_login_redirect_uri: config.google_login_redirect_uri || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        google_login_client_id: config.ac_api_connection_data_json?.google_login_client_id || '',
        google_login_client_secret: config.ac_api_connection_data_json?.google_login_client_secret || '',
        google_login_redirect_uri: config.ac_api_connection_data_json?.google_login_redirect_uri || '',
      });
  }, [config]);

  return (
    <BaseApiConfig
      config={extendedConfig}
      onChange={onChange}
      additionalValidationSchema={additionalValidationSchema}
      showCommonFields={{ name: true, type: true, channel: false }}
      initialValues={initialValues}
    >
      {({ formik, handleFieldChange }) => (
        <>
          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Client ID"
              id="google_login_client_id"
              name="google_login_client_id"
              required
              value={formik.values.google_login_client_id || ''}
              onChange={(e) => handleFieldChange('google_login_client_id', e.target.value)}
              error={formik.touched.google_login_client_id && Boolean(formik.errors.google_login_client_id)}
              helperText={formik.touched.google_login_client_id && formik.errors.google_login_client_id}
              placeholder="Enter Google OAuth Client ID"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Client Secret"
              id="google_login_client_secret"
              name="google_login_client_secret"
              required
              type="password"
              value={formik.values.google_login_client_secret || ''}
              onChange={(e) => handleFieldChange('google_login_client_secret', e.target.value)}
              error={formik.touched.google_login_client_secret && Boolean(formik.errors.google_login_client_secret)}
              helperText={formik.touched.google_login_client_secret && formik.errors.google_login_client_secret}
              placeholder="Enter Google OAuth Client Secret"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Redirect URI"
              id="google_login_redirect_uri"
              name="google_login_redirect_uri"
              required
              type="url"
              value={formik.values.google_login_redirect_uri || ''}
              onChange={(e) => handleFieldChange('google_login_redirect_uri', e.target.value)}
              error={formik.touched.google_login_redirect_uri && Boolean(formik.errors.google_login_redirect_uri)}
              helperText={formik.touched.google_login_redirect_uri && formik.errors.google_login_redirect_uri}
              placeholder="https://yourapp.com/auth/google/callback"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

GoogleLoginApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    google_login_client_id: PropTypes.string,
    google_login_client_secret: PropTypes.string,
    google_login_redirect_uri: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default GoogleLoginApiConfig; 
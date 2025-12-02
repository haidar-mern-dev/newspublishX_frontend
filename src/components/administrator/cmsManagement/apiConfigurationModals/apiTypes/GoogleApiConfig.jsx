import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput, CustomSelect } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const GoogleApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Google API Client options for dropdown
  const googleApiClientOptions = [
    { value: 'analytics', label: 'Google Analytics' },
    { value: 'adsense', label: 'Google AdSense' },
    { value: 'search', label: 'Google Search Console' },
    { value: 'youtube', label: 'YouTube Data API' },
    { value: 'drive', label: 'Google Drive' },
    { value: 'sheets', label: 'Google Sheets' },
    { value: 'custom', label: 'Custom Google API' },
  ];

  // Additional validation schema for Google specific fields
  const additionalValidationSchema = {
    google_api_client: Yup.object()
      .required('Google API Client is required')
      .nullable(),
    google_client_id_json: Yup.string()
      .required('Client ID JSON is required')
      .min(10, 'Client ID JSON must be at least 10 characters'),
    google_access_token: Yup.string()
      .required('Access Token is required')
      .min(10, 'Access Token must be at least 10 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    google_api_client: config.google_api_client || null,
    google_client_id_json: config.google_client_id_json || '',
    google_access_token: config.google_access_token || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        google_api_client: config.ac_api_connection_data_json?.google_api_client || '',
        google_client_id_json: config.ac_api_connection_data_json?.google_client_id_json || '',
        google_access_token: config.ac_api_connection_data_json?.google_access_token || '',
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
            <CustomSelect
              label="Google API Client"
              name="google_api_client"
              required
              value={formik.values.google_api_client}
              onChange={(e) =>
                handleFieldChange('google_api_client', e.target.value)
              }
              options={googleApiClientOptions}
              placeholder="Select Google API Client"
              error={
                formik.touched.google_api_client &&
                Boolean(formik.errors.google_api_client)
              }
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Access Token"
              id="google_access_token"
              name="google_access_token"
              required
              type="password"
              value={formik.values.google_access_token || ''}
              onChange={(e) =>
                handleFieldChange('google_access_token', e.target.value)
              }
              error={
                formik.touched.google_access_token &&
                Boolean(formik.errors.google_access_token)
              }
              helperText={
                formik.touched.google_access_token &&
                formik.errors.google_access_token
              }
              placeholder="Enter Google Access Token"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Client ID JSON"
              id="google_client_id_json"
              name="google_client_id_json"
              required
              multiline
              rows={3}
              value={formik.values.google_client_id_json || ''}
              onChange={(e) =>
                handleFieldChange('google_client_id_json', e.target.value)
              }
              error={
                formik.touched.google_client_id_json &&
                Boolean(formik.errors.google_client_id_json)
              }
              helperText={
                formik.touched.google_client_id_json &&
                formik.errors.google_client_id_json
              }
              placeholder="Enter Google Client ID JSON"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

GoogleApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    google_api_client: PropTypes.object,
    google_client_id_json: PropTypes.string,
    google_access_token: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default GoogleApiConfig; 
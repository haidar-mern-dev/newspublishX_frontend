import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const UnsplashApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for Unsplash specific fields
  const additionalValidationSchema = {
    unsplash_api_url: Yup.string()
      .required('API URL is required')
      .url('Must be a valid URL')
      .matches(/^https:\/\/api\.unsplash\.com/, 'URL must be from api.unsplash.com domain'),
    unsplash_api_access_key: Yup.string()
      .required('API Key is required')
      .min(20, 'API Key must be at least 20 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    unsplash_api_url: config.unsplash_api_url || '',
    unsplash_api_access_key: config.unsplash_api_access_key || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        unsplash_api_url: config.ac_api_connection_data_json?.unsplash_api_url || '',
        unsplash_api_access_key: config.ac_api_connection_data_json?.unsplash_api_access_key || '',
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
              id="unsplash_api_url"
              name="unsplash_api_url"
              required
              value={formik.values.unsplash_api_url || ''}
              onChange={(e) => handleFieldChange('unsplash_api_url', e.target.value)}
              error={formik.touched.unsplash_api_url && Boolean(formik.errors.unsplash_api_url)}
              helperText={formik.touched.unsplash_api_url && formik.errors.unsplash_api_url}
              placeholder="https://api.unsplash.com"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="API Key"
              id="unsplash_api_access_key"
              name="unsplash_api_access_key"
              required
              type="password"
              value={formik.values.unsplash_api_access_key || ''}
              onChange={(e) => handleFieldChange('unsplash_api_access_key', e.target.value)}
              error={formik.touched.unsplash_api_access_key && Boolean(formik.errors.unsplash_api_access_key)}
              helperText={formik.touched.unsplash_api_access_key && formik.errors.unsplash_api_access_key}
              placeholder="Enter Unsplash API Key"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

UnsplashApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    unsplash_api_url: PropTypes.string,
    unsplash_api_access_key: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default UnsplashApiConfig; 
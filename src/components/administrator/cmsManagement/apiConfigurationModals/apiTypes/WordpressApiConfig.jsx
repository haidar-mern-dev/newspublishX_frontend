import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const WordpressApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for WordPress specific fields
  const additionalValidationSchema = {
    wordpress_api_url: Yup.string()
      .url('Please enter a valid URL')
      .required('WP API URL is required'),
    wordpress_app_key: Yup.string()
      .required('App Key is required')
      .min(10, 'App Key must be at least 10 characters'),
    wordpress_app_secret: Yup.string()
      .required('App Secret is required')
      .min(10, 'App Secret must be at least 10 characters'),
    wordpress_oauth_token: Yup.string()
      .required('OAuth Token is required')
      .min(10, 'OAuth Token must be at least 10 characters'),
    wordpress_oauth_token_secret: Yup.string()
      .required('OAuth Token Secret is required')
      .min(10, 'OAuth Token Secret must be at least 10 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    wordpress_api_url: config.wordpress_api_url || '',
    wordpress_app_key: config.wordpress_app_key || '',
    wordpress_app_secret: config.wordpress_app_secret || '',
    wordpress_oauth_token: config.wordpress_oauth_token || '',
    wordpress_oauth_token_secret: config.wordpress_oauth_token_secret || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        wordpress_api_url: config.ac_api_connection_data_json?.wordpress_api_url || '',
        wordpress_app_key: config.ac_api_connection_data_json?.wordpress_app_key || '',
        wordpress_app_secret: config.ac_api_connection_data_json?.wordpress_app_secret || '',
        wordpress_oauth_token: config.ac_api_connection_data_json?.wordpress_oauth_token || '',
        wordpress_oauth_token_secret: config.ac_api_connection_data_json?.wordpress_oauth_token_secret || '',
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
              label="WP API URL"
              id="wordpress_api_url"
              name="wordpress_api_url"
              required
              value={formik.values.wordpress_api_url || ''}
              onChange={(e) => handleFieldChange('wordpress_api_url', e.target.value)}
              error={formik.touched.wordpress_api_url && Boolean(formik.errors.wordpress_api_url)}
              helperText={formik.touched.wordpress_api_url && formik.errors.wordpress_api_url}
              placeholder="https://your-wordpress-site.com/wp-json/wp/v2"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="App Key"
              id="wordpress_app_key"
              name="wordpress_app_key"
              required
              value={formik.values.wordpress_app_key || ''}
              onChange={(e) => handleFieldChange('wordpress_app_key', e.target.value)}
              error={formik.touched.wordpress_app_key && Boolean(formik.errors.wordpress_app_key)}
              helperText={formik.touched.wordpress_app_key && formik.errors.wordpress_app_key}
              placeholder="Enter WordPress App Key"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="App Secret"
              id="wordpress_app_secret"
              name="wordpress_app_secret"
              required
              type="password"
              value={formik.values.wordpress_app_secret || ''}
              onChange={(e) => handleFieldChange('wordpress_app_secret', e.target.value)}
              error={formik.touched.wordpress_app_secret && Boolean(formik.errors.wordpress_app_secret)}
              helperText={formik.touched.wordpress_app_secret && formik.errors.wordpress_app_secret}
              placeholder="Enter WordPress App Secret"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="OAuth Token"
              id="wordpress_oauth_token"
              name="wordpress_oauth_token"
              required
              type="password"
              value={formik.values.wordpress_oauth_token || ''}
              onChange={(e) => handleFieldChange('wordpress_oauth_token', e.target.value)}
              error={formik.touched.wordpress_oauth_token && Boolean(formik.errors.wordpress_oauth_token)}
              helperText={formik.touched.wordpress_oauth_token && formik.errors.wordpress_oauth_token}
              placeholder="Enter OAuth Token"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="OAuth Token Secret"
              id="wordpress_oauth_token_secret"
              name="wordpress_oauth_token_secret"
              required
              type="password"
              value={formik.values.wordpress_oauth_token_secret || ''}
              onChange={(e) => handleFieldChange('wordpress_oauth_token_secret', e.target.value)}
              error={formik.touched.wordpress_oauth_token_secret && Boolean(formik.errors.wordpress_oauth_token_secret)}
              helperText={formik.touched.wordpress_oauth_token_secret && formik.errors.wordpress_oauth_token_secret}
              placeholder="Enter OAuth Token Secret"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

WordpressApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    wordpress_api_url: PropTypes.string,
    wordpress_app_key: PropTypes.string,
    wordpress_app_secret: PropTypes.string,
    wordpress_oauth_token: PropTypes.string,
    wordpress_oauth_token_secret: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default WordpressApiConfig; 
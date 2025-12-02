import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const TwitterApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for Twitter specific fields
  const additionalValidationSchema = {
    twitter_consumer_key: Yup.string()
      .required('Consumer Key is required')
      .min(10, 'Consumer Key must be at least 10 characters'),
    twitter_consumer_secret: Yup.string()
      .required('Consumer Secret is required')
      .min(10, 'Consumer Secret must be at least 10 characters'),
    twitter_oauth_token: Yup.string()
      .required('OAuth Token is required')
      .min(10, 'OAuth Token must be at least 10 characters'),
    twitter_oauth_token_secret: Yup.string()
      .required('OAuth Token Secret is required')
      .min(10, 'OAuth Token Secret must be at least 10 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    twitter_consumer_key: config.twitter_consumer_key || '',
    twitter_consumer_secret: config.twitter_consumer_secret || '',
    twitter_oauth_token: config.twitter_oauth_token || '',
    twitter_oauth_token_secret: config.twitter_oauth_token_secret || '',
  };

  useEffect(() => {
    if (config)
    setInitialValues({
      twitter_consumer_key: config.ac_api_connection_data_json?.twitter_consumer_key || '',
      twitter_consumer_secret: config.ac_api_connection_data_json?.twitter_consumer_secret || '',
      twitter_oauth_token: config.ac_api_connection_data_json?.twitter_oauth_token || '',
      twitter_oauth_token_secret: config.ac_api_connection_data_json?.twitter_oauth_token_secret || '',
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
              label="Consumer Key"
              id="twitter_consumer_key"
              name="twitter_consumer_key"
              required
              value={formik.values.twitter_consumer_key || ''}
              onChange={(e) => handleFieldChange('twitter_consumer_key', e.target.value)}
              error={formik.touched.twitter_consumer_key && Boolean(formik.errors.twitter_consumer_key)}
              helperText={formik.touched.twitter_consumer_key && formik.errors.twitter_consumer_key}
              placeholder="Enter consumer key"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Consumer Secret"
              id="twitter_consumer_secret"
              name="twitter_consumer_secret"
              required
              type="password"
              value={formik.values.twitter_consumer_secret || ''}
              onChange={(e) => handleFieldChange('twitter_consumer_secret', e.target.value)}
              error={formik.touched.twitter_consumer_secret && Boolean(formik.errors.twitter_consumer_secret)}
              helperText={formik.touched.twitter_consumer_secret && formik.errors.twitter_consumer_secret}
              placeholder="Enter consumer secret"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="OAuth Token"
              id="twitter_oauth_token"
              name="twitter_oauth_token"
              required
              value={formik.values.twitter_oauth_token || ''}
              onChange={(e) => handleFieldChange('twitter_oauth_token', e.target.value)}
              error={formik.touched.twitter_oauth_token && Boolean(formik.errors.twitter_oauth_token)}
              helperText={formik.touched.twitter_oauth_token && formik.errors.twitter_oauth_token}
              placeholder="Enter OAuth token"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="OAuth Token Secret"
              id="twitter_oauth_token_secret"
              name="twitter_oauth_token_secret"
              required
              type="password"
              value={formik.values.twitter_oauth_token_secret || ''}
              onChange={(e) => handleFieldChange('twitter_oauth_token_secret', e.target.value)}
              error={formik.touched.twitter_oauth_token_secret && Boolean(formik.errors.twitter_oauth_token_secret)}
              helperText={formik.touched.twitter_oauth_token_secret && formik.errors.twitter_oauth_token_secret}
              placeholder="Enter OAuth token secret"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

TwitterApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    twitter_consumer_key: PropTypes.string,
    twitter_consumer_secret: PropTypes.string,
    twitter_oauth_token: PropTypes.string,
    twitter_oauth_token_secret: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default TwitterApiConfig; 
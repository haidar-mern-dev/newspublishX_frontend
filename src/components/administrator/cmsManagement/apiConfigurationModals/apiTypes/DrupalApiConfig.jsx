import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const DrupalApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for Drupal specific fields
  const additionalValidationSchema = {
    drupal_api_url: Yup.string()
      .required('Drupal API URL is required')
      .url('Please enter a valid URL'),
    drupal_username: Yup.string()
      .required('Drupal Username is required')
      .min(3, 'Username must be at least 3 characters'),
    drupal_password: Yup.string()
      .required('Drupal Password is required')
      .min(6, 'Password must be at least 6 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    drupal_api_url: config.drupal_api_url || '',
    drupal_username: config.drupal_username || '',
    drupal_password: config.drupal_password || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        drupal_api_url: config.ac_api_connection_data_json?.drupal_api_url || '',
        drupal_username: config.ac_api_connection_data_json?.drupal_username || '',
        drupal_password: config.ac_api_connection_data_json?.drupal_password || '',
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
              label="Drupal API URL"
              id="drupal_api_url"
              name="drupal_api_url"
              required
              type="url"
              value={formik.values.drupal_api_url || ''}
              onChange={(e) => handleFieldChange('drupal_api_url', e.target.value)}
              error={formik.touched.drupal_api_url && Boolean(formik.errors.drupal_api_url)}
              helperText={formik.touched.drupal_api_url && formik.errors.drupal_api_url}
              placeholder="https://your-drupal-site.com/api"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Drupal Username"
              id="drupal_username"
              name="drupal_username"
              required
              value={formik.values.drupal_username || ''}
              onChange={(e) => handleFieldChange('drupal_username', e.target.value)}
              error={formik.touched.drupal_username && Boolean(formik.errors.drupal_username)}
              helperText={formik.touched.drupal_username && formik.errors.drupal_username}
              placeholder="Enter Drupal username"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Drupal Password"
              id="drupal_password"
              name="drupal_password"
              required
              type="password"
              value={formik.values.drupal_password || ''}
              onChange={(e) => handleFieldChange('drupal_password', e.target.value)}
              error={formik.touched.drupal_password && Boolean(formik.errors.drupal_password)}
              helperText={formik.touched.drupal_password && formik.errors.drupal_password}
              placeholder="Enter Drupal password"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

DrupalApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    drupal_api_url: PropTypes.string,
    drupal_username: PropTypes.string,
    drupal_password: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default DrupalApiConfig; 
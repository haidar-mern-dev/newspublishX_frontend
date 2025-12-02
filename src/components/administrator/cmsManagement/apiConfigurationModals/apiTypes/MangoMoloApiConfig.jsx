import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput, CustomSelect } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const MangoMoloApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Subscription code options for dropdown
  const subscriptionCodeOptions = [
    { value: 'basic', label: 'Basic' },
    { value: 'premium', label: 'Premium' },
    { value: 'enterprise', label: 'Enterprise' },
    { value: 'custom', label: 'Custom' },
  ];

  // Additional validation schema for MangoMolo specific fields
  const additionalValidationSchema = {
    mangomolo_url: Yup.string()
      .required('URL is required')
      .url('Must be a valid URL'),
    mangomolo_username: Yup.string()
      .required('Username is required')
      .min(3, 'Username must be at least 3 characters'),
    mangomolo_password: Yup.string()
      .required('Password is required')
      .min(6, 'Password must be at least 6 characters'),
    mangomolo_subscription_code: Yup.object()
      .required('Subscription Code is required')
      .nullable(),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    mangomolo_url: config.mangomolo_url || '',
    mangomolo_username: config.mangomolo_username || '',
    mangomolo_password: config.mangomolo_password || '',
    mangomolo_subscription_code: config.mangomolo_subscription_code || null,
  };


  useEffect(() => {
    if (config)
      setInitialValues({
        mangomolo_url: config.ac_api_connection_data_json?.mangomolo_url || '',
        mangomolo_username: config.ac_api_connection_data_json?.mangomolo_username || '',
        mangomolo_password: config.ac_api_connection_data_json?.mangomolo_password || '',
        mangomolo_subscription_code: config.ac_api_connection_data_json?.mangomolo_subscription_code || null,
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
              label="URL"
              id="mangomolo_url"
              name="mangomolo_url"
              required
              value={formik.values.mangomolo_url || ''}
              onChange={(e) => handleFieldChange('mangomolo_url', e.target.value)}
              error={formik.touched.mangomolo_url && Boolean(formik.errors.mangomolo_url)}
              helperText={formik.touched.mangomolo_url && formik.errors.mangomolo_url}
              placeholder="Enter MangoMolo URL"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Username"
              id="mangomolo_username"
              name="mangomolo_username"
              required
              value={formik.values.mangomolo_username || ''}
              onChange={(e) => handleFieldChange('mangomolo_username', e.target.value)}
              error={formik.touched.mangomolo_username && Boolean(formik.errors.mangomolo_username)}
              helperText={formik.touched.mangomolo_username && formik.errors.mangomolo_username}
              placeholder="Enter MangoMolo Username"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Password"
              id="mangomolo_password"
              name="mangomolo_password"
              required
              type="password"
              value={formik.values.mangomolo_password || ''}
              onChange={(e) => handleFieldChange('mangomolo_password', e.target.value)}
              error={formik.touched.mangomolo_password && Boolean(formik.errors.mangomolo_password)}
              helperText={formik.touched.mangomolo_password && formik.errors.mangomolo_password}
              placeholder="Enter MangoMolo Password"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomSelect
              label="Subscription Code"
              name="mangomolo_subscription_code"
              required
              value={formik.values.mangomolo_subscription_code}
              onChange={(e) => handleFieldChange('mangomolo_subscription_code', e.target.value)}
              options={subscriptionCodeOptions}
              placeholder="Select Subscription Code"
              error={formik.touched.mangomolo_subscription_code && Boolean(formik.errors.mangomolo_subscription_code)}
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

MangoMoloApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    mangomolo_url: PropTypes.string,
    mangomolo_username: PropTypes.string,
    mangomolo_password: PropTypes.string,
    mangomolo_subscription_code: PropTypes.object,
  }),
  onChange: PropTypes.func.isRequired,
};

export default MangoMoloApiConfig; 
import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const VodApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for VOD specific fields
  const additionalValidationSchema = {
    vod_url: Yup.string()
      .required('VOD URL is required')
      .url('Please enter a valid URL'),
    vod_username: Yup.string()
      .required('VOD Username is required')
      .min(3, 'Username must be at least 3 characters'),
    vod_password: Yup.string()
      .required('VOD Password is required')
      .min(6, 'Password must be at least 6 characters'),
    access_token: Yup.string()
      .min(10, 'Access Token must be at least 10 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    vod_url: config.vod_url || '',
    vod_username: config.vod_username || '',
    vod_password: config.vod_password || '',
    access_token: config.access_token || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        vod_url: config.ac_api_connection_data_json?.vod_url || '',
        vod_username: config.ac_api_connection_data_json?.vod_username || '',
        vod_password: config.ac_api_connection_data_json?.vod_password || '',
        access_token: config.ac_api_connection_data_json?.access_token || '',
      });
  }, [config]);

  // VOD might not need channel field, so we exclude it
  const showCommonFields = {
    name: true,
    type: true,
    channel: true,
  };

  return (
    <BaseApiConfig
      config={extendedConfig}
      onChange={onChange}
      additionalValidationSchema={additionalValidationSchema}
      showCommonFields={showCommonFields}
      initialValues={initialValues}
    >
      {({ formik, handleFieldChange }) => (
        <>
          <Grid item xs={12} sm={6}>
            <CustomInput
              label="VOD URL"
              id="vod_url"
              name="vod_url"
              required
              type="url"
              value={formik.values.vod_url || ''}
              onChange={(e) => handleFieldChange('vod_url', e.target.value)}
              error={formik.touched.vod_url && Boolean(formik.errors.vod_url)}
              helperText={formik.touched.vod_url && formik.errors.vod_url}
              placeholder="https://vod.example.com"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="VOD Username"
              id="vod_username"
              name="vod_username"
              required
              value={formik.values.vod_username || ''}
              onChange={(e) => handleFieldChange('vod_username', e.target.value)}
              error={formik.touched.vod_username && Boolean(formik.errors.vod_username)}
              helperText={formik.touched.vod_username && formik.errors.vod_username}
              placeholder="Enter VOD username"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="VOD Password"
              id="vod_password"
              name="vod_password"
              required
              type="password"
              value={formik.values.vod_password || ''}
              onChange={(e) => handleFieldChange('vod_password', e.target.value)}
              error={formik.touched.vod_password && Boolean(formik.errors.vod_password)}
              helperText={formik.touched.vod_password && formik.errors.vod_password}
              placeholder="Enter VOD password"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Access Token"
              id="access_token"
              name="access_token"
              type="password"
              value={formik.values.access_token || ''}
              onChange={(e) => handleFieldChange('access_token', e.target.value)}
              error={formik.touched.access_token && Boolean(formik.errors.access_token)}
              helperText={formik.touched.access_token && formik.errors.access_token}
              placeholder="Enter access token (optional)"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

VodApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    // Note: no ac_publication_id since channel is not used
    vod_url: PropTypes.string,
    vod_username: PropTypes.string,
    vod_password: PropTypes.string,
    access_token: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default VodApiConfig; 
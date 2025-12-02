import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput, CustomSelect } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const VodManagerApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Service options for dropdown
  const serviceOptions = [
    { value: 'youtube', label: 'YouTube' },
    { value: 'vimeo', label: 'Vimeo' },
    { value: 'dailymotion', label: 'Dailymotion' },
    { value: 'brightcove', label: 'Brightcove' },
    { value: 'jwplayer', label: 'JW Player' },
    { value: 'custom', label: 'Custom VOD Service' },
  ];

  // Additional validation schema for VOD Manager specific fields
  const additionalValidationSchema = {
    vod_manager_provider: Yup.object()
      .required('Service is required')
      .nullable(),
    vod_manager_site_id: Yup.string()
      .required('Site ID is required')
      .min(3, 'Site ID must be at least 3 characters'),
    vod_manager_token: Yup.string()
      .required('Access Token is required')
      .min(10, 'Access Token must be at least 10 characters'),
    vod_manager_username: Yup.string()
      .required('Username is required')
      .min(3, 'Username must be at least 3 characters'),
    vod_manager_password: Yup.string()
      .required('Password is required')
      .min(6, 'Password must be at least 6 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    vod_manager_provider: config.vod_manager_provider || null,
    vod_manager_site_id: config.vod_manager_site_id || '',
    vod_manager_token: config.vod_manager_token || '',
    vod_manager_username: config.vod_manager_username || '',
    vod_manager_password: config.vod_manager_password || '',
  };

  useEffect(() => {

    if (config)
      setInitialValues({
        vod_manager_provider: config.ac_api_connection_data_json?.vod_manager_provider || null,
        vod_manager_site_id: config.ac_api_connection_data_json?.vod_manager_site_id || '',
        vod_manager_token: config.ac_api_connection_data_json?.vod_manager_token || '',
        vod_manager_username: config.ac_api_connection_data_json?.vod_manager_username || '',
        vod_manager_password: config.ac_api_connection_data_json?.vod_manager_password || '',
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
              label="Service"
              name="vod_manager_provider"
              required
              value={formik.values.vod_manager_provider}
              onChange={(e) => handleFieldChange('vod_manager_provider', e.target.value)}
              options={serviceOptions}
              placeholder="Select VOD Service"
              error={formik.touched.vod_manager_provider && Boolean(formik.errors.vod_manager_provider)}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Site ID"
              id="vod_manager_site_id"
              name="vod_manager_site_id"
              required
              value={formik.values.vod_manager_site_id || ''}
              onChange={(e) => handleFieldChange('vod_manager_site_id', e.target.value)}
              error={formik.touched.vod_manager_site_id && Boolean(formik.errors.vod_manager_site_id)}
              helperText={formik.touched.vod_manager_site_id && formik.errors.vod_manager_site_id}
              placeholder="Enter Site ID"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Access Token"
              id="vod_manager_token"
              name="vod_manager_token"
              required
              type="password"
              value={formik.values.vod_manager_token || ''}
              onChange={(e) => handleFieldChange('vod_manager_token', e.target.value)}
              error={formik.touched.vod_manager_token && Boolean(formik.errors.vod_manager_token)}
              helperText={formik.touched.vod_manager_token && formik.errors.vod_manager_token}
              placeholder="Enter Access Token"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Username"
              id="vod_manager_username"
              name="vod_manager_username"
              required
              value={formik.values.vod_manager_username || ''}
              onChange={(e) => handleFieldChange('vod_manager_username', e.target.value)}
              error={formik.touched.vod_manager_username && Boolean(formik.errors.vod_manager_username)}
              helperText={formik.touched.vod_manager_username && formik.errors.vod_manager_username}
              placeholder="Enter Username"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Password"
              id="vod_manager_password"
              name="vod_manager_password"
              required
              type="password"
              value={formik.values.vod_manager_password || ''}
              onChange={(e) => handleFieldChange('vod_manager_password', e.target.value)}
              error={formik.touched.vod_manager_password && Boolean(formik.errors.vod_manager_password)}
              helperText={formik.touched.vod_manager_password && formik.errors.vod_manager_password}
              placeholder="Enter Password"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

VodManagerApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    vod_manager_provider: PropTypes.object,
    vod_manager_site_id: PropTypes.string,
    vod_manager_token: PropTypes.string,
    vod_manager_username: PropTypes.string,
    vod_manager_password: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default VodManagerApiConfig; 
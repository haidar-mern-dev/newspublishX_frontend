import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const FacebookApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});

  // Additional validation schema for Facebook specific fields
  const additionalValidationSchema = {
    facebook_app_id: Yup.string()
      .required('APP ID is required')
      .min(10, 'APP ID must be at least 10 characters'),
    facebook_app_secret: Yup.string()
      .required('APP Secret is required')
      .min(10, 'APP Secret must be at least 10 characters'),
    facebook_access_token: Yup.string()
      .required('Page Access Token is required')
      .min(10, 'Page Access Token must be at least 10 characters'),
    facebook_page_id: Yup.string()
      .required('Page ID is required')
      .min(5, 'Page ID must be at least 5 characters'),
    facebook_graph_api_version: Yup.string()
      .required('Graph API Version is required')
      .matches(/^v\d+\.\d+$/, 'Graph API Version must be in format v0.0 (e.g., v18.0)'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    facebook_app_id: config.facebook_app_id || '',
    facebook_app_secret: config.facebook_app_secret || '',
    facebook_access_token: config.facebook_access_token || '',
    facebook_page_id: config.facebook_page_id || '',
    facebook_graph_api_version: config.facebook_graph_api_version || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        facebook_app_id: config.ac_api_connection_data_json?.facebook_app_id || '',
        facebook_app_secret: config.ac_api_connection_data_json?.facebook_app_secret || '',
        facebook_access_token: config.ac_api_connection_data_json?.facebook_access_token || '',
        facebook_page_id: config.ac_api_connection_data_json?.facebook_page_id || '',
        facebook_graph_api_version: config.ac_api_connection_data_json?.facebook_graph_api_version || '',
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
              label="APP ID"
              id="facebook_app_id"
              name="facebook_app_id"
              required
              value={formik.values.facebook_app_id || ''}
              onChange={(e) => handleFieldChange('facebook_app_id', e.target.value)}
              error={formik.touched.facebook_app_id && Boolean(formik.errors.facebook_app_id)}
              helperText={formik.touched.facebook_app_id && formik.errors.facebook_app_id}
              placeholder="Enter Facebook APP ID"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="APP Secret"
              id="facebook_app_secret"
              name="facebook_app_secret"
              required
              type="password"
              value={formik.values.facebook_app_secret || ''}
              onChange={(e) => handleFieldChange('facebook_app_secret', e.target.value)}
              error={formik.touched.facebook_app_secret && Boolean(formik.errors.facebook_app_secret)}
              helperText={formik.touched.facebook_app_secret && formik.errors.facebook_app_secret}
              placeholder="Enter Facebook APP Secret"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Page Access Token"
              id="facebook_access_token"
              name="facebook_access_token"
              required
              type="password"
              value={formik.values.facebook_access_token || ''}
              onChange={(e) => handleFieldChange('facebook_access_token', e.target.value)}
              error={formik.touched.facebook_access_token && Boolean(formik.errors.facebook_access_token)}
              helperText={formik.touched.facebook_access_token && formik.errors.facebook_access_token}
              placeholder="Enter Page Access Token"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Page ID"
              id="facebook_page_id"
              name="facebook_page_id"
              required
              value={formik.values.facebook_page_id || ''}
              onChange={(e) => handleFieldChange('facebook_page_id', e.target.value)}
              error={formik.touched.facebook_page_id && Boolean(formik.errors.facebook_page_id)}
              helperText={formik.touched.facebook_page_id && formik.errors.facebook_page_id}
              placeholder="Enter Facebook Page ID"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Graph API Version"
              id="facebook_graph_api_version"
              name="facebook_graph_api_version"
              required
              value={formik.values.facebook_graph_api_version || ''}
              onChange={(e) => handleFieldChange('facebook_graph_api_version', e.target.value)}
              error={formik.touched.facebook_graph_api_version && Boolean(formik.errors.facebook_graph_api_version)}
              helperText={formik.touched.facebook_graph_api_version && formik.errors.facebook_graph_api_version}
              placeholder="v18.0"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

FacebookApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    facebook_app_id: PropTypes.string,
    facebook_app_secret: PropTypes.string,
    facebook_access_token: PropTypes.string,
    facebook_page_id: PropTypes.string,
    facebook_graph_api_version: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default FacebookApiConfig;

import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const AdfsApiConfig = ({ config = {}, onChange }) => {
  // Additional validation schema for ADFS specific fields
  const [initialValues, setInitialValues] = useState({});

  const additionalValidationSchema = {
    adfs_login_url: Yup.string()
      .required('ADFS Login URL is required')
      .url('Please enter a valid URL'),
    adfs_client_id: Yup.string()
      .required('Client ID is required')
      .min(10, 'Client ID must be at least 10 characters'),
    adfs_tenant_id: Yup.string()
      .required('Tenant ID is required')
      .min(10, 'Tenant ID must be at least 10 characters'),
    adfs_registration_key: Yup.string()
      .required('Registration Key is required')
      .min(10, 'Registration Key must be at least 10 characters'),
    ADFS_API_URL: Yup.string()
      .required('ADFS API URL is required')
      .url('Please enter a valid URL'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    adfs_login_url: config.adfs_login_url || '',
    adfs_client_id: config.adfs_client_id || '',
    adfs_tenant_id: config.adfs_tenant_id || '',
    adfs_registration_key: config.adfs_registration_key || '',
    ADFS_API_URL: config.ADFS_API_URL || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        adfs_login_url: config.ac_api_connection_data_json?.adfs_login_url || '',
        adfs_client_id: config.ac_api_connection_data_json?.adfs_client_id || '',
        adfs_tenant_id: config.ac_api_connection_data_json?.adfs_tenant_id || '',
        adfs_registration_key: config.ac_api_connection_data_json?.adfs_registration_key || '',
        ADFS_API_URL: config.ac_api_connection_data_json?.adfs_api_url || '',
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
              label="ADFS Login URL"
              id="adfs_login_url"
              name="adfs_login_url"
              required
              type="url"
              value={formik.values.adfs_login_url || ''}
              onChange={(e) => handleFieldChange('adfs_login_url', e.target.value)}
              error={formik.touched.adfs_login_url && Boolean(formik.errors.adfs_login_url)}
              helperText={formik.touched.adfs_login_url && formik.errors.adfs_login_url}
              placeholder="https://adfs.example.com/adfs/ls"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Client ID"
              id="adfs_client_id"
              name="adfs_client_id"
              required
              value={formik.values.adfs_client_id || ''}
              onChange={(e) => handleFieldChange('adfs_client_id', e.target.value)}
              error={formik.touched.adfs_client_id && Boolean(formik.errors.adfs_client_id)}
              helperText={formik.touched.adfs_client_id && formik.errors.adfs_client_id}
              placeholder="Enter ADFS Client ID"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Tenant ID"
              id="adfs_tenant_id"
              name="adfs_tenant_id"
              required
              value={formik.values.adfs_tenant_id || ''}
              onChange={(e) => handleFieldChange('adfs_tenant_id', e.target.value)}
              error={formik.touched.adfs_tenant_id && Boolean(formik.errors.adfs_tenant_id)}
              helperText={formik.touched.adfs_tenant_id && formik.errors.adfs_tenant_id}
              placeholder="Enter ADFS Tenant ID"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Registration Key"
              id="adfs_registration_key"
              name="adfs_registration_key"
              required
              type="password"
              value={formik.values.adfs_registration_key || ''}
              onChange={(e) => handleFieldChange('adfs_registration_key', e.target.value)}
              error={formik.touched.adfs_registration_key && Boolean(formik.errors.adfs_registration_key)}
              helperText={formik.touched.adfs_registration_key && formik.errors.adfs_registration_key}
              placeholder="Enter Registration Key"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="ADFS API URL"
              id="ADFS_API_URL"
              name="ADFS_API_URL"
              required
              type="url"
              value={formik.values.ADFS_API_URL || ''}
              onChange={(e) => handleFieldChange('ADFS_API_URL', e.target.value)}
              error={formik.touched.ADFS_API_URL && Boolean(formik.errors.ADFS_API_URL)}
              helperText={formik.touched.ADFS_API_URL && formik.errors.ADFS_API_URL}
              placeholder="https://adfs.example.com/adfs/oauth2"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

AdfsApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    adfs_login_url: PropTypes.string,
    adfs_client_id: PropTypes.string,
    adfs_tenant_id: PropTypes.string,
    adfs_registration_key: PropTypes.string,
    ADFS_API_URL: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default AdfsApiConfig; 
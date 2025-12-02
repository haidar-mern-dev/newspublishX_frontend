import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const AemApiConfig = ({ config = {}, onChange }) => {
  // Additional validation schema for AEM specific fields
  const [initialValues, setInitialValues] = useState({});

  const additionalValidationSchema = {
    aem_api_url: Yup.string()
      .required('AEM API URL is required')
      .url('Please enter a valid URL'),
    aem_username: Yup.string()
      .required('AEM Username is required')
      .min(3, 'Username must be at least 3 characters'),
    aem_password: Yup.string()
      .required('AEM Password is required')
      .min(6, 'Password must be at least 6 characters'),
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        aem_api_url: config.ac_api_connection_data_json?.aem_api_url || '',
        aem_username: config.ac_api_connection_data_json?.aem_username || '',
        aem_password: config.ac_api_connection_data_json?.aem_password || '',
      });
  }, [config]);

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    aem_api_url: config.aem_api_url || '',
    aem_username: config.aem_username || '',
    aem_password: config.aem_password || '',
  };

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
              label="AEM API URL"
              id="aem_api_url"
              name="aem_api_url"
              required
              type="url"
              value={formik.values.aem_api_url || ''}
              onChange={(e) => handleFieldChange('aem_api_url', e.target.value)}
              error={formik.touched.aem_api_url && Boolean(formik.errors.aem_api_url)}
              helperText={formik.touched.aem_api_url && formik.errors.aem_api_url}
              placeholder="https://your-aem-instance.com/api"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="AEM Username"
              id="aem_username"
              name="aem_username"
              required
              value={formik.values.aem_username || ''}
              onChange={(e) => handleFieldChange('aem_username', e.target.value)}
              error={formik.touched.aem_username && Boolean(formik.errors.aem_username)}
              helperText={formik.touched.aem_username && formik.errors.aem_username}
              placeholder="Enter AEM username"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="AEM Password"
              id="aem_password"
              name="aem_password"
              required
              type="password"
              value={formik.values.aem_password || ''}
              onChange={(e) => handleFieldChange('aem_password', e.target.value)}
              error={formik.touched.aem_password && Boolean(formik.errors.aem_password)}
              helperText={formik.touched.aem_password && formik.errors.aem_password}
              placeholder="Enter AEM password"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

AemApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    aem_api_url: PropTypes.string,
    aem_username: PropTypes.string,
    aem_password: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default AemApiConfig; 
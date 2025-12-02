import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const JwpApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for JWP specific fields
  const additionalValidationSchema = {
    JWP_site_key: Yup.string()
      .required('JWP Site Key is required')
      .min(10, 'JWP Site Key must be at least 10 characters'),
    JWP_site_token: Yup.string()
      .required('JWP Site Token is required')
      .min(10, 'JWP Site Token must be at least 10 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    JWP_site_key: config.JWP_site_key || '',
    JWP_site_token: config.JWP_site_token || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        JWP_site_key: config.ac_api_connection_data_json?.jwp_site_key || '',
        JWP_site_token: config.ac_api_connection_data_json?.jwp_site_token || '',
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
              label="JWP Site Key"
              id="JWP_site_key"
              name="JWP_site_key"
              required
              value={formik.values.JWP_site_key || ''}
              onChange={(e) => handleFieldChange('JWP_site_key', e.target.value)}
              error={formik.touched.JWP_site_key && Boolean(formik.errors.JWP_site_key)}
              helperText={formik.touched.JWP_site_key && formik.errors.JWP_site_key}
              placeholder="Enter JWP site key"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="JWP Site Token"
              id="JWP_site_token"
              name="JWP_site_token"
              required
              type="password"
              value={formik.values.JWP_site_token || ''}
              onChange={(e) => handleFieldChange('JWP_site_token', e.target.value)}
              error={formik.touched.JWP_site_token && Boolean(formik.errors.JWP_site_token)}
              helperText={formik.touched.JWP_site_token && formik.errors.JWP_site_token}
              placeholder="Enter JWP site token"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

JwpApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    JWP_site_key: PropTypes.string,
    JWP_site_token: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default JwpApiConfig; 
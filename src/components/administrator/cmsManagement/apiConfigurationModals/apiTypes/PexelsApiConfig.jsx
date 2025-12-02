import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const PexelsApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for Pexels specific fields
  const additionalValidationSchema = {
    pexels_api_url: Yup.string()
      .required('API URL is required')
      .url('Must be a valid URL')
      .matches(/^https:\/\/api\.pexels\.com/, 'URL must be from api.pexels.com domain'),
    pexels_api_key: Yup.string()
      .required('API Key is required')
      .min(20, 'API Key must be at least 20 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    pexels_api_url: config.pexels_api_url || '',
    pexels_api_key: config.pexels_api_key || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        pexels_api_url: config.ac_api_connection_data_json?.pexels_api_url || '',
        pexels_api_key: config.ac_api_connection_data_json?.pexels_api_key || '',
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
              label="API URL"
              id="pexels_api_url"
              name="pexels_api_url"
              required
              value={formik.values.pexels_api_url || ''}
              onChange={(e) => handleFieldChange('pexels_api_url', e.target.value)}
              error={formik.touched.pexels_api_url && Boolean(formik.errors.pexels_api_url)}
              helperText={formik.touched.pexels_api_url && formik.errors.pexels_api_url}
              placeholder="https://api.pexels.com"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="API Key"
              id="pexels_api_key"
              name="pexels_api_key"
              required
              type="password"
              value={formik.values.pexels_api_key || ''}
              onChange={(e) => handleFieldChange('pexels_api_key', e.target.value)}
              error={formik.touched.pexels_api_key && Boolean(formik.errors.pexels_api_key)}
              helperText={formik.touched.pexels_api_key && formik.errors.pexels_api_key}
              placeholder="Enter Pexels API Key"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

PexelsApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    pexels_api_url: PropTypes.string,
    pexels_api_key: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default PexelsApiConfig; 
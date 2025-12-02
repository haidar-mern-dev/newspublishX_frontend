import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const PremiumReadApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for PremiumRead specific fields
  const additionalValidationSchema = {
    premium_read_api_url: Yup.string()
      .required('API URL is required')
      .url('Must be a valid URL'),
    premium_read_api_key: Yup.string()
      .required('API Key is required')
      .min(10, 'API Key must be at least 10 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    premium_read_api_url: config.premium_read_api_url || '',
    premium_read_api_key: config.premium_read_api_key || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        premium_read_api_url: config.ac_api_connection_data_json?.premium_read_api_url || '',
        premium_read_api_key: config.ac_api_connection_data_json?.premium_read_api_key || '',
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
              label="API URL"
              id="premium_read_api_url"
              name="premium_read_api_url"
              required
              value={formik.values.premium_read_api_url || ''}
              onChange={(e) => handleFieldChange('premium_read_api_url', e.target.value)}
              error={formik.touched.premium_read_api_url && Boolean(formik.errors.premium_read_api_url)}
              helperText={formik.touched.premium_read_api_url && formik.errors.premium_read_api_url}
              placeholder="Enter PremiumRead API URL"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="API Key"
              id="premium_read_api_key"
              name="premium_read_api_key"
              required
              type="password"
              value={formik.values.premium_read_api_key || ''}
              onChange={(e) => handleFieldChange('premium_read_api_key', e.target.value)}
              error={formik.touched.premium_read_api_key && Boolean(formik.errors.premium_read_api_key)}
              helperText={formik.touched.premium_read_api_key && formik.errors.premium_read_api_key}
              placeholder="Enter PremiumRead API Key"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

PremiumReadApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    premium_read_api_url: PropTypes.string,
    premium_read_api_key: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default PremiumReadApiConfig; 
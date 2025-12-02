import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const CountryCityApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for Country City API specific fields
  const additionalValidationSchema = {
    country_city_api_secret: Yup.string()
      .required('Client Secret is required')
      .min(10, 'Client Secret must be at least 10 characters'),
    country_city_api_url: Yup.string()
      .url('Please enter a valid country_city_api_url'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    country_city_api_secret: config.country_city_api_secret || '',
    country_city_api_url: config.country_city_api_url || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        country_city_api_secret: config.ac_api_connection_data_json?.country_city_api_secret || '',
        country_city_api_url: config.ac_api_connection_data_json?.country_city_api_url || '',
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
              label="URL"
              id="country_city_api_url"
              name="country_city_api_url"
              type="url"
              value={formik.values.country_city_api_url || ''}
              onChange={(e) => handleFieldChange('country_city_api_url', e.target.value)}
              error={formik.touched.country_city_api_url && Boolean(formik.errors.country_city_api_url)}
              helperText={formik.touched.country_city_api_url && formik.errors.country_city_api_url}
              placeholder="https://api.countrycity.com (optional)"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Client Secret"
              id="country_city_api_secret"
              name="country_city_api_secret"
              required
              type="password"
              value={formik.values.country_city_api_secret || ''}
              onChange={(e) => handleFieldChange('country_city_api_secret', e.target.value)}
              error={formik.touched.country_city_api_secret && Boolean(formik.errors.country_city_api_secret)}
              helperText={formik.touched.country_city_api_secret && formik.errors.country_city_api_secret}
              placeholder="Enter client secret"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

CountryCityApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    country_city_api_secret: PropTypes.string,
    country_city_api_url: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default CountryCityApiConfig; 
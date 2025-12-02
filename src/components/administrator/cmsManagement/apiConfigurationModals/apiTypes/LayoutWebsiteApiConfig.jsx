import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const LayoutWebsiteApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for Layout Website API specific fields
  const additionalValidationSchema = {
    CLIENT_SECRET: Yup.string()
      .required('Client Secret is required')
      .min(10, 'Client Secret must be at least 10 characters'),
    URL: Yup.string()
      .url('Please enter a valid URL'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    CLIENT_SECRET: config.CLIENT_SECRET || '',
    URL: config.URL || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        CLIENT_SECRET: config.ac_api_connection_data_json?.client_secret || '',
        URL: config.ac_api_connection_data_json?.url || '',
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
              id="URL"
              name="URL"
              type="url"
              value={formik.values.URL || ''}
              onChange={(e) => handleFieldChange('URL', e.target.value)}
              error={formik.touched.URL && Boolean(formik.errors.URL)}
              helperText={formik.touched.URL && formik.errors.URL}
              placeholder="https://layout.example.com (optional)"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Client Secret"
              id="CLIENT_SECRET"
              name="CLIENT_SECRET"
              required
              type="password"
              value={formik.values.CLIENT_SECRET || ''}
              onChange={(e) => handleFieldChange('CLIENT_SECRET', e.target.value)}
              error={formik.touched.CLIENT_SECRET && Boolean(formik.errors.CLIENT_SECRET)}
              helperText={formik.touched.CLIENT_SECRET && formik.errors.CLIENT_SECRET}
              placeholder="Enter client secret"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

LayoutWebsiteApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    CLIENT_SECRET: PropTypes.string,
    URL: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default LayoutWebsiteApiConfig; 
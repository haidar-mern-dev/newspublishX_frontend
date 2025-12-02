import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const NewspressCmsApiConfig = ({ config = {}, onChange }) => {
  // Additional validation schema for NewsPress CMS specific fields
  const [initialValues, setInitialValues] = useState({});
  const additionalValidationSchema = {
    url: Yup.string()
      .required('URL is required')
      .url('Please enter a valid URL'),
    secretKey: Yup.string()
      .required('Secret Key is required')
      .min(8, 'Secret Key must be at least 8 characters'),
    version: Yup.string()
      .required('Version is required'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    url: config.url || '',
    secretKey: config.secretKey || '',
    version: config.version || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        url: config.ac_api_connection_data_json?.url || '',
        secretKey: config.ac_api_connection_data_json?.secretKey || '',
        version: config.ac_api_connection_data_json?.version || '',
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
              id="url"
              name="url"
              required
              type="url"
              value={formik.values.url || ''}
              onChange={(e) => handleFieldChange('url', e.target.value)}
              error={formik.touched.url && Boolean(formik.errors.url)}
              helperText={formik.touched.url && formik.errors.url}
              placeholder="https://api.example.com"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Secret Key"
              id="secretKey"
              name="secretKey"
              required
              type="password"
              value={formik.values.secretKey || ''}
              onChange={(e) => handleFieldChange('secretKey', e.target.value)}
              error={formik.touched.secretKey && Boolean(formik.errors.secretKey)}
              helperText={formik.touched.secretKey && formik.errors.secretKey}
              placeholder="Enter secret key"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Version"
              id="version"
              name="version"
              required
              value={formik.values.version || ''}
              onChange={(e) => handleFieldChange('version', e.target.value)}
              error={formik.touched.version && Boolean(formik.errors.version)}
              helperText={formik.touched.version && formik.errors.version}
              placeholder="v1.0"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

NewspressCmsApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    url: PropTypes.string,
    secretKey: PropTypes.string,
    version: PropTypes.string
  }),
  onChange: PropTypes.func.isRequired
};

export default NewspressCmsApiConfig; 
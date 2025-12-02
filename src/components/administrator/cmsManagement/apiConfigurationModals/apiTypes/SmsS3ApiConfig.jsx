import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const SmsS3ApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for SMS(S3) specific fields
  const additionalValidationSchema = {
    S3_Name: Yup.string()
      .required('S3 Name is required')
      .min(3, 'S3 Name must be at least 3 characters'),
    S3_zone: Yup.string()
      .required('S3 Zone is required')
      .min(2, 'S3 Zone must be at least 2 characters'),
    S3_key: Yup.string()
      .required('S3 Key is required')
      .min(10, 'S3 Key must be at least 10 characters'),
    S3_secret: Yup.string()
      .required('S3 Secret is required')
      .min(10, 'S3 Secret must be at least 10 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    S3_Name: config.S3_Name || '',
    S3_zone: config.S3_zone || '',
    S3_key: config.S3_key || '',
    S3_secret: config.S3_secret || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        S3_Name: config.ac_api_connection_data_json?.s3_name || '',
        S3_zone: config.ac_api_connection_data_json?.s3_zone || '',
        S3_key: config.ac_api_connection_data_json?.s3_key || '',
        S3_secret: config.ac_api_connection_data_json?.s3_secret || '',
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
              label="S3 Name"
              id="S3_Name"
              name="S3_Name"
              required
              value={formik.values.S3_Name || ''}
              onChange={(e) => handleFieldChange('S3_Name', e.target.value)}
              error={formik.touched.S3_Name && Boolean(formik.errors.S3_Name)}
              helperText={formik.touched.S3_Name && formik.errors.S3_Name}
              placeholder="Enter S3 bucket name"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="S3 Zone"
              id="S3_zone"
              name="S3_zone"
              required
              value={formik.values.S3_zone || ''}
              onChange={(e) => handleFieldChange('S3_zone', e.target.value)}
              error={formik.touched.S3_zone && Boolean(formik.errors.S3_zone)}
              helperText={formik.touched.S3_zone && formik.errors.S3_zone}
              placeholder="us-east-1, eu-west-1, etc."
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="S3 Key"
              id="S3_key"
              name="S3_key"
              required
              value={formik.values.S3_key || ''}
              onChange={(e) => handleFieldChange('S3_key', e.target.value)}
              error={formik.touched.S3_key && Boolean(formik.errors.S3_key)}
              helperText={formik.touched.S3_key && formik.errors.S3_key}
              placeholder="Enter S3 access key ID"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="S3 Secret"
              id="S3_secret"
              name="S3_secret"
              required
              type="password"
              value={formik.values.S3_secret || ''}
              onChange={(e) => handleFieldChange('S3_secret', e.target.value)}
              error={formik.touched.S3_secret && Boolean(formik.errors.S3_secret)}
              helperText={formik.touched.S3_secret && formik.errors.S3_secret}
              placeholder="Enter S3 secret access key"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

SmsS3ApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    S3_Name: PropTypes.string,
    S3_zone: PropTypes.string,
    S3_key: PropTypes.string,
    S3_secret: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default SmsS3ApiConfig; 
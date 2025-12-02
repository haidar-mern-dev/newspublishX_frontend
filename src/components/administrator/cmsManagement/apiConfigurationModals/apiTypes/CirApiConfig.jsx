import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const CirApiConfig = ({ config = {}, onChange }) => {
  // Additional validation schema for CIR specific fields
  const [initialValues, setInitialValues] = useState({});
  const additionalValidationSchema = {
    cir_url: Yup.string()
      .required('URL is required')
      .url('Must be a valid URL'),
    cir_key: Yup.string()
      .required('Key is required')
      .min(5, 'Key must be at least 5 characters'),
    cir_limit: Yup.number()
      .required('Limit is required')
      .min(1, 'Limit must be at least 1')
      .max(1000, 'Limit cannot exceed 1000'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    cir_url: config.ac_api_connection_data_json?.cir_url || '',
    cir_key: config.ac_api_connection_data_json?.cir_key || '',
    cir_limit: config.ac_api_connection_data_json?.cir_limit || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        cir_url: config.ac_api_connection_data_json?.cir_url || '',
        cir_key: config.ac_api_connection_data_json?.cir_key || '',
        cir_limit: config.ac_api_connection_data_json?.cir_limit || '',
      });
  }, [config]);
  // };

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
              id="cir_url"
              name="cir_url"
              required
              value={formik.values.cir_url || ''}
              onChange={(e) => handleFieldChange('cir_url', e.target.value)}
              error={formik.touched.cir_url && Boolean(formik.errors.cir_url)}
              helperText={formik.touched.cir_url && formik.errors.cir_url}
              placeholder="Enter CIR API URL"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Key"
              id="cir_key"
              name="cir_key"
              required
              type="password"
              value={formik.values.cir_key || ''}
              onChange={(e) => handleFieldChange('cir_key', e.target.value)}
              error={formik.touched.cir_key && Boolean(formik.errors.cir_key)}
              helperText={formik.touched.cir_key && formik.errors.cir_key}
              placeholder="Enter CIR API Key"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Limit"
              id="cir_limit"
              name="cir_limit"
              required
              type="number"
              value={formik.values.cir_limit || ''}
              onChange={(e) => handleFieldChange('cir_limit', e.target.value)}
              error={formik.touched.cir_limit && Boolean(formik.errors.cir_limit)}
              helperText={formik.touched.cir_limit && formik.errors.cir_limit}
              placeholder="Enter request limit (1-1000)"
              inputProps={{ min: 1, max: 1000 }}
            />
          </Grid>
        </>
      )
      }
    </BaseApiConfig>
  );
};

CirApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    cir_url: PropTypes.string,
    cir_key: PropTypes.string,
    cir_limit: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }),
  onChange: PropTypes.func.isRequired,
};

export default CirApiConfig; 
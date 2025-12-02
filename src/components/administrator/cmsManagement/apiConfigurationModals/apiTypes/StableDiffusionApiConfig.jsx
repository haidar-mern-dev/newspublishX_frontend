import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const StableDiffusionApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for StableDiffusion specific fields
  const additionalValidationSchema = {
    stable_diffusion_api_key: Yup.string()
      .required('API Key is required')
      .min(20, 'API Key must be at least 20 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    stable_diffusion_api_key: config.stable_diffusion_api_key || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        stable_diffusion_api_key: config.ac_api_connection_data_json?.stable_diffusion_api_key || '',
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
              label="API Key"
              id="stable_diffusion_api_key"
              name="stable_diffusion_api_key"
              required
              type="password"
              value={formik.values.stable_diffusion_api_key || ''}
              onChange={(e) => handleFieldChange('stable_diffusion_api_key', e.target.value)}
              error={formik.touched.stable_diffusion_api_key && Boolean(formik.errors.stable_diffusion_api_key)}
              helperText={formik.touched.stable_diffusion_api_key && formik.errors.stable_diffusion_api_key}
              placeholder="Enter StableDiffusion API Key"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

StableDiffusionApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    stable_diffusion_api_key: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default StableDiffusionApiConfig; 
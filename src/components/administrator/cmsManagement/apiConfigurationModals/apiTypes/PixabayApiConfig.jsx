import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const PixabayApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for Pixabay specific fields
  const additionalValidationSchema = {
    pixabay_api_key: Yup.string()
      .required('API Key is required')
      .min(20, 'API Key must be at least 20 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    pixabay_api_key: config.pixabay_api_key || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        // pixabay_api_key: config.ac_api_connection_data_json?.pixabay_api_key || '',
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
              label="API Key"
              id="pixabay_api_key"
              name="pixabay_api_key"
              required
              type="password"
              value={formik.values.pixabay_api_key || ''}
              onChange={(e) => handleFieldChange('pixabay_api_key', e.target.value)}
              error={formik.touched.pixabay_api_key && Boolean(formik.errors.pixabay_api_key)}
              helperText={formik.touched.pixabay_api_key && formik.errors.pixabay_api_key}
              placeholder="Enter Pixabay API Key"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

PixabayApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    pixabay_api_key: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default PixabayApiConfig; 
import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const OpenAiApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for OpenAI specific fields
  const additionalValidationSchema = {
    openai_api_key: Yup.string()
      .required('API Key is required')
      .min(20, 'API Key must be at least 20 characters')
      .matches(/^sk-[a-zA-Z0-9]{32,}$/, 'API Key must start with "sk-" followed by alphanumeric characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    openai_api_key: config.openai_api_key || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        openai_api_key: config.ac_api_connection_data_json?.open_ai_api_key || '',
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
              id="openai_api_key"
              name="openai_api_key"
              required
              type="password"
              value={formik.values.openai_api_key || ''}
              onChange={(e) => handleFieldChange('openai_api_key', e.target.value)}
              error={formik.touched.openai_api_key && Boolean(formik.errors.openai_api_key)}
              helperText={formik.touched.openai_api_key && formik.errors.openai_api_key}
              placeholder="Enter OpenAI API Key (sk-...)"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

OpenAiApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    openai_api_key: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default OpenAiApiConfig; 
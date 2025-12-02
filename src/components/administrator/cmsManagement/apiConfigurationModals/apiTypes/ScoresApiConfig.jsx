import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const ScoresApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for Scores API specific fields
  const additionalValidationSchema = {
    scores_api_url: Yup.string()
      .required('URL is required')
      .url('Must be a valid URL'),
    scores_client_id: Yup.string()
      .required('Client ID is required')
      .min(5, 'Client ID must be at least 5 characters'),
    scores_client_secret: Yup.string()
      .required('Client Secret is required')
      .min(10, 'Client Secret must be at least 10 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    scores_api_url: config.scores_api_url || '',
    scores_client_id: config.scores_client_id || '',
    scores_client_secret: config.scores_client_secret || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        scores_api_url: config.ac_api_connection_data_json?.scores_api_url || '',
        scores_client_id: config.ac_api_connection_data_json?.scores_client_id || '',
        scores_client_secret: config.ac_api_connection_data_json?.scores_client_secret || '',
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
              id="scores_api_url"
              name="scores_api_url"
              required
              value={formik.values.scores_api_url || ''}
              onChange={(e) => handleFieldChange('scores_api_url', e.target.value)}
              error={formik.touched.scores_api_url && Boolean(formik.errors.scores_api_url)}
              helperText={formik.touched.scores_api_url && formik.errors.scores_api_url}
              placeholder="Enter Scores API URL"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Client ID"
              id="scores_client_id"
              name="scores_client_id"
              required
              value={formik.values.scores_client_id || ''}
              onChange={(e) => handleFieldChange('scores_client_id', e.target.value)}
              error={formik.touched.scores_client_id && Boolean(formik.errors.scores_client_id)}
              helperText={formik.touched.scores_client_id && formik.errors.scores_client_id}
              placeholder="Enter Client ID"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Client Secret"
              id="scores_client_secret"
              name="scores_client_secret"
              required
              type="password"
              value={formik.values.scores_client_secret || ''}
              onChange={(e) => handleFieldChange('scores_client_secret', e.target.value)}
              error={formik.touched.scores_client_secret && Boolean(formik.errors.scores_client_secret)}
              helperText={formik.touched.scores_client_secret && formik.errors.scores_client_secret}
              placeholder="Enter Client Secret"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

ScoresApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    scores_api_url: PropTypes.string,
    scores_client_id: PropTypes.string,
    scores_client_secret: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default ScoresApiConfig; 
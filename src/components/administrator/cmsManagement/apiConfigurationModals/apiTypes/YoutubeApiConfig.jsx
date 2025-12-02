import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const YoutubeApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for YouTube specific fields
  const additionalValidationSchema = {
    youtube_api_url: Yup.string()
      .required('API URL is required')
      .url('Must be a valid URL')
      .matches(/^https:\/\/www\.googleapis\.com\/youtube\/v3/, 'URL must be from googleapis.com/youtube/v3'),
    youtube_api_key: Yup.string()
      .required('API Key is required')
      .min(20, 'API Key must be at least 20 characters'),
  };

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    youtube_api_url: config.youtube_api_url || '',
    youtube_api_key: config.youtube_api_key || '',
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        youtube_api_url: config.ac_api_connection_data_json?.youtube_api_url || '',
        youtube_api_key: config.ac_api_connection_data_json?.youtube_api_key || '',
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
              id="youtube_api_url"
              name="youtube_api_url"
              required
              value={formik.values.youtube_api_url || ''}
              onChange={(e) => handleFieldChange('youtube_api_url', e.target.value)}
              error={formik.touched.youtube_api_url && Boolean(formik.errors.youtube_api_url)}
              helperText={formik.touched.youtube_api_url && formik.errors.youtube_api_url}
              placeholder="https://www.googleapis.com/youtube/v3"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="API Key"
              id="youtube_api_key"
              name="youtube_api_key"
              required
              type="password"
              value={formik.values.youtube_api_key || ''}
              onChange={(e) => handleFieldChange('youtube_api_key', e.target.value)}
              error={formik.touched.youtube_api_key && Boolean(formik.errors.youtube_api_key)}
              helperText={formik.touched.youtube_api_key && formik.errors.youtube_api_key}
              placeholder="Enter YouTube API Key"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

YoutubeApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    youtube_api_url: PropTypes.string,
    youtube_api_key: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default YoutubeApiConfig; 
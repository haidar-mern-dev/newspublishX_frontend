import { Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { CustomInput } from '../../../../ui';
import BaseApiConfig from './BaseApiConfig';

const MagnetApiConfig = ({ config = {}, onChange }) => {
  const [initialValues, setInitialValues] = useState({});
  // Additional validation schema for Magnet specific fields
  const additionalValidationSchema = {
    magnet_username: Yup.string()
      .required('Username is required')
      .min(3, 'Username must be at least 3 characters'),
    magnet_password: Yup.string()
      .required('Password is required')
      .min(6, 'Password must be at least 6 characters'),
    magnet_company_id: Yup.string()
      .required('Company ID is required')
      .min(1, 'Company ID is required'),
    magnet_company_url: Yup.string()
      .required('Company URL is required')
      .url('Must be a valid URL'),
  };

  useEffect(() => {
    if (config)
      setInitialValues({
        magnet_username: config.ac_api_connection_data_json?.magnet_username || '',
        magnet_password: config.ac_api_connection_data_json?.magnet_password || '',
        magnet_company_id: config.ac_api_connection_data_json?.magnet_company_id || '',
        magnet_company_url: config.ac_api_connection_data_json?.magnet_company_url || '',
      });
  }, [config]);

  // Merge config with additional initial values for API-specific fields
  const extendedConfig = {
    ...config,
    magnet_username: config.magnet_username || '',
    magnet_password: config.magnet_password || '',
    magnet_company_id: config.magnet_company_id || '',
    magnet_company_url: config.magnet_company_url || '',
  };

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
              label="Username"
              id="magnet_username"
              name="magnet_username"
              required
              value={formik.values.magnet_username || ''}
              onChange={(e) => handleFieldChange('magnet_username', e.target.value)}
              error={formik.touched.magnet_username && Boolean(formik.errors.magnet_username)}
              helperText={formik.touched.magnet_username && formik.errors.magnet_username}
              placeholder="Enter Magnet Username"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Password"
              id="magnet_password"
              name="magnet_password"
              required
              type="password"
              value={formik.values.magnet_password || ''}
              onChange={(e) => handleFieldChange('magnet_password', e.target.value)}
              error={formik.touched.magnet_password && Boolean(formik.errors.magnet_password)}
              helperText={formik.touched.magnet_password && formik.errors.magnet_password}
              placeholder="Enter Magnet Password"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Company ID"
              id="magnet_company_id"
              name="magnet_company_id"
              required
              value={formik.values.magnet_company_id || ''}
              onChange={(e) => handleFieldChange('magnet_company_id', e.target.value)}
              error={formik.touched.magnet_company_id && Boolean(formik.errors.magnet_company_id)}
              helperText={formik.touched.magnet_company_id && formik.errors.magnet_company_id}
              placeholder="Enter Company ID"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Company URL"
              id="magnet_company_url"
              name="magnet_company_url"
              required
              value={formik.values.magnet_company_url || ''}
              onChange={(e) => handleFieldChange('magnet_company_url', e.target.value)}
              error={formik.touched.magnet_company_url && Boolean(formik.errors.magnet_company_url)}
              helperText={formik.touched.magnet_company_url && formik.errors.magnet_company_url}
              placeholder="Enter Company URL"
            />
          </Grid>
        </>
      )}
    </BaseApiConfig>
  );
};

MagnetApiConfig.propTypes = {
  config: PropTypes.shape({
    ac_name: PropTypes.string,
    ac_type: PropTypes.string,
    ac_publication_id: PropTypes.string,
    magnet_username: PropTypes.string,
    magnet_password: PropTypes.string,
    magnet_company_id: PropTypes.string,
    magnet_company_url: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
};

export default MagnetApiConfig; 
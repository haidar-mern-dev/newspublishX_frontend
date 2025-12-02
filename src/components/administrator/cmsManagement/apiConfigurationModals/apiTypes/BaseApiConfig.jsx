import { Box, Grid } from '@mui/material';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import * as Yup from 'yup';
import { CustomInput, CustomSelect } from '../../../../ui';

const BaseApiConfig = ({
  config = {},
  onChange,
  children,
  additionalValidationSchema = {},
  showCommonFields = { name: true, type: true, channel: true },
  customFieldNames = { name: 'ac_name', type: 'ac_type', channel: 'ac_publication' },
  initialValues = {},
}) => {

  const { channels } = useSelector((state) => state.dropdown.dropdownData);

  const typeOptions = [
    { value: 'production', label: 'Production' },
    { value: 'staging', label: 'Staging' },
    { value: 'development', label: 'Development' },
    { value: 'live', label: 'Live' },
  ];

  // Base validation schema for common fields
  const baseValidationSchema = {};

  if (showCommonFields.name) {
    baseValidationSchema[customFieldNames.name] = Yup.string()
      .required('Name is required')
      .min(3, 'Name must be at least 3 characters');
  }

  if (showCommonFields.type) {
    baseValidationSchema[customFieldNames.type] = Yup.object()
      .required('Type is required')
      .nullable();
  }

  if (showCommonFields.channel) {
    baseValidationSchema[customFieldNames.channel] = Yup.object()
      .required('Channel is required')
      .nullable();
  }

  // Merge base validation with additional validation
  const validationSchema = Yup.object({
    ...baseValidationSchema,
    ...additionalValidationSchema,
  });

  // Base initial values
  const baseInitialValues = initialValues;
  if (showCommonFields.name) baseInitialValues[customFieldNames.name] = config[customFieldNames.name] || '';
  if (showCommonFields.type) {
    const typeVal = config[customFieldNames.type];
    let typeValue = null, typeLabel = null;
    if (typeVal) {
      if (typeof typeVal === 'object' && typeVal.value) {
        typeValue = typeVal.value;
        typeLabel = typeVal.label || (typeVal.value.charAt(0).toUpperCase() + typeVal.value.slice(1));
      } else if (typeof typeVal === 'string') {
        typeValue = typeVal;
        typeLabel = typeVal.charAt(0).toUpperCase() + typeVal.slice(1);
      }
    }
    baseInitialValues[customFieldNames.type] = typeValue
      ? { value: typeValue, label: typeLabel }
      : null;
  }

  if (showCommonFields.channel) {
    const channelVal = config['ac_publication'];
    
    let channelValue = null, channelLabel = null;
    if (channelVal) {
      if (typeof channelVal === 'object' && channelVal.value) {
        channelValue = channelVal.value;
        channelLabel = channelVal.label;
      }
    }
    baseInitialValues[customFieldNames.channel] = channelValue
      ? { value: channelValue, label: channelLabel }
      : null;
  }
  if (showCommonFields.type) {
    baseInitialValues[customFieldNames.channel] = config[customFieldNames.channel]
      ? {
        value: config[customFieldNames.channel].PUB_ID,
        label: config[customFieldNames.channel].PUB_NAME
      }
      : null;
  }
  const formik = useFormik({
    initialValues: {
      ...baseInitialValues,
      // Additional fields will be merged by child components
    },
    validationSchema,
    onSubmit: (values) => {
      onChange && onChange(values);
    },
    enableReinitialize: true,
  });

  // Update parent component when form values change
  const handleFieldChange = (field, value) => {
    formik.setFieldValue(field, value);
    const updatedValues = { ...formik.values, [field]: value };
    onChange && onChange(updatedValues);
  };

  // Provide formik context to children
  const childrenWithProps = children && typeof children === 'function'
    ? children({ formik, handleFieldChange })
    : children;

  return (
    <Box sx={{ mt: 2 }}>
      <Grid container spacing={2}>
        {/* Common Fields */}
        {showCommonFields.name && (
          <Grid item xs={12} sm={6}>
            <CustomInput
              label="Name"
              id={customFieldNames.name}
              name={customFieldNames.name}
              required
              value={formik.values[customFieldNames.name]}
              onChange={(e) => handleFieldChange(customFieldNames.name, e.target.value)}
              error={formik.touched[customFieldNames.name] && Boolean(formik.errors[customFieldNames.name])}
              helperText={formik.touched[customFieldNames.name] && formik.errors[customFieldNames.name]}
              placeholder="Enter configuration name"
            />
          </Grid>
        )}

        {showCommonFields.type && (
          <Grid item xs={12} sm={6}>
            <CustomSelect
              label="Type"
              name={customFieldNames.type}
              required
              value={formik.values[customFieldNames.type]}
              onChange={(e) => handleFieldChange(customFieldNames.type, e.target.value)}
              options={typeOptions}
              placeholder="Select type"
              error={formik.touched[customFieldNames.type] && Boolean(formik.errors[customFieldNames.type])}
            />
          </Grid>
        )}

        {showCommonFields.channel && (
          <Grid item xs={12} sm={6}>
            <CustomSelect
              label="Channel"
              name={customFieldNames.channel}
              required
              value={formik.values[customFieldNames.channel]}
              onChange={(e) => handleFieldChange(customFieldNames.channel, e.target.value)}
              options={channels?.map((channel) => ({ value: channel.PUB_ID, label: channel.PUB_NAME }))}
              placeholder="Select channel"
              error={formik.touched[customFieldNames.channel] && Boolean(formik.errors[customFieldNames.channel])}
            />
          </Grid>
        )}

        {/* API-specific fields rendered by children */}
        {childrenWithProps}
      </Grid>
    </Box>
  );
};

BaseApiConfig.propTypes = {
  config: PropTypes.object,
  initialValues: PropTypes.object,
  onChange: PropTypes.func,
  children: PropTypes.oneOfType([PropTypes.node, PropTypes.func]),
  additionalValidationSchema: PropTypes.object,
  showCommonFields: PropTypes.shape({
    name: PropTypes.bool,
    type: PropTypes.bool,
    channel: PropTypes.bool,
  }),
  customFieldNames: PropTypes.shape({
    name: PropTypes.string,
    type: PropTypes.string,
    channel: PropTypes.string,
  }),
};

export default BaseApiConfig;
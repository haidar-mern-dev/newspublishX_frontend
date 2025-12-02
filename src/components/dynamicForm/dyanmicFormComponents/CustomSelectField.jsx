import { Box } from '@mui/material';
import { useField } from 'formik';
import PropTypes from 'prop-types';
import * as UiComponents from '../../ui';

const CustomSelectField = ({ data, onFieldChange }) => {
  const [field, meta, helpers] = useField(data.name);
  const {
    disabled = false,
    required = false,
    placeholder = '',
    gridSize = 12,
    variant = 'outlined',
    size = 'small',
  } = data;

  const updatedOptions =
    data?.options?.map((opt) => ({
      value: opt.value ?? opt.id,
      label: opt.label ?? opt.title ?? '',
    })) || [];

  // Custom onChange handler that calls both Formik onChange and onFieldChange
  const handleChange = (event) => {
    const newValue = event.target.value;
    
    // Update Formik field value
    helpers.setValue(newValue);
    
    // Call the trigger handler if provided
    if (onFieldChange) {
      onFieldChange(newValue);
    }
  };

  return (
    <Box sx={{ width: '100%', marginBottom: 2 }}>
      <UiComponents.CustomSelect
        label={data.label}
        id={data.id}
        name={data.name}
        value={field.value}
        placeholder={placeholder}
        onChange={handleChange}
        disabled={disabled}
        required={required}
        variant={variant}
        gridSize={gridSize}
        onBlur={field.onBlur}
        size={size}
        error={meta.touched && meta.error}
        helperText={meta.touched && meta.error ? meta.error : ''}
        options={updatedOptions}
        isMultiple={data.isMultiple}
      />
    </Box>
  );
};

CustomSelectField.propTypes = {
  data: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    name: PropTypes.string.isRequired,
    label: PropTypes.string,
    value: PropTypes.any,
    disabled: PropTypes.bool,
    required: PropTypes.bool,
    placeholder: PropTypes.string,
    gridSize: PropTypes.number,
    variant: PropTypes.string,
    size: PropTypes.string,
    options: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.any,
        value: PropTypes.any,
        id: PropTypes.any,
        title: PropTypes.string,
      })
    ),
    isMultiple: PropTypes.bool,
  }).isRequired,
  onFieldChange: PropTypes.func,
};

export default CustomSelectField;

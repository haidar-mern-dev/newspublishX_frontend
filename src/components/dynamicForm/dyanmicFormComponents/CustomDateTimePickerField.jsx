import { Box } from '@mui/material';
import { useField } from 'formik';
import PropTypes from 'prop-types';
import * as UiComponents from '../../ui';

const CustomDateTimePickerField = ({ data }) => {
  const [field, meta, helpers] = useField(data.name);
  const {
    label,
    id,
    size = 'large',
    gridSize = 6,
    placeholder = 'Select Date & Time',
    required = false,
    disabled = false,
    ampm = true,
    format = 'MM/DD/YYYY hh:mm A',
    minDateTime,
    maxDateTime,
  } = data;

  const inputProps = {
    label,
    id,
    name: data.name,
    value: field.value,
    onChange: (e) => helpers.setValue(e.target.value),
    placeholder,
    size,
    required,
    disabled,
    ampm,
    format,
    minDateTime,
    maxDateTime,
    error: meta.touched && Boolean(meta.error),
    helperText: meta.touched && meta.error ? meta.error : '',
  };

  return (
    <Box
      sx={{
        gridColumn: `span ${gridSize}`,
        position: 'relative',
        width: '100%',
        marginBottom: 2,
      }}
    >
      <UiComponents.CustomDateTimePicker {...inputProps} />
    </Box>
  );
};

CustomDateTimePickerField.propTypes = {
  data: PropTypes.shape({
    name: PropTypes.string.isRequired,
    label: PropTypes.string,
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    size: PropTypes.string,
    gridSize: PropTypes.number,
    placeholder: PropTypes.string,
    required: PropTypes.bool,
    disabled: PropTypes.bool,
    ampm: PropTypes.bool,
    format: PropTypes.string,
    minDateTime: PropTypes.any,
    maxDateTime: PropTypes.any,
  }).isRequired,
};

export default CustomDateTimePickerField;


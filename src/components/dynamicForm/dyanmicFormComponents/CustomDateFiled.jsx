import { Box } from '@mui/material';
import { useField } from 'formik';
import PropTypes from 'prop-types';
import * as UiComponents from '../../ui';

const CustomDateFiled = ({ data }) => {
  const [field, meta, helpers] = useField(data.name);
  const {
    label,
    id,
    size = 'large',
    variant = 'outlined',
    gridSize = 6,
    placeholder = 'Select Date',
    required = false,
    disabled = false,
  } = data;

  const inputProps = {
    label,
    id,
    name: data.name,
    value: field.value,
    onChange: (val) => helpers.setValue(val),
    placeholder,
    size,
    variant,
    required,
    disabled,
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
      <UiComponents.CustomDatePicker {...inputProps} />
      {meta.touched && meta.error && (
        <Box sx={{ color: 'red', fontSize: '0.75rem', marginTop: '4px' }}>
          {meta.error}
        </Box>
      )}
    </Box>
  );
};

CustomDateFiled.propTypes = {
  data: PropTypes.object.isRequired,
};

export default CustomDateFiled;

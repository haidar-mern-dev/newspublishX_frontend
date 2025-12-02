import { Box } from '@mui/material';
import { useField } from 'formik';
import PropTypes from 'prop-types';
import * as UiComponents from '../../ui';

const CustomCheckBoxField = ({ data }) => {
  const [field, meta] = useField(data.name);
  const {
    label,
    id,
    size,
    ac_ai_assistant = false,
    variant = 'outlined',
    gridSize = 6,
    placeholder,
    required = false,
    disabled = false,
    helperText,
    options = [],
  } = data;

  const inputProps = {
    label,
    id,
    value: field.value,
    onChange: field.onChange,
    ...(size && { size }),
    variant,
    ...(placeholder && { placeholder }),
    ...(gridSize && { gridSize }),
    required,
    disabled,
    ...(helperText && { helperText }),
    options,
    ...field,
  };

  return (
    <Box
      sx={{
        gridColumn: 'span 2',
        position: 'relative',
        width: '100%',
        marginBottom: 2,
      }}
    >
      <UiComponents.CustomCheckbox {...inputProps} />
    </Box>
  );
};

CustomCheckBoxField.propTypes = {
  data: PropTypes.object.isRequired,
};

export default CustomCheckBoxField;

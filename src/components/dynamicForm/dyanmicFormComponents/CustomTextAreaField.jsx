import { Box } from '@mui/material';
import { useField } from 'formik';
import { Sparkles } from 'lucide-react';
import PropTypes from 'prop-types';
import * as UiComponents from '../../ui';

const CustomTextAreaField = ({ data, onAIAssist }) => {
  const [field] = useField(data.name);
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

  const handleAIClick = () => {
    if (onAIAssist) {
      onAIAssist(data.id, field.value);
    }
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
      <UiComponents.CustomTextarea {...inputProps} />
      {ac_ai_assistant && (
        <UiComponents.CustomButton
          sx={{
            position: 'absolute',
            right: 0,
            top: '-4px',
            color: '#603CFF',
          }}
          startIcon={<Sparkles size={16} />}
          variant="text"
          size="small"
          onClick={handleAIClick}
        >
          Use AI
        </UiComponents.CustomButton>
      )}
    </Box>
  );
};

CustomTextAreaField.propTypes = {
  data: PropTypes.shape({
    name: PropTypes.string.isRequired,
    label: PropTypes.string,
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    size: PropTypes.string,
    ac_ai_assistant: PropTypes.bool,
    variant: PropTypes.string,
    gridSize: PropTypes.number,
    placeholder: PropTypes.string,
    required: PropTypes.bool,
    disabled: PropTypes.bool,
    helperText: PropTypes.string,
    options: PropTypes.array,
  }).isRequired,
  onAIAssist: PropTypes.func,
};

export default CustomTextAreaField;

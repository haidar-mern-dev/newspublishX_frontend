import { TextareaAutosize as BaseTextareaAutosize } from '@mui/base/TextareaAutosize';
import { Box } from '@mui/material';
import { styled } from '@mui/system';
import PropTypes from 'prop-types';
import { useMemo } from 'react';
import palette from '../../../theme/palette';
import CustomLabel from '../CustomLabel';

const CustomTextarea = ({
  label,
  id,
  variant = 'outlined',
  size = 'small',
  color = 'primary',
  error = false,
  helperText = '',
  required = false,
  disabled = false,
  multiline = false,
  rows = 1,
  minRows = 3,
  fullWidth = false,
  type = 'text',
  onChange,
  ...props
}) => {
  const Textarea = styled(BaseTextareaAutosize)(
    () => `
    width: 100%;
    box-sizing: border-box;
    font-family: inherit;
    max-width: 100%;
    min-width: 100%;
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    padding: 8px 12px;
    border: 1px solid ${error ?
      'red'
      : palette.neutral[300]};
    border-radius: 4px;
    resize: none;

    &:hover {
        border-color: ${palette.primary[600]};
    }
    &:focus {
        background-color: ${palette.primary[50]};
        border: 1px solid ${palette.primary[600]};
        outline: none;
    }
    /* firefox */
    &:focus-visible {
      outline: 0;
    }
  `
  );

  const StyledTextarea = useMemo(() => Textarea, []);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: fullWidth ? '100%' : 'auto',
      }}
    >
      {label && (
        <CustomLabel
          label={label}
          id={id}
          required={required}
          size={size}
          disabled={disabled}
        />
      )}
      <StyledTextarea
        id={id}
        variant={variant}
        size={size}
        color={color}
        fullwidth={fullWidth}
        error={error}
        helperText={helperText}
        required={required}
        disabled={disabled}
        multiline={multiline}
        rows={rows}
        minRows={minRows}
        type={type}
        aria-label={label}
        onChange={onChange}
        {...props}
      />
      {helperText && (
        <Box
          sx={{
            mt: 0.5,
            color: error ? 'red' : '',
            fontSize: 12,
          }}
        >
          {helperText}
        </Box>
      )}
    </Box>
  );
};

CustomTextarea.propTypes = {
  label: PropTypes.string,
  variant: PropTypes.oneOf(['outlined', 'filled', 'standard']),
  size: PropTypes.oneOf(['small', 'medium']),
  color: PropTypes.oneOf([
    'primary',
    'secondary',
    'error',
    'info',
    'success',
    'warning',
  ]),
  error: PropTypes.bool,
  helperText: PropTypes.string,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  multiline: PropTypes.bool,
  fullWidth: PropTypes.bool,
  rows: PropTypes.number,
  type: PropTypes.string,
  id: PropTypes.string,
  minRows: PropTypes.number,
  onChange: PropTypes.func,
};

export default CustomTextarea;

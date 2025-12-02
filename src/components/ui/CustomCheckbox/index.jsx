import { Checkbox, FormControlLabel } from '@mui/material';
import PropTypes from 'prop-types';
import CustomLabel from '../CustomLabel';

const CustomCheckbox = ({
  label,
  checked,
  onChange,
  onClick,
  name,
  size,
  sx,
  edge,
  inputProps,
  tabIndex,
  disableRipple = false,
  indeterminate,
  required = false,
  id,
  disabled = false,
  ...props
}) => {
  const labelContent =
    typeof label === 'string'
      ? (
        <CustomLabel
          label={label}
          id={id || name || 'checkbox-label'}
          required={required}
          size={size || 'medium'}
          disabled={disabled}
        />
      )
      : label;

  return (
    <FormControlLabel
      sx={sx}
      control={
        <Checkbox
          disableRipple={disableRipple}
          checked={checked}
          onChange={onChange}
          onClick={onClick}
          name={name}
          size={size}
          sx={{ ...sx, '& .MuiSvgIcon-root': { fontSize: '20px !important' }}}
          edge={edge}
          inputProps={inputProps}
          tabIndex={tabIndex}
          indeterminate={indeterminate}
          disabled={disabled}
          {...props}
        />
      }
      label={labelContent}
    />
  );
};

CustomCheckbox.propTypes = {
  label: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  checked: PropTypes.bool,
  onChange: PropTypes.func,
  onClick: PropTypes.func,
  name: PropTypes.string,
  size: PropTypes.string,
  sx: PropTypes.object,
  edge: PropTypes.string,
  inputProps: PropTypes.object,
  tabIndex: PropTypes.number,
  disableRipple: PropTypes.bool,
  indeterminate: PropTypes.bool,
  required: PropTypes.bool,
  id: PropTypes.string,
  disabled: PropTypes.bool,
};

export default CustomCheckbox;

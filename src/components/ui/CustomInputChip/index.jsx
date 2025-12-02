import { Box } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import PropTypes from 'prop-types';
import { useState } from 'react';
import CustomLabel from '../CustomLabel';

const CustomInputChip = ({
  options = [],
  value = [],
  // defaultValue = [],
  label = '',
  placeholder = '',
  freeSolo = false,
  onChange,
  size = 'small',
  getOptionLabel = (option) => option.title,
  disabled = false,
  required = false,
  limitTags,
}) => {
  // const [value, setValue] = useState(defaultValue);
  const [localOptions, setLocalOptions] = useState(options);

  const handleChange = (event, newValue) => {
    // Add new custom option logic
    if (
      newValue.length > 0 &&
      typeof newValue[newValue.length - 1] === 'string'
    ) {
      const newOption = {
        title: newValue[newValue.length - 1],
      };
      newValue[newValue.length - 1] = newOption;
      setLocalOptions([...localOptions, newOption]);
    }

    if (onChange) {
      onChange(newValue); // Let Formik handle the rest
    }
  };
  return (
    <div style={{ width: '100%' }}>
      <CustomLabel
        label={label}
        size={size}
        disabled={disabled}
        required={required}
      />
      <Autocomplete
        multiple
        limitTags={limitTags}
        id="multiple-limit-tags"
        options={localOptions}
        value={value}
        size={size}
        freeSolo={freeSolo}
        getOptionLabel={getOptionLabel}
        onChange={handleChange}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="outlined"
            InputLabelProps={{ shrink: false }}
            label=""
            placeholder={placeholder}
          />
        )}
        noOptionsText={localOptions.length === 0 ? '' : 'No options'}
      />
    </div>
  );
};

CustomInputChip.propTypes = {
  options: PropTypes.array,
  value: PropTypes.array,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  freeSolo: PropTypes.bool,
  onChange: PropTypes.func,
  getOptionLabel: PropTypes.func,
  size: PropTypes.string,
  disabled: PropTypes.bool,
  required: PropTypes.bool,
  limitTags: PropTypes.any,
};

export default CustomInputChip;

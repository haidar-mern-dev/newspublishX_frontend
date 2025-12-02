import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Typography from '@mui/material/Typography';
import PropTypes from 'prop-types';
import { CustomSelect } from '../ui';

export default function SelectMenu({
  label,
  value,
  onChange,
  options = [],
  minWidth = 120,
  fullWidth = true,
  selectId = 'select',
  placeholder = 'Select',
  isMultiple = false,
  error = false,
  helperText = '',
}) {
  const selectedValue = isMultiple
    ? Array.isArray(value)
      ? value
      : []
    : value;

  return (
    <Box sx={{ minWidth }}>
      <FormControl fullWidth={fullWidth}>
        {label && (
          <Typography variant="body1" sx={{ marginBottom: '4px' }}>
            {label}
          </Typography>
        )}
        <CustomSelect
          label=""
          value={selectedValue}
          onChange={onChange}
          multiple={isMultiple}
          placeholder={placeholder}
          error={error}
          helperText={helperText}
          options={options.map((option) => ({
            value: option.value,
            label: option.label,
          }))}
          renderValue={(selected) => {
            if (isMultiple) {
              return selected.length === 0
                ? placeholder
                : selected
                    .map(
                      (val) => options.find((opt) => opt.value === val)?.label
                    )
                    .join(', ');
            }
            return !selected
              ? placeholder
              : options.find((opt) => opt.value === selected)?.label;
          }}
        />
      </FormControl>
    </Box>
  );
}

SelectMenu.propTypes = {
  label: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.any, PropTypes.arrayOf(PropTypes.any)])
    .isRequired,
  onChange: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.any.isRequired,
      label: PropTypes.node.isRequired,
    })
  ),
  minWidth: PropTypes.number,
  fullWidth: PropTypes.bool,
  selectId: PropTypes.string,
  placeholder: PropTypes.string,
  isMultiple: PropTypes.bool,
  error: PropTypes.bool,
  helperText: PropTypes.string,
};

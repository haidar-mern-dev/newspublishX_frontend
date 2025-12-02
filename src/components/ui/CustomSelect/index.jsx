import ClearIcon from '@mui/icons-material/Clear';
import { Chip, FormHelperText, IconButton, TextField } from '@mui/material';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import palette from '../../../theme/palette';
import CustomCheckbox from '../CustomCheckbox';
import CustomLabel from '../CustomLabel';

const CustomSelect = ({
  label,
  value = '',
  onChange,
  id,
  required = false,
  name = '',
  size = 'medium',
  options = [],
  minWidth = '100%',
  fullWidth = true,
  selectId = 'select',
  placeholder = 'Select',
  isMultiple = false,
  disabled = false,
  onBlur,
  IconComponent,
  labelId,
  loading = false,
  onFocus = () => {},
  onOpen = () => {},
  maxWidth = '100%',
  IsTag = false,
  helperText = '',
  error = false,
  allowClear = false,
  showSelectAll = true,
  searchable = true,
  hideSelectedValues = false,
  isCustomEmptyMessage = false,
  customEmptyMessage = '',
  ...props
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options);

  const allSelected =
    isMultiple &&
    Array.isArray(value) &&
    options.length > 0 &&
    value.length === options.length;

  const someSelected =
    isMultiple &&
    Array.isArray(value) &&
    value.length > 0 &&
    value.length < options.length;

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredOptions(options);
    } else {
      const filtered = options.filter((option) =>
        option.label.toString().toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredOptions(filtered);
    }
  }, [searchTerm, options]);

  const selectedValue = isMultiple
    ? Array.isArray(value)
      ? value?.map((item) => item?.value)
      : []
    : value;

  const handleChange = (event) => {
    const { value: selectedValue } = event.target;

    if (isMultiple) {
      const selectedOptions = options.filter((option) =>
        selectedValue.includes(option.value)
      );
      onChange({
        target: {
          name,
          value: selectedOptions,
        },
      });
    } else {
      const selectedOption = options.find(
        (option) => option.value === selectedValue
      );
      onChange({
        target: {
          name,
          value: selectedOption ? selectedOption : '',
        },
      });
    }
  };

  const handleDelete = (chipToDelete) => {
    const newValue = value.filter((chip) => chip.value !== chipToDelete.value);

    onChange({
      target: {
        name,
        value: newValue,
      },
    });
  };

  const handleClear = (event) => {
    event.stopPropagation();

    const clearedValue = isMultiple ? [] : '';
    onChange({
      target: {
        name,
        value: clearedValue,
      },
    });
  };

  const handleSelectAll = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (allSelected) {
      onChange({
        target: {
          name,
          value: [],
        },
      });
    } else {
      onChange({
        target: {
          name,
          value: options,
        },
      });
    }
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const hasValue = isMultiple
    ? Array.isArray(value) && value.length > 0
    : value && (typeof value === 'object' ? value.value : value) !== '';

  return (
    <>
      <Box sx={{ minWidth: minWidth, maxWidth: maxWidth }}>
        <FormControl fullWidth={fullWidth}>
          {label && (
            <CustomLabel
              label={label}
              id={id}
              required={required}
              size={size}
              disabled={disabled}
            />
          )}
          <Box sx={{ position: 'relative' }}>
            <Select
              fullWidth={fullWidth}
              sx={{ backgroundColor: palette.primary[50], paddingTop: '0px' }}
              id={selectId}
              value={
                isMultiple
                  ? value?.map((item) => item.value)
                  : value?.value ?? ''
              }
              displayEmpty
              onChange={handleChange}
              multiple={isMultiple}
              size={size}
              onBlur={onBlur}
              IconComponent={IconComponent}
              labelId={labelId}
              name={name}
              onOpen={(e) => {
                onOpen(e);
                setSearchTerm('');
              }}
              disabled={disabled}
              error={error}
              inputProps={{
                'aria-required': required ? 'true' : 'false',
              }}
              renderValue={(selected) => {
                if (isMultiple && IsTag === false) {
                  if (hideSelectedValues) {
                    return placeholder;
                  }
                  return selected.length === 0
                    ? placeholder
                    : selected
                        .map(
                          (val) =>
                            options.find((opt) => opt.value === val)?.label
                        )
                        .join(', ');
                } else if (IsTag) {
                  return placeholder;
                }
                return selected === '' ||
                  selected === undefined ||
                  selected === null
                  ? placeholder
                  : options.find((opt) => opt.value === selected)?.label;
              }}
              onFocus={onFocus}
              MenuProps={{
                PaperProps: {
                  style: {
                    maxHeight: 300,
                    paddingTop: '0px',
                  },
                },
              }}
              {...props}
            >
              {/* Search input */}
              {searchable && (
                <div
                  style={{
                    padding: '8px',
                    position: 'sticky',
                    top: 0,
                    backgroundColor: 'white',
                    zIndex: 1,
                    borderBottom: '1px solid #e0e0e0',
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <TextField
                    size="small"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => {
                      e.stopPropagation();
                      handleSearchChange(e);
                    }}
                    onKeyDown={(e) => {
                      e.stopPropagation();
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        fontSize: '14px',
                      },
                    }}
                  />
                </div>
              )}

              {/* Select All option for multiple select - positioned outside Select's onChange */}
              {isMultiple && showSelectAll && options.length > 0 && (
                <div
                  style={{
                    zIndex: 2,
                    backgroundColor: 'white',
                    borderBottom: '1px solid #e0e0e0',
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleSelectAll(e);
                  }}
                >
                  <MenuItem
                    divider
                    sx={{
                      fontWeight: 'bold',
                      bgcolor:
                        allSelected || someSelected
                          ? 'action.selected'
                          : 'inherit',
                      cursor: 'pointer',
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleSelectAll(e);
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        width: '100%',
                      }}
                    >
                      <CustomCheckbox
                        id="select-all-checkbox"
                        checked={allSelected}
                        indeterminate={someSelected}
                      />
                      <Box sx={{ flex: 1 }}>Select All</Box>
                    </Box>
                  </MenuItem>
                </div>
              )}

              {loading ? (
                <MenuItem
                  disabled
                  sx={{ display: 'flex', justifyContent: 'center' }}
                >
                  <CircularProgress size={24} color="primary" />
                </MenuItem>
              ) : filteredOptions.length === 0 ? (
                <MenuItem disabled>{isCustomEmptyMessage ? customEmptyMessage : 'No results found'}</MenuItem>
              ) : (
                filteredOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        width: '100%',
                      }}
                    >
                      {isMultiple && (
                        <CustomCheckbox
                          id={`${option.value}-checkbox`}
                          checked={selectedValue.includes(option.value)}
                        />
                      )}
                      <Box sx={{ flex: 1 }}>{option.label}</Box>
                      {option.maintenance && (
                        <Box
                          sx={{
                            bgcolor: 'orange',
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            flexShrink: 0,
                          }}
                        />
                      )}
                    </Box>
                  </MenuItem>
                ))
              )}
            </Select>

            {/* Clear Icon */}
            {allowClear && hasValue && !disabled && !hideSelectedValues && (
              <IconButton
                onClick={handleClear}
                size="small"
                sx={{
                  position: 'absolute',
                  right: size === 'small' ? 32 : 40, // Adjust based on dropdown arrow
                  top: '50%',
                  transform: 'translateY(-50%)',
                  padding: '2px',
                  '&:hover': {
                    backgroundColor: 'rgba(0, 0, 0, 0.04)',
                  },
                }}
              >
                <ClearIcon
                  sx={{
                    fontSize: '20px !important',
                    color: 'rgba(0, 0, 0, 0.54)',
                  }}
                />
              </IconButton>
            )}
          </Box>
          {
            helperText && (
              <FormHelperText sx={{ color: 'red' }}>{helperText}</FormHelperText>
            )
          }
          
        </FormControl>
      </Box>
      {IsTag && (
        <>
          {value.map((item) => (
            <Chip
              key={item?.value}
              label={item?.label}
              variant="filled"
              size="small"
              sx={{ mr: 3, mt: 2 }}
              onDelete={() => handleDelete(item)}
            />
          ))}
        </>
      )}
    </>
  );
};

CustomSelect.propTypes = {
  label: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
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
  id: PropTypes.string,
  required: PropTypes.bool,
  name: PropTypes.string,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  IconComponent: PropTypes.elementType,
  onBlur: PropTypes.func,
  disabled: PropTypes.bool,
  labelId: PropTypes.string,
  loading: PropTypes.bool,
  onFocus: PropTypes.func,
  onOpen: PropTypes.func,
  maxWidth: PropTypes.number,
  IsTag: PropTypes.bool,
  helperText: PropTypes.string,
  error: PropTypes.bool,
  allowClear: PropTypes.bool,
  showSelectAll: PropTypes.bool,
  searchable: PropTypes.bool,
  hideSelectedValues: PropTypes.bool,
  isCustomEmptyMessage: PropTypes.bool,
  customEmptyMessage: PropTypes.string,
};

export default CustomSelect;

import { InputAdornment } from '@mui/material';
import { Search } from 'lucide-react';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import CustomInput from "../CustomInput"
import CustomLabel from "../CustomLabel"

const CustomSearchBar = ({
  onChange,
  value,
  maxWidth = '100%',
  ref,
  autoFocus = false,
  size = 'large',
  isLabel = false,
  label = 'Search',
  onSearchIconClick,
}) => {
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );
  return (
    <>
      {isLabel && (
        <CustomLabel
          label={label}
          size={size}
        />
      )}
      <CustomInput
        variant="outlined"
        className="noBottomMargin"
        size={size}
        placeholder="Search"
        sx={{ mr: 2, mb: 0, width: maxWidth }}
        InputProps={{
          startAdornment: (
            <InputAdornment
              position="start"
              sx={
                currentLanguage === 'ar'
                  ? { marginRight: '0 !important', marginLeft: '0 !important' }
                  : { marginLeft: '-14px' }
              }
            >
              <Search 
                size={20}
                onClick={() => onSearchIconClick && onSearchIconClick()}
                style={{ cursor: onSearchIconClick ? 'pointer' : 'default' }}
              />
            </InputAdornment>
          ),
        }}
        onChange={onChange}
        value={value}
        ref={ref}
        autoFocus={autoFocus}
      />
    </>
  );
};

CustomSearchBar.propTypes = {
  onChange: PropTypes.func,
  maxWidth: PropTypes.string,
  value: PropTypes.string,
  ref: PropTypes.object,
  autoFocus: PropTypes.bool,
  size: PropTypes.string,
  isLabel: PropTypes.bool,
  label: PropTypes.string,
  onSearchIconClick: PropTypes.func,
};

export default CustomSearchBar;

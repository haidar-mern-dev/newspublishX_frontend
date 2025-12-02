import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { MoreHorizontal } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';
import CustomIconButton from '../CustomIconButton';

const ITEM_HEIGHT = 48;

const CustomMoreIconDropdown = ({
  options = [],
  onOptionSelect,
  className,
  size = 'medium',
  icon: Icon = MoreHorizontal,
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleOptionClick = (option) => {
    if (onOptionSelect) {
      onOptionSelect(option);
    }
    handleClose();
  };

  return (
    <>
      <CustomIconButton
        aria-label="more"
        id="long-button"
        aria-controls={open ? 'long-menu' : undefined}
        aria-expanded={open ? 'true' : undefined}
        aria-haspopup="true"
        onClick={handleClick}
        size={size}
        color={open ? 'primary' : 'secondary'}
        sx={{
          padding: '0',
        }}
        className={className}
      >
        <Icon size={16} />
      </CustomIconButton>
      <Menu
        id="long-menu"
        MenuListProps={{
          'aria-labelledby': 'long-button',
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        PaperProps={{
          style: {
            maxHeight: ITEM_HEIGHT * 4.5,
            width: '20ch',
          },
        }}
      >
        {options.map((option) => (
          <MenuItem
            sx={{
              fontSize: '14px',
              fontWeight: 400,
              lineHeight: '20px',
              letterSpacing: '0.25px',
            }}
            key={option}
            onClick={() => handleOptionClick(option)}
          >
            {option}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

CustomMoreIconDropdown.propTypes = {
  options: PropTypes.array,
  onOptionSelect: PropTypes.func,
  className: PropTypes.string,
  icon: PropTypes.elementType,
  size: PropTypes.string,
};

export default CustomMoreIconDropdown;

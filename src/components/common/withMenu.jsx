import MoreVertIcon from '@mui/icons-material/MoreVert';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { CustomIconButton } from '../ui';

const ITEM_HEIGHT = 48;

const MoreOptionMenu = ({ options = [], onOptionSelect, className }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleOptionClick = (option) => {
    handleClose();
    if (onOptionSelect) {
      onOptionSelect(option);
    }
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
        size="medium"
        className={className}
      >
        <MoreVertIcon />
      </CustomIconButton>
      <Menu
        id="long-menu"
        MenuListProps={{
          'aria-labelledby': 'long-button',
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          style: {
            maxHeight: ITEM_HEIGHT * 4.5,
            width: '20ch',
          },
        }}
      >
        {options.map((option) => (
          <MenuItem key={option} onClick={() => handleOptionClick(option)}>
            {option}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

MoreOptionMenu.propTypes = {
  options: PropTypes.arrayOf(PropTypes.string),
  onOptionSelect: PropTypes.func,
  className: PropTypes.string,
};

export default MoreOptionMenu;

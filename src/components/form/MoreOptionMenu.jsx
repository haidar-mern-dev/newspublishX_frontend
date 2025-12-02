import MoreVertIcon from '@mui/icons-material/MoreVert';
import { CircularProgress } from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { CustomIconButton } from '../ui';

const ITEM_HEIGHT = 48;

const MoreOptionMenu = ({ options = [], setOptions, loading, onOptionSelect, className, fetchOptions }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    fetchOptions();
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
        size="medium"
        sx={{
          padding: '0',
        }}
        className={className}
      >
        <MoreVertIcon sx={{fontSize: '16px !important'}} />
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
        {loading ? (
          <MenuItem sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <CircularProgress size={20} />
          </MenuItem>
        ) : (
          options?.map((option) => (
            <MenuItem
            sx={{
              fontSize: '14px',
              fontWeight: 400,
              lineHeight: '20px',
              letterSpacing: '0.25px',
              whiteSpace: 'normal',
            }}
            key={option?.id}
            onClick={() => handleOptionClick(option)}
          >
            {option.label}
          </MenuItem>
        )))}
      </Menu>
    </>
  );
};

MoreOptionMenu.propTypes = {
  options: PropTypes.array.isRequired,
  setOptions: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  onOptionSelect: PropTypes.func.isRequired,
  className: PropTypes.string,
  fetchOptions: PropTypes.func.isRequired,
};

export default MoreOptionMenu;

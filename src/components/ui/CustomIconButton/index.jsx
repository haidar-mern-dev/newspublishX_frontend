import { CircularProgress, IconButton } from '@mui/material';
import PropTypes from 'prop-types';

const CustomIconButton = ({
  children,
  color = 'primary',
  size = 'medium',
  disabled = false,
  onClick,
  loading = false, 
  ...props
}) => {
  return (
    <IconButton
      color={color}
      size={size}
      disabled={disabled}
      onClick={onClick}
      {...props}
      loadingindicator={
        <CircularProgress
          color={color === 'primary' ? 'info' : color}
          size={size === 'small' ? '12px' : size === 'large' ? '24px' : '20px'}
        />
      }
    >
      {children}
    </IconButton>
  );
};

CustomIconButton.propTypes = {
  children: PropTypes.node.isRequired,
  color: PropTypes.oneOf([
    'primary',
    'secondary',
    'error',
    'warning',
    'info',
    'success',
    'default',
    'inherit',
  ]),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  loading: PropTypes.bool,
};

export default CustomIconButton;

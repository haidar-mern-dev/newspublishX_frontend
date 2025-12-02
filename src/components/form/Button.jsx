import Button from '@mui/material/Button';
import PropTypes from 'prop-types';

const CustomButton = ({ variant, color, size, children, ...props }) => {
  return (
    <Button
      variant={variant}
      color={color}
      size={size}
      {...props}
      disableRipple
    >
      {children}
    </Button>
  );
};

CustomButton.propTypes = {
  variant: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.string,
  children: PropTypes.node,
};

export default CustomButton;

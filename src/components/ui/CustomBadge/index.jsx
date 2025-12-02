import { Chip } from '@mui/material';
import PropTypes from 'prop-types';

const CustomBadge = ({
  label,
  color = 'primary',
  variant = 'outlined',
  extraStyles,
  ...props
}) => {
  const customStyles = {
    borderColor: color || '#9C27B0',
    color: color || '#9C27B0',
    '&.MuiChip-filled': {
      backgroundColor: color || '#9C27B0',
      color: '#fff',
    },
  };

  return (
    <Chip
      label={label}
      color={
        ['primary', 'error', 'success', 'warning', 'secondary'].includes(color)
          ? color
          : undefined
      }
      variant={variant}
      {...props}
      sx={{
        ...customStyles,
        ...extraStyles,
      }}
    />
  );
};

CustomBadge.propTypes = {
  label: PropTypes.string.isRequired,
  color: PropTypes.string,
  variant: PropTypes.oneOf(['outlined', 'filled', 'standard']),
  size: PropTypes.oneOf(['small', 'medium']),
  className: PropTypes.string,
  extraStyles: PropTypes.object,
};

export default CustomBadge;

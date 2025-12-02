import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import { AlertTriangle, ThumbsUp } from 'lucide-react';
import PropTypes from 'prop-types';

const CustomNotice = ({
  severity,
  variant,
  text,
  onClose,
  sx = {},
  ...props
}) => {
  return (
    <Stack sx={{ width: '100%' }}>
      <Alert
        severity={severity}
        variant={variant}
        onClick={onClose}
        sx={sx}
        iconMapping={{
          success: <ThumbsUp fontSize="inherit" />,
          error: <AlertTriangle fontSize="inherit" />,
          warning: <AlertTriangle fontSize="inherit" />,
        }}
        {...props}
      >
        {text}
      </Alert>
    </Stack>
  );
};

CustomNotice.propTypes = {
  severity: PropTypes.string,
  variant: PropTypes.string,
  text: PropTypes.string,
  icon: PropTypes.bool,
  onClose: PropTypes.func,
  sx: PropTypes.object,
};
export default CustomNotice;

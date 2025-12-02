import { Box, CircularProgress, Typography } from '@mui/material';
import PropTypes from 'prop-types';

const ProgressElement = ({
  size = 40,
  thickness = 3.6,
  message = 'Loading...',
}) => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      sx={{ minHeight: '100%' }}
    >
      <CircularProgress size={size} thickness={thickness} />
      <Typography variant="body2" sx={{ marginTop: 1 }}>
        {message}
      </Typography>
    </Box>
  );
};

ProgressElement.propTypes = {
  size: PropTypes.number,
  thickness: PropTypes.number,
  message: PropTypes.string,
};

export default ProgressElement;

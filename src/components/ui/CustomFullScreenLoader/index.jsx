import { Box, CircularProgress } from '@mui/material';
import PropTypes from 'prop-types';

const CustomFullScreenLoader = ({ isLoading }) => {
  return (
    isLoading && (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 9999,
        }}
      >
        <Box className="white-spinner">
          <CircularProgress size={50} />
        </Box>
      </Box>
    )
  );
};

CustomFullScreenLoader.propTypes = {
  isLoading: PropTypes.bool.isRequired,
};

export default CustomFullScreenLoader;

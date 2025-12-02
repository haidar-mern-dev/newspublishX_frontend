import { Box } from '@mui/material';
import PropTypes from 'prop-types';

const CustomSeperator = ({ width, height, color, minHeight }) => {
  return (
    <Box
      sx={{
        display: 'block',
        width: width,
        height: height,
        minHeight: minHeight || 'auto',
        backgroundColor: color,
      }}
    ></Box>
  );
};

CustomSeperator.propTypes = {
  width: PropTypes.string.isRequired,
  height: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  minHeight: PropTypes.string,
};

export default CustomSeperator;

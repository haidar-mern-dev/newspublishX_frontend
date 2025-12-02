import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import PropTypes from 'prop-types';

function valuetext(value) {
  return `${value}`;
}
const CustomSlider = ({
  color = 'primary',
  size = 'medium',
  label = 'Slider',
}) => {
  return (
    <Box sx={{ width: '100%' }}>
      <Slider
        aria-label={label}
        defaultValue={30}
        getAriaValueText={valuetext}
        color={color}
        size={size}
      />
    </Box>
  );
};

CustomSlider.propTypes = {
  color: PropTypes.string,
  size: PropTypes.string,
  label: PropTypes.string,
};

export default CustomSlider;

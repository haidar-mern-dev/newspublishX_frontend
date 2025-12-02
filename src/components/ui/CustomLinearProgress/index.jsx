import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import PropTypes from 'prop-types';

const CustomLinearProgress = ({ value }) => {
  let color;
  if (value <= 30) {
    color = 'red';
  } else if (value <= 50) {
    color = 'orange';
  } else if (value <= 80) {
    color = '#FFD700';
  } else {
    color = '#008000';
  }

  return (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <Box sx={{ width: '100%', mr: 1 }}>
        <LinearProgress
          variant="determinate"
          value={value}
          sx={{
            height: '10px',
            backgroundColor: '#e0e0e0',
            '& .MuiLinearProgress-bar': {
              backgroundColor: color,
            },
          }}
        />
      </Box>
      <Box sx={{ minWidth: 35 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {`${Math.round(value)}%`}
        </Typography>
      </Box>
    </Box>
  );
};

CustomLinearProgress.propTypes = {
  value: PropTypes.number.isRequired,
};

export default CustomLinearProgress;

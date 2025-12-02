import { Box, Typography } from '@mui/material';

const ShimmerItem = ({ isTop }) => (
  <Box className="wave-item">
    {isTop && (
      <Typography
        variant="h5"
        className="text-shimmer"
        sx={{ fontWeight: 700, color: '#292B33' }}
      >
        &nbsp;
      </Typography>
    )}
    <Box className="wave-wrapper">
      <Typography
        className="text-shimmer"
        variant="subtitle2"
        sx={{ fontWeight: 600, color: '#6B6F80', marginBottom: '10px' }}
      >
        &nbsp;
      </Typography>
      <Typography
        className="text-shimmer"
        variant="h5"
        sx={{ fontWeight: 600 }}
      >
        &nbsp;
      </Typography>
    </Box>
  </Box>
);

export const StatisticsShimmer = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
    <Box sx={{ display: 'flex', flexWrap: 'wrap', margin: '0 -12px 0' }}>
      {[...Array(2)].map((_, index) => (
        <ShimmerItem key={index} isTop={true} />
      ))}
      {[...Array(6)].map((_, index) => (
        <ShimmerItem key={index} isTop={false} />
      ))}
    </Box>
  </Box>
);

export const AnalyticsShimmer = () => (
  <Box
    sx={{
      height: '450px',
      backgroundColor: '#f0f0f0',
      borderRadius: '8px',
    }}
  >
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        flexGrow: 1,
      }}
    >
      <Box
        sx={{
          width: '100%',
          height: '450px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          position: 'relative',
          overflow: 'hidden',
        }}
      ></Box>
    </Box>
  </Box>
);

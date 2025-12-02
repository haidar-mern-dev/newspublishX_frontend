import { Box, Card, CardContent, Stack } from '@mui/material';
import PropTypes from 'prop-types';
import styles from './MediaCard.module.scss';

const MediaCardShimmer = ({ listMode = 'grid', hideFeatures = false }) => {
  const shimmerStyle = {
    background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
    borderRadius: '4px',
  };

  const renderCardHeaderShimmer = () => (
    !hideFeatures && (
      <Box className={styles.cardHead}>
        <Box
          sx={{ display: 'flex', alignItems: 'center' }}
          className="ar-md-ticks"
        >
          {/* Checkbox shimmer */}
          <Box
            sx={{
              width: '20px',
              height: '20px',
              mr: 2,
              ...shimmerStyle,
            }}
          />
          {/* Media ID shimmer */}
          <Box
            sx={{
              height: '14px',
              width: '60px',
              ...shimmerStyle,
            }}
          />
        </Box>

        {/* More options menu shimmer */}
        <Box
          sx={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            ...shimmerStyle,
          }}
        />
      </Box>
    )
  );

  const renderMediaImageShimmer = () => (
    <Box
      sx={{
        width: listMode === 'grid' ? '100%' : '172px',
        height: listMode === 'grid' ? '200px' : '120px',
        marginRight: listMode === 'grid' ? '' : '16px',
        ...shimmerStyle,
      }}
      className={`pointer ${styles.cardImage}`}
    />
  );

  const renderMediaContentShimmer = () => (
    <Box sx={{ marginBottom: '8px', marginTop: '4px' }}>
      {/* Media title shimmer */}
      <Box
        sx={{
          height: '20px',
          width: '80%',
          mb: 1,
          ...shimmerStyle,
        }}
      />
      
      {/* Created date shimmer */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          mb: 1,
        }}
      >
        <Box
          sx={{
            width: '14px',
            height: '14px',
            ...shimmerStyle,
          }}
        />
        <Box
          sx={{
            height: '14px',
            width: '140px',
            ...shimmerStyle,
          }}
        />
      </Box>

      {/* Captured date shimmer */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          mb: 1,
        }}
      >
        <Box
          sx={{
            width: '14px',
            height: '14px',
            ...shimmerStyle,
          }}
        />
        <Box
          sx={{
            height: '14px',
            width: '120px',
            ...shimmerStyle,
          }}
        />
      </Box>
    </Box>
  );

  const renderMediaMetaShimmer = () => (
    <Box sx={{ mt: listMode === 'grid' ? '0' : 3 }}>
      {/* File size shimmer */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          mb: 2,
        }}
      >
        <Box
          sx={{
            width: '16px',
            height: '16px',
            ...shimmerStyle,
          }}
        />
        <Box
          sx={{
            height: '14px',
            width: '80px',
            ...shimmerStyle,
          }}
        />
      </Box>

      {/* Status badge shimmer */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: '4px',
        }}
      >
        <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
          <Box
            sx={{
              height: '20px',
              width: '70px',
              borderRadius: '10px',
              ...shimmerStyle,
            }}
          />
        </Stack>
      </Box>
    </Box>
  );

  const renderActionButtonsShimmer = () => (
    !hideFeatures && (
      <Box
        sx={{
          display: 'flex',
          gap: '12px',
          marginTop: '12px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box>
          {/* Action button shimmer */}
          <Box
            sx={{
              height: '32px',
              width: '80px',
              borderRadius: '4px',
              ...shimmerStyle,
            }}
          />
        </Box>

        {/* Info button shimmer */}
        <Box
          sx={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            ...shimmerStyle,
          }}
        />
      </Box>
    )
  );

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent
        className={styles.cardContent}
        sx={{ display: 'flex', flexDirection: 'column' }}
      >
        {renderCardHeaderShimmer()}
        
        <Box sx={{ flexGrow: 1, display: listMode === 'grid' ? '' : 'flex' }}>
          {renderMediaImageShimmer()}
          {renderMediaContentShimmer()}
        </Box>
        
        {renderMediaMetaShimmer()}
        {renderActionButtonsShimmer()}
      </CardContent>
      
      {/* Add shimmer animation keyframes */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </Card>
  );
};

MediaCardShimmer.propTypes = {
  listMode: PropTypes.string,
  hideFeatures: PropTypes.bool,
};

export default MediaCardShimmer;

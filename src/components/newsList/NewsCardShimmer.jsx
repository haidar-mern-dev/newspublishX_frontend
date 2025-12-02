import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import styles from './NewsList.module.scss';

const NewsCardShimmer = ({ layout = 'list', hideFeatures = false }) => {
  const shimmerStyle = {
    background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
    borderRadius: '4px',
  };

  const renderCardHeaderShimmer = () => (
    !hideFeatures && (
      <Box className={styles.newsCheckHeader}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            flexWrap: 'wrap',
          }}
          className="ar-gap-ticks"
        >
          {/* Checkbox shimmer */}
          <Box
            sx={{
              width: '20px',
              height: '20px',
              marginLeft: '-4px',
              ...shimmerStyle,
            }}
          />
          {/* Separator */}
          <Box
            sx={{
              width: '1px',
              height: '16px',
              backgroundColor: '#e0e0e0',
            }}
          />
          {/* Created date shimmer */}
          <Box
            sx={{
              height: '14px',
              width: '180px',
              ...shimmerStyle,
            }}
          />
        </Box>
        {layout === 'grid' && (
          <Box
            sx={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              ...shimmerStyle,
            }}
          />
        )}
      </Box>
    )
  );

  const renderNewsContentShimmer = () => {
    if (layout === 'list') {
      return (
        <Box sx={{ display: 'flex', gap: 3 }}>
          {/* Image placeholder for list view */}
          <Box className={styles.newsCheckImage} sx={{ maxWidth: '250px' }}>
            <Box
              sx={{
                width: '100%',
                height: '150px',
                ...shimmerStyle,
              }}
            />
          </Box>
          <Box sx={{ width: 'calc(100% - 250px)' }}>
            {renderNewsTextShimmer()}
          </Box>
        </Box>
      );
    }

    return (
      <>
        {/* Headline shimmer */}
        <Box
          sx={{
            height: '20px',
            width: '80%',
            mb: 1,
            ...shimmerStyle,
          }}
        />
        <Box>
          {renderNewsTextShimmer()}
        </Box>
      </>
    );
  };

  const renderNewsTextShimmer = () => (
    <>
      {/* Provider name shimmer */}
      <Box
        sx={{
          height: '16px',
          width: '120px',
          mb: 1,
          ...shimmerStyle,
        }}
      />
      {/* Content shimmer */}
      <Box
        sx={{
          height: '16px',
          width: '100%',
          mb: 1,
          ...shimmerStyle,
        }}
      />
      <Box
        sx={{
          height: '16px',
          width: '70%',
          mb: 2,
          ...shimmerStyle,
        }}
      />
    </>
  );

  const renderNewsInfoShimmer = () => (
    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
      {/* Word count shimmer */}
      <Box
        sx={{
          height: '14px',
          width: '80px',
          ...shimmerStyle,
        }}
      />
      {/* Provider shimmer */}
      <Box
        sx={{
          height: '14px',
          width: '100px',
          ...shimmerStyle,
        }}
      />
      {/* Image info shimmer */}
      <Box
        sx={{
          height: '14px',
          width: '60px',
          ...shimmerStyle,
        }}
      />
    </Box>
  );

  const renderBadgesShimmer = () => (
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
     
        {/* News badge shimmer */}
        <Box
          sx={{
            height: '20px',
            width: '50px',
            borderRadius: '10px',
            ...shimmerStyle,
          }}
        />
   
    </Box>
  );

  const renderActionButtonsShimmer = () => (
    <Box className={styles.actionControls}>
      {!hideFeatures && (
        <>
          {/* Download button shimmer */}
          <Box
            sx={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              ...shimmerStyle,
            }}
          />
          {/* Delete button shimmer */}
          <Box
            sx={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              ...shimmerStyle,
            }}
          />
          {/* Convert button shimmer */}
          <Box
            sx={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              ...shimmerStyle,
            }}
          />
        </>
      )}
    </Box>
  );

  const renderMinimalLayoutShimmer = () => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      {/* Checkbox shimmer */}
      <Box
        sx={{
          width: '20px',
          height: '20px',
          minWidth: '20px',
          borderRadius: '2px',
          ...shimmerStyle,
        }}
      />
      {/* Text content shimmer */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        <Box
          sx={{
            height: '16px',
            width: '75%',
            ...shimmerStyle,
          }}
        />
        <Box
          sx={{
            height: '12px',
            width: '55%',
            ...shimmerStyle,
          }}
        />
      </Box>
      {/* Action buttons shimmer */}
      <Box sx={{ display: 'flex', gap: '12px' }}>
        {[1, 2, 3].map((index) => (
          <Box
            key={index}
            sx={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              ...shimmerStyle,
            }}
          />
        ))}
      </Box>
    </Box>
  );


  return (
    <Box
      className={styles.newsCardWrap}
      sx={{
        background: '#ffffff',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '16px',
      }}
    >
      {layout === 'minimal' ? (
        renderMinimalLayoutShimmer()
      ) : (
        <>
          {renderCardHeaderShimmer()}
          {renderNewsContentShimmer()}
          {renderNewsInfoShimmer()}
          
          <Box
            className={styles.newsInfo}
            sx={{
              justifyContent: 'space-between',
              flexWrap: hideFeatures ? 'nowrap' : '',
              mt: 2,
            }}
          >
            {renderBadgesShimmer()}

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '2px',
                flexWrap: hideFeatures ? 'nowrap' : 'wrap',
                width: '100%',
                justifyContent: 'flex-end',
              }}
            >
              {renderActionButtonsShimmer()}
            </Box>
          </Box>
        </>
      )}
      
      <style>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </Box>
  );
};

NewsCardShimmer.propTypes = {
  layout: PropTypes.string,
  hideFeatures: PropTypes.bool,
};

export default NewsCardShimmer;

import { Box, Card, CardContent, CardActions, Stack } from '@mui/material';
import PropTypes from 'prop-types';
import styles from './storyCard.module.scss';

const StoryCardShimmer = ({ layout = 'default' }) => {
  const shimmerStyle = {
    background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
    borderRadius: '4px',
  };

  const renderCardHeaderShimmer = () => (
    <Box
      className={styles.cardHead}
      style={layout === 'minimal' ? { height: '100%' } : {}}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
        }}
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
        {/* Publication info shimmer */}
        <Box
          sx={{
            height: '14px',
            width: '200px',
            ...shimmerStyle,
          }}
        />
      </Box>
    </Box>
  );

  const renderStoryContentShimmer = () => (
    <Box sx={{ mb: 2 }}>
      {/* Story title shimmer */}
      <Box
        sx={{
          height: '24px',
          width: '80%',
          mb: 1,
          ...shimmerStyle,
        }}
      />
      {/* Story subtitle shimmer */}
      <Box
        sx={{
          height: '16px',
          width: '60%',
          mb: 2,
          ...shimmerStyle,
        }}
      />
      {/* Story body shimmer */}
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
          mb: 1,
          ...shimmerStyle,
        }}
      />
      <Box
        sx={{
          height: '16px',
          width: '50%',
          ...shimmerStyle,
        }}
      />
    </Box>
  );

  const renderStoryImagesShimmer = () => (
    <Box
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px',
        mb: 2,
      }}
    >
      {/* Image placeholders */}
      {[1, 2, 3].map((index) => (
        <Box
          key={index}
          sx={{
            width: '80px',
            height: '80px',
            borderRadius: 1,
            ...shimmerStyle,
          }}
        />
      ))}
    </Box>
  );

  const renderStoryMetaShimmer = () => (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        my: 2,
        gap: 2,
      }}
      className="briefDesc ar-brief-desc"
    >
      {/* Created date shimmer */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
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
            width: '180px',
            ...shimmerStyle,
          }}
        />
      </Box>

      {/* Last edited shimmer */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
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
            width: '160px',
            ...shimmerStyle,
          }}
        />
      </Box>
    </Box>
  );

  const renderStatusBadgeShimmer = () => (
    <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
      <Box
        sx={{
          height: '24px',
          width: '80px',
          borderRadius: '12px',
          ...shimmerStyle,
        }}
      />
    </Stack>
  );

  const renderActionButtonsShimmer = () => (
    <Box className="ar-btns-sty" sx={{ display: 'flex', gap: '12px' }}>
      {/* Action buttons shimmer */}
      {[1, 2, 3].map((index) => (
        <Box
          key={index}
          sx={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            ...shimmerStyle,
          }}
        />
      ))}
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
    <Card
      sx={{
        height: '100%',
        border: '1px solid #f0f0f0',
        backgroundColor: '#ffffff',
      }}
    >
      <CardContent className={styles.storyCard}>
        <Box
          sx={{
            height: '100%',
            flexGrow: 1,
          }}
        >
          <Box
            sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}
          >
            {layout !== 'minimal' && (
              <>
                <Box sx={{ flexGrow: 1 }}>
                  {renderCardHeaderShimmer()}
                  <Box>{renderStoryContentShimmer()}</Box>
                  <Box>{renderStoryImagesShimmer()}</Box>
                </Box>
                <Box>
                  <Box>{renderStoryMetaShimmer()}</Box>
                  <CardActions
                    sx={{ padding: '0px', flexWrap: 'wrap', gap: 1 }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        flexGrow: 1,
                      }}
                      className="br"
                    >
                      {renderStatusBadgeShimmer()}
                      <Box
                        sx={{
                          height: '14px',
                          width: '60px',
                          ml: 6,
                          ...shimmerStyle,
                        }}
                        className="ar-words-gap"
                      />
                    </Box>
                    {renderActionButtonsShimmer()}
                  </CardActions>
                </Box>
              </>
            )}
            {layout === 'minimal' && (
              <Box sx={{ flexGrow: 1 }}>
                {renderMinimalLayoutShimmer()}
              </Box>
            )}
          </Box>
        </Box>
      </CardContent>
      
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
    </Card>
  );
};

StoryCardShimmer.propTypes = {
  layout: PropTypes.string,
};

export default StoryCardShimmer;

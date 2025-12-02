import { Box, Typography, IconButton } from '@mui/material';
import { Play, Video } from 'lucide-react';
import PropTypes from 'prop-types';
import * as UiComponents from '../ui';

const VideoMediaItem = ({ media, onPlayClick }) => {
  // Extract video thumbnail or show video placeholder
  const getVideoThumbnail = () => {
    const videoUrl = media?.media;
    
    // For YouTube videos
    if (videoUrl?.includes('youtube.com') || videoUrl?.includes('youtu.be')) {
      const videoId = extractYoutubeVideoId(videoUrl);
      if (videoId) {
        return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
      }
    }
    
    // For Vimeo videos
    if (videoUrl?.includes('vimeo.com')) {
      // Unfortunately we can't get Vimeo thumbnails directly without an API call
      // This would typically require a backend API to fetch the thumbnail
      return 'https://placehold.co/500x280/333/FFF?text=Vimeo+Video';
    }
    
    // For media.ccc.de videos
    if (videoUrl?.includes('media.ccc.de')) {
      return 'https://placehold.co/500x280/222/FFF?text=CCC+Video';
    }
    
    // Default placeholder for videos
    return 'https://placehold.co/500x280/444/FFF?text=Video';
  };
  
  // Helper function to extract YouTube video ID
  const extractYoutubeVideoId = (url) => {
    if (!url) return null;
    
    // For youtube.com/watch?v=VIDEO_ID format
    const watchRegex = /youtube\.com\/watch\?v=([^&]+)/;
    const watchMatch = url.match(watchRegex);
    if (watchMatch) return watchMatch[1];
    
    // For youtu.be/VIDEO_ID format
    const shortRegex = /youtu\.be\/([^?]+)/;
    const shortMatch = url.match(shortRegex);
    if (shortMatch) return shortMatch[1];
    
    return null;
  };

  return (
    <Box position="relative" sx={{ cursor: 'pointer' }} onClick={onPlayClick}>
      <UiComponents.CustomImage
        src={getVideoThumbnail()}
        className="fullWidth"
        alt={media?.name || 'Video'}
        onError={(e) => {
          e.target.src = 'https://placehold.co/500x280/444/FFF?text=Video';
        }}
        sx={{ 
          borderRadius: '4px',
          aspectRatio: '16/9',
          objectFit: 'cover'
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
          borderRadius: '4px',
        }}
      >
        <IconButton
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.3)',
            },
            padding: '12px',
          }}
        >
          <Play size={24} color="#ffffff" />
        </IconButton>
      </Box>
      <Box
        sx={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          color: 'white',
          padding: '4px 8px',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          fontSize: '12px',
        }}
      >
        <Video size={12} />
        <span>Video</span>
      </Box>
      <Typography 
        variant="body2" 
        color="text.secondary" 
        sx={{ mt: 1 }}
      >
        {media?.name || 'Video'}
      </Typography>
    </Box>
  );
};

VideoMediaItem.propTypes = {
  media: PropTypes.object.isRequired,
  onPlayClick: PropTypes.func.isRequired,
};

export default VideoMediaItem; 
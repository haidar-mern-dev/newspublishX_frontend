import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import ReusableModal from '../common/ReusableModal';

// Lazy load video.js and CSS only when needed
let videojs = null;
let videojsLoaded = false;
let videojsLoading = false;

// Custom CSS for VideoJS to hide caption-related UI
const videoJsStyles = `
  .video-js .vjs-text-track-display,
  .video-js .vjs-captions-button,
  .video-js .vjs-subs-caps-button,
  .video-js .vjs-resolution-button {
    display: none !important;
  }
  
  .video-js .vjs-control-bar {
    background-color: rgba(0, 0, 0, 0.7);
  }
  
  .video-js .vjs-big-play-button {
    background-color: rgba(0, 0, 0, 0.6);
    border-radius: 50%;
    border: 2px solid white;
    width: 80px;
    height: 80px;
    line-height: 76px;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
  }
`;

// Optimized Video.js loader
const loadVideoJs = async () => {
  if (videojsLoaded) return videojs;
  if (videojsLoading) {
    // Wait for existing load to complete
    while (videojsLoading) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    return videojs;
  }

  videojsLoading = true;
  
  try {
    // Load Video.js and CSS in parallel
    const [videojsModule] = await Promise.all([
      import('video.js'),
      import('video.js/dist/video-js.css')
    ]);
    
    videojs = videojsModule.default;
    videojsLoaded = true;
    videojsLoading = false;
    return videojs;
  } catch (error) {
    videojsLoading = false;
    throw error;
  }
};

// Helper function to convert media.ccc.de URL to embed URL
const getEmbedUrl = (url) => {
  if (!url) return null;
  
  // Handle YouTube URLs
  if (url.includes('youtube.com/watch')) {
    const videoId = new URL(url).searchParams.get('v');
    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}?cc_load_policy=0&modestbranding=1&rel=0`;
    }
  }
  
  if (url.includes('youtu.be')) {
    const parts = url.split('/');
    const videoId = parts[parts.length - 1].split('?')[0];
    return `https://www.youtube.com/embed/${videoId}?cc_load_policy=0&modestbranding=1&rel=0`;
  }
  
  // Handle Vimeo URLs
  if (url.includes('vimeo.com')) {
    const vimeoId = url.split('/').pop();
    if (vimeoId && !isNaN(vimeoId)) {
      return `https://player.vimeo.com/video/${vimeoId}?texttrack=false`;
    }
  }
  
  // Handle media.ccc.de URLs
  if (url.includes('media.ccc.de/v/')) {
    const videoId = url.split('media.ccc.de/v/')[1];
    if (videoId) {
      return `https://media.ccc.de/v/${videoId}/oembed`;
    }
  }
  
  // Return original URL if no conversion is needed or possible
  return url;
};

// Check if URL is a direct video file
const isDirectVideo = (url) => {
  if (!url) return false;
  return /\.(mp4|webm|ogg)$/i.test(url);
};

const VideoPlayerPopup = ({ open, onClose, videoUrl, videoTitle }) => {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const [playerError, setPlayerError] = useState(false);
  const [videoJsLoaded, setVideoJsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Load video.js dynamically when needed
  useEffect(() => {
    if (open && isDirectVideo(videoUrl) && !videoJsLoaded) {
      setIsLoading(true);
      
      // Dynamically import video.js
      loadVideoJs().then(() => {
        setVideoJsLoaded(true);
        setIsLoading(false);
      }).catch(err => {
        console.error('Failed to load video.js:', err);
        setPlayerError(true);
        setIsLoading(false);
      });
    }
  }, [open, videoUrl, videoJsLoaded]);

  useEffect(() => {
    // Inject custom styles
    const styleEl = document.createElement('style');
    styleEl.textContent = videoJsStyles;
    document.head.appendChild(styleEl);

    return () => {
      // Clean up styles on unmount
      document.head.removeChild(styleEl);
    };
  }, []);

  useEffect(() => {
    if (!open || !videoUrl || !videoJsLoaded || isLoading) return;
    
    // Reset error state when URL changes
    setPlayerError(false);
    
    // For direct video files
    if (isDirectVideo(videoUrl)) {
      if (!videoRef.current) return;
      
      // Dispose of any existing player instance
      if (playerRef.current) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
      
      // Set up video.js
      const videoElement = videoRef.current;
      
      const videoJsOptions = {
        autoplay: false,
        controls: true,
        responsive: true,
        fluid: true,
        preload: 'auto',
        aspectRatio: '16:9',
        controlBar: {
          // Remove captions and quality settings
          captionsButton: false,
          subtitlesButton: false,
          chaptersButton: false,
          playbackRateMenuButton: false,
          qualitySelector: false,
        },
        html5: {
          vhs: {
            overrideNative: true,
          },
          nativeTextTracks: false,
        },
        sources: [
          {
            src: videoUrl,
            type: videoUrl.endsWith('.mp4') 
              ? 'video/mp4' 
              : videoUrl.endsWith('.webm') 
                ? 'video/webm' 
                : 'video/ogg',
          },
        ],
      };
      
      try {
        playerRef.current = videojs(videoElement, videoJsOptions);
        playerRef.current.on('error', () => {
          console.error('Video.js player error:', playerRef.current.error());
          setPlayerError(true);
        });
        playerRef.current.on('ready', () => {
          console.log('Video.js player ready');
        });
      } catch (error) {
        console.error('Error initializing video.js:', error);
        setPlayerError(true);
      }
    }
    
    return () => {
      // Clean up player on unmount or URL change
      if (playerRef.current) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
    };
  }, [videoUrl, open, videoJsLoaded, isLoading]);
  
  // Get the appropriate embed URL
  const embedUrl = getEmbedUrl(videoUrl);
  const directVideo = isDirectVideo(videoUrl);

  return (
    <ReusableModal
      open={open}
      handleClose={onClose}
      title={videoTitle || 'Video Player'}
      size={1000}
      extraClass="videoPlayerModal"
      showCloseIcon={true}
    >
      <Box sx={{ height: { xs: '50vh', md: '70vh' }, position: 'relative', mt: 2 }}>
        {isLoading ? (
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            height: '100%'
          }}>
            <Typography>Loading video player...</Typography>
          </Box>
        ) : directVideo ? (
          playerError ? (
            // Fallback to native HTML5 video when video.js fails
            <Box sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <video
                src={videoUrl}
                controls
                autoPlay
                style={{ maxWidth: '100%', maxHeight: '100%' }}
              >
                <source src={videoUrl} type={videoUrl.endsWith('.mp4') ? 'video/mp4' : 'video/webm'} />
                Your browser does not support HTML5 video.
              </video>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 2 }}>
                Using native video player (video.js failed to initialize)
              </Typography>
            </Box>
          ) : (
            <Box sx={{ width: '100%', height: '100%' }}>
              <video
                ref={videoRef}
                className="video-js vjs-big-play-centered"
                style={{ width: '100%', height: '100%' }}
                controls
                preload="auto"
              >
                <source src={videoUrl} type={videoUrl.endsWith('.mp4') ? 'video/mp4' : 'video/webm'} />
                Your browser does not support HTML5 video.
              </video>
            </Box>
          )
        ) : (
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            frameBorder="0"
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            style={{ border: 0 }}
          />
        )}
      </Box>
    </ReusableModal>
  );
};

VideoPlayerPopup.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  videoUrl: PropTypes.string,
  videoTitle: PropTypes.string,
};

export default VideoPlayerPopup; 
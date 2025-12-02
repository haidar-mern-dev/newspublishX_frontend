import { Box, Typography } from '@mui/material';
import { ZoomIn } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useRef, useEffect } from 'react';
import { toast } from 'sonner';
import { handleFocalPointChange } from '../../api/media';
import { useError } from '../../contexts/ErrorContext';
import * as UiComponents from '../ui';

const ImageMediaItem = ({ media, setZoomedImage }) => {
  const initialFocalPoint = { x: media?.focal_point?.x || 50, y: media?.focal_point?.y || 50 };
  const [focalPoint, setFocalPoint] = useState(initialFocalPoint); // 50% as center position
  const [isDragging, setIsDragging] = useState(false);
  const [showFocalPointInfo, setShowFocalPointInfo] = useState(false);
  const imageRef = useRef(null);
  const { handleApiError } = useError();

  const handleDragStart = (e) => {
    setIsDragging(true);
    e.preventDefault();
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    e.preventDefault();
  };

  const handleDrag = (e) => {
    if (!isDragging || !imageRef.current) return;

    const rect = imageRef.current.getBoundingClientRect();
    let clientX, clientY;

    if (e.type.includes('mouse')) {
      clientX = e.clientX;
      clientY = e.clientY;
    } else if (e.type.includes('touch')) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    }

    if (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    ) {
      return;
    }

    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;

    // Keep focal point within image boundaries
    const boundedX = Math.max(0, Math.min(100, x));
    const boundedY = Math.max(0, Math.min(100, y));

    setFocalPoint({ x: boundedX, y: boundedY });
  };

  const handleDragEnd = async () => {
  setIsDragging(false);

    const payload = {
      media_id: media?.id,
      focal_point: {
        x: parseInt(focalPoint.x),
        y: parseInt(focalPoint.y),
      },
    };

    if (isDragging) {
      const response = await handleFocalPointChange(payload, handleApiError);
      if (response?.success) {
        toast.success('Focal point set successfully');
      }

      setShowFocalPointInfo(true);
      setTimeout(() => {
        setShowFocalPointInfo(false);
      }, 4000);
    }
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleDrag);
      document.addEventListener('mouseup', handleDragEnd);
      document.addEventListener('touchmove', handleDrag, { passive: false });
      document.addEventListener('touchend', handleDragEnd);
    }

    return () => {
      document.removeEventListener('mousemove', handleDrag);
      document.removeEventListener('mouseup', handleDragEnd);
      document.removeEventListener('touchmove', handleDrag);
      document.removeEventListener('touchend', handleDragEnd);
    };
  }, [isDragging, focalPoint]);

  return (
    <>
      <Box position="relative" ref={imageRef}>
        <UiComponents.CustomImage
          src={media?.media}
          className="fullWidth"
          alt={media?.name}
        />
        <Box
          sx={{
            position: 'absolute',
            top: '8px',
            right: '0px',
            zIndex: 1000,
            cursor: 'pointer',
          }}
        >
          <ZoomIn
            size={16}
            color="blue"
            onClick={() => setZoomedImage(media?.media)}
          />
        </Box>
        <Box
          sx={{
            position: 'absolute',
            left: `${focalPoint.x}%`,
            top: `${focalPoint.y}%`,
            width: '30px',
            height: '30px',
            background: 'transparent',
            borderRadius: '50%',
            border: '3px solid red',
            transform: 'translate(-50%, -50%)',
            cursor: 'move',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 2,
          }}
          onMouseDown={handleDragStart}
          onTouchStart={handleTouchStart}
          aria-label="Focal point"
          title="Drag to set focal point"
        >
          <Box
            sx={{
              width: '15px',
              height: '15px',
              background: 'red',
              borderRadius: '50%',
            }}
          />
        </Box>
        {showFocalPointInfo && (
          <Box
            sx={{
              position: 'absolute',
              bottom: '8px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'rgba(0, 0, 0, 0.7)',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              zIndex: 3,
            }}
          >
            Focal point: x={Math.round(focalPoint.x)}, y=
            {Math.round(focalPoint.y)}
          </Box>
        )}
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        {media?.name || 'Default'}
      </Typography>
    </>
  );
};

ImageMediaItem.propTypes = {
  media: PropTypes.object.isRequired,
  setZoomedImage: PropTypes.func.isRequired,
};

export default ImageMediaItem;

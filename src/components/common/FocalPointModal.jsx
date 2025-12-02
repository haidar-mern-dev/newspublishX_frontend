import {
  Box,
  Slider,
  Button,
  Stack,
  CircularProgress,
  Typography,
} from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import ReusableModal from './ReusableModal';

const FocalPointModal = ({ imageUrl, open, onClose, onSave }) => {
  const [focusRadius, setFocusRadius] = useState(100);
  const [intensity, setIntensity] = useState(5); // blur radius
  const [focus, setFocus] = useState({ x: 400, y: 300 });
  const [isLoading, setIsLoading] = useState(true);
  const [canvasSize] = useState({ width: 800, height: 600 });
  const [cursor, setCursor] = useState('default');

  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const isDragging = useRef(false);

  // Draw the canvas with blurred and focused areas
  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas || !imageRef.current) return;

    const ctx = canvas.getContext('2d');
    const img = imageRef.current;

    // Clear the canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Calculate image dimensions to maintain aspect ratio
    const imgAspectRatio = img.width / img.height;
    const canvasAspectRatio = canvas.width / canvas.height;

    let drawWidth,
      drawHeight,
      offsetX = 0,
      offsetY = 0;

    if (imgAspectRatio > canvasAspectRatio) {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgAspectRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawHeight = canvas.height;
      drawWidth = canvas.height * imgAspectRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    }

    // First draw the blurred version of the entire image
    ctx.filter = `blur(${intensity}px)`;
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

    // Save the current state
    ctx.save();

    // Create a circular clipping path for the focused area
    ctx.beginPath();
    ctx.arc(focus.x, focus.y, focusRadius, 0, Math.PI * 2);
    ctx.clip();

    // Draw the original image within the clipped area
    ctx.filter = 'none';
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

    // Restore the context to draw outside the clipping path
    ctx.restore();

    // Draw the circle indicator
    ctx.beginPath();
    ctx.arc(focus.x, focus.y, focusRadius, 0, Math.PI * 2);
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  // Function to check if point is inside the circle
  const isPointInCircle = (x, y) => {
    const distance = Math.sqrt(
      Math.pow(x - focus.x, 2) + Math.pow(y - focus.y, 2)
    );
    return distance <= focusRadius;
  };

  // Load the image
  useEffect(() => {
    if (!open) return;

    setIsLoading(true);

    const img = new Image();

    img.onload = () => {
      imageRef.current = img;
      setIsLoading(false);
      setFocus({
        x: canvasSize.width / 2,
        y: canvasSize.height / 2,
      });
    };

    img.onerror = () => {
      console.error('Error loading image');
      setIsLoading(false);
    };

    img.src = imageUrl;
  }, [open, canvasSize, imageUrl]);

  useEffect(() => {
    if (!isLoading) {
      drawCanvas();
    }
  }, [focus, focusRadius, intensity, isLoading]);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;

    const handleMouseDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Check if click is inside the focus circle
      if (isPointInCircle(x, y)) {
        isDragging.current = true;
        setCursor('grabbing'); // Change cursor to grabbing when actively dragging
      }
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (isDragging.current) {
        // Keep circle within canvas bounds
        const boundedX = Math.max(
          focusRadius,
          Math.min(canvas.width - focusRadius, x)
        );
        const boundedY = Math.max(
          focusRadius,
          Math.min(canvas.height - focusRadius, y)
        );

        setFocus({ x: boundedX, y: boundedY });
      } else {
        // Update cursor based on hover state
        setCursor(isPointInCircle(x, y) ? 'grab' : 'default');
      }
    };

    const handleMouseUp = () => {
      if (isDragging.current) {
        isDragging.current = false;
        // Change cursor back to grab (still hovering over circle)
        setCursor('grab');
      }
    };

    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [focus, focusRadius]);

  const handleSave = () => {
    if (!canvasRef.current) return;

    try {
      const dataURL = canvasRef.current.toDataURL('image/png');
      onSave({
        imageData: dataURL,
        focalPoint: {
          x: focus.x / canvasSize.width,
          y: focus.y / canvasSize.height,
          radius: focusRadius / Math.max(canvasSize.width, canvasSize.height),
        },
        focusIntensity: intensity,
      });
    } catch (error) {
      console.error('Error saving image:', error);
    }
  };

  return (
    <ReusableModal open={open} handleClose={onClose} title="Focus Editor">
      <Box sx={{ p: 2, width: '100%', maxWidth: '900px' }}>
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Stack spacing={3}>
            <Box
              sx={{
                border: '1px solid #ddd',
                borderRadius: 1,
                overflow: 'hidden',
                boxShadow: 1,
                position: 'relative',
              }}
            >
              <canvas
                ref={canvasRef}
                width={canvasSize.width}
                height={canvasSize.height}
                style={{
                  display: 'block',
                  width: '100%',
                  height: 'auto',
                  cursor: cursor // Apply the dynamic cursor style
                }}
              />
              {/* Add helper text */}
              <Typography
                variant="caption"
                sx={{
                  position: 'absolute',
                  bottom: 8,
                  left: 0,
                  right: 0,
                  textAlign: 'center',
                  color: 'white',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                  pointerEvents: 'none' // Prevent text from interfering with mouse events
                }}
              >
                Drag the circle to adjust focus area
              </Typography>
            </Box>

            <Stack spacing={2}>
              <Box>
                <Typography gutterBottom>Blur Intensity</Typography>
                <Slider
                  value={intensity}
                  onChange={(_, value) => setIntensity(value)}
                  min={0}
                  max={20}
                  step={0.5}
                  valueLabelDisplay="auto"
                  aria-label="Blur intensity"
                />
              </Box>

              <Box>
                <Typography gutterBottom>Focus Area Size</Typography>
                <Slider
                  value={focusRadius}
                  onChange={(_, value) => setFocusRadius(value)}
                  min={20}
                  max={200}
                  valueLabelDisplay="auto"
                  aria-label="Focus area size"
                />
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                <Button variant="outlined" onClick={onClose} sx={{ mr: 1 }}>
                  Cancel
                </Button>
                <Button variant="contained" onClick={handleSave}>
                  Save
                </Button>
              </Box>
            </Stack>
          </Stack>
        )}
      </Box>
    </ReusableModal>
  );
};

FocalPointModal.propTypes = {
  imageUrl: PropTypes.string.isRequired,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};

export default FocalPointModal;

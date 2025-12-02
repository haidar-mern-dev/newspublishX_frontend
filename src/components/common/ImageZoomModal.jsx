import { Box, IconButton, Typography } from '@mui/material';
import { Plus, Minus, X } from 'lucide-react';
import PropTypes from 'prop-types';
import React, { useRef, useState } from 'react';
import ReusableModal from './ReusableModal';

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.2;

const ImageZoomModal = ({ open, onClose, imageUrl, title = 'Image Preview' }) => {
  const [zoom, setZoom] = useState(1);
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [startDrag, setStartDrag] = useState({ x: 0, y: 0 });
  const [startOffset, setStartOffset] = useState({ x: 0, y: 0 });
  const imgRef = useRef(null);
  const lastTouch = useRef(null);
  const lastDistance = useRef(null);

  const handleZoomIn = () => setZoom((z) => Math.min(z + ZOOM_STEP, MAX_ZOOM));
  const handleZoomOut = () => setZoom((z) => Math.max(z - ZOOM_STEP, MIN_ZOOM));
  const handleReset = () => {
    setZoom(1);
    setDrag({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    if (zoom === 1) return;
    setDragging(true);
    setStartDrag({ x: e.clientX, y: e.clientY });
    setStartOffset({ ...drag });
  };
  const handleMouseMove = (e) => {
    if (!dragging) return;
    setDrag({
      x: startOffset.x + (e.clientX - startDrag.x),
      y: startOffset.y + (e.clientY - startDrag.y),
    });
  };
  const handleMouseUp = () => setDragging(false);

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      lastTouch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      setStartOffset({ ...drag });
    } else if (e.touches.length === 2) {
      lastDistance.current = getDistance(e.touches);
    }
  };
  const handleTouchMove = (e) => {
    if (e.touches.length === 1 && lastTouch.current) {
      const dx = e.touches[0].clientX - lastTouch.current.x;
      const dy = e.touches[0].clientY - lastTouch.current.y;
      setDrag({ x: startOffset.x + dx, y: startOffset.y + dy });
    } else if (e.touches.length === 2 && lastDistance.current) {
      const newDist = getDistance(e.touches);
      const delta = newDist - lastDistance.current;
      if (Math.abs(delta) > 5) {
        setZoom((z) => {
          let next = z + (delta > 0 ? ZOOM_STEP : -ZOOM_STEP);
          next = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, next));
          return next;
        });
        lastDistance.current = newDist;
      }
    }
  };
  const handleTouchEnd = (e) => {
    if (e.touches.length < 2) lastDistance.current = null;
    if (e.touches.length === 0) lastTouch.current = null;
  };
  const getDistance = (touches) => {
    const [a, b] = touches;
    return Math.sqrt(
      Math.pow(a.clientX - b.clientX, 2) + Math.pow(a.clientY - b.clientY, 2)
    );
  };

  React.useEffect(() => {
    if (!open) {
      setZoom(1);
      setDrag({ x: 0, y: 0 });
    }
  }, [open]);

  return (
    <ReusableModal open={open} handleClose={onClose} title={title} bottomPadding={true}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          // maxHeight: '600px',
        }}
      >
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            position: 'relative',
            background: '#fafbfc',
            borderRadius: 2,
            mb: 2,
            touchAction: 'none',
            cursor: zoom > 1 ? 'grab' : 'default',
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <img
            ref={imgRef}
            src={imageUrl}
            alt="Zoomed In"
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              transform: `scale(${zoom}) translate(${drag.x / zoom}px, ${drag.y / zoom}px)`,
              transition: dragging ? 'none' : 'transform 0.2s',
              userSelect: 'none',
              pointerEvents: 'auto',
            }}
            draggable={false}
          />
        </Box>
        <Box
          className="formActions"
          sx={{
            position: 'sticky',
            bottom: 0,
            backgroundColor: 'white',
            padding: '5px 0px 5px  0px',
            display: 'flex',
            justifyContent: 'center',
            gap: '10px',
            width: '100%',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
            <IconButton onClick={handleZoomOut} disabled={zoom <= MIN_ZOOM}>
              <Minus size={20} />
            </IconButton>
            <Typography variant="body2">{Math.round(zoom * 100)}%</Typography>
            <IconButton onClick={handleZoomIn} disabled={zoom >= MAX_ZOOM}>
              <Plus size={20} />
            </IconButton>
            <IconButton onClick={handleReset}>
              <X size={20} />
            </IconButton>
          </Box>

        </Box>
      </Box>
    </ReusableModal>
  );
};

ImageZoomModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  imageUrl: PropTypes.string.isRequired,
  title: PropTypes.string,
};

export default ImageZoomModal; 
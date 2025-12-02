import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import palette from '../../theme/palette';
import { CustomButton } from '../ui';

const DraggableFloatingButton = ({
  selectedCount,
  onButtonClick,
  buttonText = 'Selected Items',
  buttonIcon,
  disabled = false,
  url = null,
}) => {
  const [pos, setPos] = useState({ left: null, top: null });
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef(null);
  const pointerInfo = useRef({
    offsetX: 0,
    offsetY: 0,
    moved: false,
  });

  useEffect(() => {
    if (pos.left !== null && pos.top !== null) return;
    if (typeof window === 'undefined') return;
    const btnWidth = 180;
    const btnHeight = 56;
    const left = Math.round(window.innerWidth * 0.6);
    const top = Math.round(window.innerHeight * 0.95 - btnHeight);
    setPos({
      left: Math.max(8, Math.min(left, window.innerWidth - btnWidth - 8)),
      top: Math.max(8, top),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clamp = (value, min, max) => Math.max(min, Math.min(value, max));

  const isNativeDraggable = !disabled && !!url;

  const handlePointerDown = (e) => {
    if (disabled) return;
    // If this is a mouse pointer and we have a URL, prefer native drag (so external apps can accept drop).
    if (e.pointerType === 'mouse' && isNativeDraggable) {
      // Let native dragstart take over; don't capture pointer to avoid interfering.
      return;
    }
    // Only left button to move for non-mouse pointers
    if (e.button && e.button !== 0) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerInfo.current.offsetX = e.clientX - rect.left;
    pointerInfo.current.offsetY = e.clientY - rect.top;
    pointerInfo.current.moved = false;
    setDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    e.preventDefault();
    const rect = containerRef.current?.getBoundingClientRect();
    const width = rect?.width || 220;
    const height = rect?.height || 60;
    const left = clamp(
      e.clientX - pointerInfo.current.offsetX,
      8,
      window.innerWidth - width - 8
    );
    const top = clamp(
      e.clientY - pointerInfo.current.offsetY,
      8,
      window.innerHeight - height - 8
    );
    setPos({ left, top });
    pointerInfo.current.moved = true;
  };

  const handlePointerUp = (e) => {
    if (e.currentTarget) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {}
    }
    setDragging(false);
    if (!pointerInfo.current.moved) {
      handleCopyToClipboard();
    }
  };

  // New: native drag handlers so external apps receive the URL and the button visually follows the drag
  const handleDragStart = (e) => {
    if (disabled || !url) {
      e.preventDefault();
      return;
    }
    const rect = containerRef.current?.getBoundingClientRect();
    pointerInfo.current.offsetX = e.clientX - (rect?.left || 0);
    pointerInfo.current.offsetY = e.clientY - (rect?.top || 0);
    pointerInfo.current.moved = false;
    setDragging(true);
    try {
      e.dataTransfer.effectAllowed = 'copy';
      e.dataTransfer.setData('text/uri-list', url);
      e.dataTransfer.setData('text/plain', url);
      // Use the element as drag image so the ghost matches the button and offset is correct
      if (containerRef.current && e.dataTransfer.setDragImage) {
        e.dataTransfer.setDragImage(
          containerRef.current,
          pointerInfo.current.offsetX,
          pointerInfo.current.offsetY
        );
      }
    } catch (err) {
      // ignore failures for setDragImage in some browsers
    }
  };

  const handleDrag = (e) => {
    // Drag events sometimes fire with clientX/Y = 0 (e.g., when leaving window), guard against that
    if (!dragging || (e.clientX === 0 && e.clientY === 0)) return;
    const width = containerRef.current?.offsetWidth || 220;
    const height = containerRef.current?.offsetHeight || 60;
    // When user drags outside the window, clientX/Y may be outside; clamp to viewport for visible positioning
    const left = clamp(
      e.clientX - pointerInfo.current.offsetX,
      -9999,
      window.innerWidth - width + 9999
    );
    const top = clamp(
      e.clientY - pointerInfo.current.offsetY,
      -9999,
      window.innerHeight - height + 9999
    );
    // Allow positions outside viewport (negative or > window) so the element can be placed "outside" visually if desired.
    setPos({ left, top });
    pointerInfo.current.moved = true;
  };

  const handleDragEnd = (e) => {
    setDragging(false);
    // If dropped inside window and not moved, treat as click; otherwise no extra action.
    // pointerInfo.current.moved will be used to suppress click if needed.
  };

  const handleClick = (e) => {
    if (pointerInfo.current.moved) {
      pointerInfo.current.moved = false;
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    handleCopyToClipboard();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCopyToClipboard();
    }
  };

  const handleCopyToClipboard = async () => {
    if (!url) {
      if (onButtonClick) onButtonClick();
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      if (onButtonClick) {
        onButtonClick();
      }
    } catch (error) {
      console.error('Copy to clipboard failed:', error);
    }
  };

  if (selectedCount === 0) return null;

  return (
    <Box
      ref={containerRef}
      draggable={isNativeDraggable}
      sx={{
        position: 'fixed',
        left: pos.left !== null ? `${pos.left}px` : undefined,
        top: pos.top !== null ? `${pos.top}px` : undefined,
        bottom: pos.left === null ? '5%' : undefined,
        right: pos.left === null ? '40%' : undefined,
        zIndex: 1000,
        cursor: disabled || !url ? 'default' : dragging ? 'grabbing' : 'grab',
        userSelect: 'none',
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onDragStart={handleDragStart}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <CustomButton
        variant="contained"
        color="primary"
        size="large"
        startIcon={buttonIcon}
        onClick={handleClick}
        disabled={disabled}
        sx={{
          minWidth: '180px',
          height: '56px',
          borderRadius: '28px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
          backgroundColor: palette.primary.main,
          '&:disabled': {
            backgroundColor: palette.neutral[300],
            color: palette.neutral[500],
            cursor: 'not-allowed',
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Typography variant="body2" fontWeight={600}>
            {selectedCount} item{selectedCount !== 1 ? 's' : ''} selected
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.9 }}>
            {buttonText}
          </Typography>
        </Box>
      </CustomButton>
    </Box>
  );
};

DraggableFloatingButton.propTypes = {
  selectedCount: PropTypes.number.isRequired,
  onButtonClick: PropTypes.func.isRequired,
  buttonText: PropTypes.string,
  buttonIcon: PropTypes.element,
  disabled: PropTypes.bool,
  url: PropTypes.string,
};

export default DraggableFloatingButton;

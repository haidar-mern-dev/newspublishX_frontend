import { Box } from '@mui/material';
import { useEffect, useState, useRef } from 'react';
import './pageLayout.scss';

const PageLayout = () => {
  // Document configuration - all values in mm
  const [config] = useState({
    pageWidth: 200,
    pageHeight: 300,
    bleedTop: 5,
    bleedBottom: 5,
    bleedLeft: 7,
    bleedRight: 8,
    marginTop: 10,
    marginBottom: 10,
    marginLeft: 10,
    marginRight: 10,
    columns: 6,
    columnGap: 5,
    gridInterval: 5,
    bleedColor: 'rgba(255, 0, 0, 0.1)',
    marginColor: 'rgba(0, 0, 255, 0.1)',
    gridColor: 'rgba(0, 0, 0, 0.1)',
    columnColors: ['rgba(255, 0, 0, 0.1)', 'rgba(0, 255, 0, 0.1)'],
    pageColor: 'white',
    adColor: 'rgba(3, 95, 200, 0.98)',
    adColorSelected: 'rgba(3, 95, 200, 1)',
    adColorSecondary: 'rgba(200, 95, 3, 0.98)',
    adColorSecondarySelected: 'rgba(200, 95, 3, 1)',
    alignmentColor: 'rgba(0, 255, 0, 0.88)'
  });

  // Multiple ad elements
  const [adElements, setAdElements] = useState([
    {
      id: 0,
      left: 50,
      top: 50,
      right: 250,
      bottom: 150,
      isDragging: false,
      alignedEdges: {
        left: false,
        top: false,
        right: false,
        bottom: false
      }
    },
    {
      id: 1,
      left: 300,
      top: 100,
      right: 500,
      bottom: 200,
      isDragging: false,
      alignedEdges: {
        left: false,
        top: false,
        right: false,
        bottom: false
      }
    }
  ]);

  const [selectedAdIndex, setSelectedAdIndex] = useState(0);
  
  const [dragState, setDragState] = useState({
    dragging: false,
    offsetX: 0,
    offsetY: 0,
    adIndex: -1
  });

  const adRefs = useRef([]);
  const pageLayoutRef = useRef(null);

  const [backendData] = useState({
    page_layout_height: 1000,
    page_layout_width: 755.6421424640974,
    page_layout_ratio: 19.37548923110309,
    page_layout_preview_column_width: 125.94035707734957,
    page_layout_column_width: 116.25261246179802,
    page_layout_vertical_margin: 4.843872307775772,
    page_layout_number_of_rows: 133,
    page_layout_row_height: 7.518774849064941,
    page_layout_number_of_columns: 6
  });

  const mmToPx = 3.78;

  const calculateDimensions = () => {
    const pageWidthPx = config.pageWidth * mmToPx;
    const pageHeightPx = config.pageHeight * mmToPx;
    const bleedTopPx = config.bleedTop * mmToPx;
    const bleedBottomPx = config.bleedBottom * mmToPx;
    const bleedLeftPx = config.bleedLeft * mmToPx;
    const bleedRightPx = config.bleedRight * mmToPx;
    const marginTopPx = config.marginTop * mmToPx;
    const marginBottomPx = config.marginBottom * mmToPx;
    const marginLeftPx = config.marginLeft * mmToPx;
    const marginRightPx = config.marginRight * mmToPx;
    const gridIntervalPx = config.gridInterval * mmToPx;
    const columnGapPx = config.columnGap * mmToPx;

    const totalWidthPx = pageWidthPx + bleedLeftPx + bleedRightPx;
    const totalHeightPx = pageHeightPx + bleedTopPx + bleedBottomPx;
    const contentWidthPx = pageWidthPx - marginLeftPx - marginRightPx;
    const contentHeightPx = pageHeightPx - marginTopPx - marginBottomPx;
    const columnWidth = (contentWidthPx - columnGapPx * (config.columns - 1)) / config.columns;

    return {
      pageWidthPx,
      pageHeightPx,
      bleedTopPx,
      bleedBottomPx,
      bleedLeftPx,
      bleedRightPx,
      marginTopPx,
      marginBottomPx,
      marginLeftPx,
      marginRightPx,
      gridIntervalPx,
      columnGapPx,
      totalWidthPx,
      totalHeightPx,
      contentWidthPx,
      contentHeightPx,
      columnWidth,
    };
  };

  useEffect(() => {
    // This would update the config based on backend data in a real implementation
  }, [backendData]);

  const renderGridLines = (dimensions) => {
    const {
      contentHeightPx,
      contentWidthPx,
      gridIntervalPx,
      bleedTopPx,
      bleedLeftPx,
      marginTopPx,
      marginLeftPx,
    } = dimensions;
    const gridLines = [];
    const gridPositions = [];

    for (let y = 0; y <= contentHeightPx; y += gridIntervalPx) {
      const position = bleedTopPx + marginTopPx + y;
      gridPositions.push(position);
      
      gridLines.push(
        <div
          key={`grid-line-${y}`}
          className="grid-line horizontal"
          style={{
            position: 'absolute',
            top: position + 'px',
            left: (bleedLeftPx + marginLeftPx) + 'px',
            width: contentWidthPx + 'px',
            height: '1px',
            backgroundColor: config.gridColor,
          }}
        />
      );
    }
    
    return { gridLines, gridPositions };
  };

  const renderColumns = (dimensions) => {
    const {
      columnWidth,
      contentHeightPx,
      bleedTopPx,
      bleedLeftPx,
      marginTopPx,
      marginLeftPx,
      columnGapPx,
    } = dimensions;
    const columns = [];
    const columnPositions = [];

    for (let i = 0; i < config.columns; i++) {
      const leftPosition = bleedLeftPx + marginLeftPx + (i * (columnWidth + columnGapPx));
      const rightPosition = leftPosition + columnWidth;
      
      columnPositions.push({ left: leftPosition, right: rightPosition });
      
      columns.push(
        <div
          key={`column-${i}`}
          className="column"
          style={{
            position: 'absolute',
            top: (bleedTopPx + marginTopPx) + 'px',
            left: leftPosition + 'px',
            width: columnWidth + 'px',
            height: contentHeightPx + 'px',
            backgroundColor: config.columnColors[i % 2],
            border: '1px solid rgba(0,0,0,0.1)',
          }}
        />
      );
    }
    
    return { columns, columnPositions };
  };

  const dimensions = calculateDimensions();
  const { gridLines, gridPositions } = renderGridLines(dimensions);
  const { columns, columnPositions } = renderColumns(dimensions);

  // Check if ad element edges align with grid or column boundaries
  const checkAlignment = (left, top, right, bottom) => {
    const alignmentThreshold = 5; // Tolerance in pixels for snapping
    
    let alignedEdges = {
      left: false,
      top: false,
      right: false,
      bottom: false
    };
    
    // Check horizontal alignment with columns
    columnPositions.forEach(colPos => {
      if (Math.abs(left - colPos.left) < alignmentThreshold) {
        alignedEdges.left = true;
      }
      if (Math.abs(right - colPos.right) < alignmentThreshold) {
        alignedEdges.right = true;
      }
    });
    
    // Check vertical alignment with grid lines
    gridPositions.forEach(pos => {
      if (Math.abs(top - pos) < alignmentThreshold) {
        alignedEdges.top = true;
      }
      if (Math.abs(bottom - pos) < alignmentThreshold) {
        alignedEdges.bottom = true;
      }
    });
    
    // Check alignment with bleed boundaries
    const bleedBoundaries = {
      left: dimensions.bleedLeftPx,
      top: dimensions.bleedTopPx,
      right: dimensions.bleedLeftPx + dimensions.pageWidthPx,
      bottom: dimensions.bleedTopPx + dimensions.pageHeightPx
    };
    
    if (Math.abs(left - bleedBoundaries.left) < alignmentThreshold) {
      alignedEdges.left = true;
    }
    if (Math.abs(top - bleedBoundaries.top) < alignmentThreshold) {
      alignedEdges.top = true;
    }
    if (Math.abs(right - bleedBoundaries.right) < alignmentThreshold) {
      alignedEdges.right = true;
    }
    if (Math.abs(bottom - bleedBoundaries.bottom) < alignmentThreshold) {
      alignedEdges.bottom = true;
    }
    
    return alignedEdges;
  };

  // Constrain ad element movement within the bleed area
  const constrainToBleed = (left, top, right, bottom) => {
    const dimensions = calculateDimensions();
    
    const minLeft = 0;
    const minTop = 0;
    const maxRight = dimensions.totalWidthPx;
    const maxBottom = dimensions.totalHeightPx;
    
    const width = right - left;
    const height = bottom - top;
    
    let constrainedLeft = Math.max(minLeft, left);
    let constrainedTop = Math.max(minTop, top);
    
    constrainedLeft = Math.min(constrainedLeft, maxRight - width);
    constrainedTop = Math.min(constrainedTop, maxBottom - height);
    
    const constrainedRight = constrainedLeft + width;
    const constrainedBottom = constrainedTop + height;
    
    return {
      left: constrainedLeft,
      top: constrainedTop,
      right: constrainedRight,
      bottom: constrainedBottom
    };
  };

  const handleMouseDown = (e, index) => {
    e.preventDefault();
    e.stopPropagation();
    
    setSelectedAdIndex(index);
    
    // Calculate offset to prevent the ad from jumping to cursor position
    const rect = adRefs.current[index].getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;
    
    setDragState({
      dragging: true,
      offsetX,
      offsetY,
      adIndex: index
    });
    
    setAdElements(prev => prev.map((ad, i) => 
      i === index ? { ...ad, isDragging: true } : ad
    ));
    
    if (window.onAdSelectionChange) {
      window.onAdSelectionChange(index);
    }
  };
  
  const handleMouseMove = (e) => {
    if (!dragState.dragging) return;
    
    const index = dragState.adIndex;
    const ad = adElements[index];
    const containerRect = pageLayoutRef.current.getBoundingClientRect();
    
    // Adjust for container position and click offset for smooth dragging
    const newLeft = e.clientX - containerRect.left - dragState.offsetX;
    const newTop = e.clientY - containerRect.top - dragState.offsetY;
    
    const width = ad.right - ad.left;
    const height = ad.bottom - ad.top;
    
    const newRight = newLeft + width;
    const newBottom = newTop + height;
    
    const { left: constrainedLeft, top: constrainedTop, right: constrainedRight, bottom: constrainedBottom } = 
      constrainToBleed(newLeft, newTop, newRight, newBottom);
    
    const alignedEdges = checkAlignment(
      constrainedLeft, 
      constrainedTop, 
      constrainedRight, 
      constrainedBottom
    );
    
    const newPosition = {
      left: constrainedLeft,
      top: constrainedTop,
      right: constrainedRight,
      bottom: constrainedBottom,
      alignedEdges
    };
    
    setAdElements(prev => prev.map((ad, i) => 
      i === index ? { ...ad, ...newPosition } : ad
    ));
    
    if (window.updatePositionState) {
      window.updatePositionState(index, {
        left: constrainedLeft,
        top: constrainedTop,
        right: constrainedRight,
        bottom: constrainedBottom
      });
    }
  };
  
  const handleMouseUp = () => {
    if (!dragState.dragging) return;
    
    setAdElements(prev => prev.map((ad, i) => 
      i === dragState.adIndex ? { ...ad, isDragging: false } : ad
    ));
    
    setDragState({
      dragging: false,
      offsetX: 0,
      offsetY: 0,
      adIndex: -1
    });
  };
  
  useEffect(() => {
    if (dragState.dragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
    
    return () => {};
  }, [dragState, adElements]);

  const updateAdPosition = (index, newPosition) => {
    const { left, top, right, bottom } = newPosition;
    
    const constrained = constrainToBleed(left, top, right, bottom);
    
    const alignedEdges = checkAlignment(
      constrained.left, 
      constrained.top, 
      constrained.right, 
      constrained.bottom
    );
    
    const updatedPosition = {
      ...constrained,
      alignedEdges
    };
    
    setAdElements(prev => prev.map((ad, i) => 
      i === index ? { ...ad, ...updatedPosition } : ad
    ));
    
    if (constrained.left !== left || constrained.top !== top || 
        constrained.right !== right || constrained.bottom !== bottom) {
      if (window.updatePositionState) {
        window.updatePositionState(index, constrained);
      }
    }
  };

  const handleAdClick = (e, index) => {
    e.stopPropagation();
    
    if (!dragState.dragging) {
      setSelectedAdIndex(index);
      
      if (window.onAdSelectionChange) {
        window.onAdSelectionChange(index);
      }
    }
  };

  // Expose functions to parent components
  useEffect(() => {
    window.updateAdPosition = updateAdPosition;
    window.getSelectedAdIndex = () => selectedAdIndex;
    window.getAdElements = () => adElements;
    
    return () => {
      window.updateAdPosition = null;
      window.getSelectedAdIndex = null;
      window.getAdElements = null;
    };
  }, [adElements, selectedAdIndex]);

  return (
    <Box
      className="indesign-container"
      sx={{ padding: '20px', height: '100%', overflow: 'auto' }}
    >
      <div
        ref={pageLayoutRef}
        className="page-layout"
        style={{
          position: 'relative',
          width: dimensions.totalWidthPx + 'px',
          height: dimensions.totalHeightPx + 'px',
        }}
      >
        {/* Bleed Area */}
        <div
          className="bleed-area"
          style={{
            position: 'absolute',
            top: '0',
            left: '0',
            width: dimensions.totalWidthPx + 'px',
            height: dimensions.totalHeightPx + 'px',
            backgroundColor: config.bleedColor,
            border: '1px dashed #999',
          }}
        />

        {/* Page Area */}
        <div
          className="page-area"
          style={{
            position: 'absolute',
            top: dimensions.bleedTopPx + 'px',
            left: dimensions.bleedLeftPx + 'px',
            width: dimensions.pageWidthPx + 'px',
            height: dimensions.pageHeightPx + 'px',
            backgroundColor: config.pageColor,
            boxShadow: '0 0 10px rgba(0,0,0,0.2)',
          }}
        >
       
        </div>

        {/* Margin Area */}
        <div
          className="margin-area"
          style={{
            position: 'absolute',
            top: (dimensions.bleedTopPx + dimensions.marginTopPx) + 'px',
            left: (dimensions.bleedLeftPx + dimensions.marginLeftPx) + 'px',
            width: dimensions.contentWidthPx + 'px',
            height: dimensions.contentHeightPx + 'px',
            backgroundColor: config.marginColor,
            border: '1px dashed #666',
          }}
        />

        {columns}
        {gridLines}

        {adElements.map((ad, index) => {
          const isSelected = index === selectedAdIndex;
          
          return (
            <div
              key={`ad-element-${index}`}
              ref={el => adRefs.current[index] = el}
              className={`ad-element ${ad.isDragging ? 'dragging' : ''} ${isSelected ? 'selected' : ''}`}
              style={{
                position: 'absolute',
                top: ad.top + 'px',
                left: ad.left + 'px',
                width: (ad.right - ad.left) + 'px',
                height: (ad.bottom - ad.top) + 'px',
                backgroundColor: index === 0 
                  ? (isSelected ? config.adColorSelected : config.adColor)
                  : (isSelected ? config.adColorSecondarySelected : config.adColorSecondary),
                cursor: 'move',
                zIndex: isSelected ? 20 : 10,
                borderTop: `2px solid ${ad.alignedEdges.top ? config.alignmentColor : 'transparent'}`,
                borderLeft: `2px solid ${ad.alignedEdges.left ? config.alignmentColor : 'transparent'}`,
                borderRight: `2px solid ${ad.alignedEdges.right ? config.alignmentColor : 'transparent'}`,
                borderBottom: `2px solid ${ad.alignedEdges.bottom ? config.alignmentColor : 'transparent'}`,
                boxShadow: isSelected ? '0 0 10px rgba(0,0,0,0.5)' : 'none',
              }}
              onClick={(e) => handleAdClick(e, index)}
              onMouseDown={(e) => handleMouseDown(e, index)}
            >
              <div className="resize-handle top-left"></div>
              <div className="resize-handle top-right"></div>
              <div className="resize-handle bottom-left"></div>
              <div className="resize-handle bottom-right"></div>
              <div className="ad-index">{index + 1}</div>
            </div>
          );
        })}
      </div>
    </Box>
  );
};

export default PageLayout;

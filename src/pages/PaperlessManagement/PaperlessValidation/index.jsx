import { AppBar, Box, Toolbar, Typography } from '@mui/material';
import * as fabric from 'fabric';
import { ArrowLeftToLine, ChevronLeft, ChevronRight } from 'lucide-react';
import { Fragment, useState, useEffect, useRef } from 'react';
import "../paperlessManagement.scss"
import { useNavigate } from 'react-router-dom';
import PaperlessDrawer from '../../../components/paperlessPageManagement/PaperlessDrawer';
import ViewAllPagesModal from '../../../components/paperlessPageManagement/ViewAllModal';
import ZoomInOut from '../../../components/paperlessPageManagement/ZoomInOut';
import ConfirmationModal from '../../../components/popups/Common/ConfirmationModal';
import {
  CustomButton,
  CustomCheckbox,
  CustomIconButton,
  CustomSelect,
  CustomSeperator,
} from '../../../components/ui';
import { PATHS } from '../../../routes/routePaths';
import palette from '../../../theme/palette';
import Images from '../../../utils/images';

import annotationStyles from '../annotations.module.scss';


const ValidationTopBar = () => {
  const navigate = useNavigate();
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);

  const handleBackClick = () => {
    setIsConfirmationModalOpen(true);
  };

  const handleConfirm = () => {
    navigate(PATHS.PAGE_MANAGEMENT);
    setIsConfirmationModalOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        className="appBar appBarOverlap"
        color="default"
        sx={{ boxShadow: 'none', borderBottom: '1px solid #ddd' }}
      >
        <Toolbar
          sx={{
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Box>
            <CustomIconButton 
              color="secondary" 
              size="large"
              onClick={handleBackClick}
            >
              <ArrowLeftToLine />
            </CustomIconButton>
          </Box>
          <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <CustomSelect minWidth="240px" placeholder="Section" />
              <CustomSelect minWidth="240px" placeholder="Status" />
              <CustomCheckbox label="Hide Valid Boxes" required={true} />
              <CustomCheckbox label="Hide Empty Boxes" required={true} />
            </Box>
          </Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <CustomButton>Validate</CustomButton>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <CustomIconButton size="large" color="secondary">
                <ChevronLeft />
              </CustomIconButton>
              <Typography variant="body2" color={palette.neutral[800]}>
                1-1/50
              </Typography>
              <CustomIconButton size="large" color="secondary">
                <ChevronRight />
              </CustomIconButton>
            </Box>
            <CustomSeperator
              width="1px"
              height="30px"
              color={palette.neutral[200]}
            />
            <ViewAllPagesModal />
          </Box>
        </Toolbar>
      </AppBar>
      <ConfirmationModal
        open={isConfirmationModalOpen}
        handleClose={() => setIsConfirmationModalOpen(false)}
        title="Are you sure you want to quit?"
        message="You will lose all the changes you made in the page."
        confirmFunc={handleConfirm}
        confirmText="Yes, Quit"
      />
    </>
  );
};

const PaperlessValidation = () => {
  const [zoomScale, setZoomScale] = useState(1);
  const [canvas, setCanvas] = useState(null);
  const canvasRef = useRef(null);
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [textAmendmentsModalOpen, setTextAmendmentsModalOpen] = useState(false);
  
  const [textAmendments, setTextAmendments] = useState([
    {
      id: '2',
      x: 630,
      y: 225,
      width: 160,
      height: 155,
      color: 'rgba(0, 255, 0, 0.3)',
      text: 'Amendment 2'
    },
  ]);
  
  useEffect(() => {
    const container = document.querySelector(`.paperlessBodyRight`);
    const containerWidth = container ? container.clientWidth : window.innerWidth - 400;
    const containerHeight = container ? container.clientHeight : window.innerHeight - 100;
    
    const fabricCanvas = new fabric.Canvas(canvasRef.current, {
      width: containerWidth,
      height: containerHeight,
      selection: false,
      backgroundColor: '#e0e0e0'
    });
    
    window.addEventListener('resize', () => {
      const container = document.querySelector(`.paperlessBodyRight`);
      if (container && fabricCanvas) {
        fabricCanvas.setWidth(container.clientWidth);
        fabricCanvas.setHeight(container.clientHeight);
        fabricCanvas.renderAll();
      }
    });
    
    // Load the demo image into the canvas
    const loadImageDirectly = () => {
      const imgElement = new Image();
      imgElement.crossOrigin = "anonymous";
      
      imgElement.onload = function() {
        const fabricImage = new fabric.Image(imgElement, {
          selectable: false,
          evented: false
        });
      
        // Calculate scale to fit
        const canvasWidth = fabricCanvas.width;
        const canvasHeight = fabricCanvas.height;
        
        const imgRatio = imgElement.width / imgElement.height;
        const canvasRatio = canvasWidth / canvasHeight;
        
        let scaleX, scaleY;
        if (imgRatio > canvasRatio) {
          // Image is wider than canvas
          scaleX = canvasWidth / imgElement.width;
          scaleY = scaleX;
        } else {
          // Image is taller than canvas
          scaleY = canvasHeight / imgElement.height;
          scaleX = scaleY;
        }
        
        fabricImage.set({
          scaleX: scaleX,
          scaleY: scaleY,
          left: canvasWidth / 2,
          top: canvasHeight / 2,
          originX: 'center',
          originY: 'center',
          objectType: 'background',
          visible: true,
          selectable: false,
          evented: false
        });
      
        fabricCanvas.add(fabricImage);
        fabricCanvas.sendToBack(fabricImage);
        setBackgroundImage(fabricImage);
      };
      
      imgElement.src = Images.paperlessDemoImage;
    };
    
    loadImageDirectly();
    
    // Set default grab cursor
    fabricCanvas.defaultCursor = 'grab';
    fabricCanvas.hoverCursor = 'grab';
    
    // Add panning capability with both left and middle mouse buttons
    fabricCanvas.on('mouse:down', (opt) => {
      if (opt.e.button === 0 || opt.e.button === 1) { // Left or middle mouse button
        fabricCanvas.isDragging = true;
        fabricCanvas.selection = false;
        fabricCanvas.lastPosX = opt.e.clientX;
        fabricCanvas.lastPosY = opt.e.clientY;
      }
    });
    
    fabricCanvas.on('mouse:move', (opt) => {
      if (fabricCanvas.isDragging) {
        const e = opt.e;
        const vpt = fabricCanvas.viewportTransform;
        vpt[4] += e.clientX - fabricCanvas.lastPosX;
        vpt[5] += e.clientY - fabricCanvas.lastPosY;
        fabricCanvas.requestRenderAll();
        fabricCanvas.lastPosX = e.clientX;
        fabricCanvas.lastPosY = e.clientY;
      }
    });
    
    fabricCanvas.on('mouse:up', () => {
      fabricCanvas.isDragging = false;
      fabricCanvas.selection = true;
    });
    
    setCanvas(fabricCanvas);
    
    return () => {
      fabricCanvas.dispose();
      window.removeEventListener('resize', () => {});
    };
  }, []);

  // Connect zoom controls to canvas
  const handleZoomIn = () => {
    if (!canvas) return;
    
    let newZoom = zoomScale + 0.1;
    if (newZoom > 20) newZoom = 20;
    
    canvas.setZoom(newZoom);
    setZoomScale(newZoom);
    canvas.renderAll();
  };

  const handleZoomOut = () => {
    if (!canvas) return;
    
    let newZoom = zoomScale - 0.1;
    if (newZoom < 0.1) newZoom = 0.1;
    
    canvas.setZoom(newZoom);
    setZoomScale(newZoom);
    canvas.renderAll();
  };

  const textAmendmentToScreenCoordinates = (x, y, width, height) => {
    if (!canvas) return { x, y, width, height };

    const zoom = canvas.getZoom();
    const pan = canvas.viewportTransform;

    // Calculate screen coordinates and dimensions
    const screenX = x * zoom + pan[4];
    const screenY = y * zoom + pan[5];
    const screenWidth = width * zoom;
    const screenHeight = height * zoom;

    return {
      x: screenX,
      y: screenY,
      width: screenWidth,
      height: screenHeight
    };
  };

  // Function to render text amendments
  const renderTextAmendments = () => {
    if (!canvas) return null;

    return (
      <div className={annotationStyles.amendmentLayer}>
        {textAmendments.map((amendment) => {
          // Convert canvas coordinates to screen coordinates
          const screenCoords = textAmendmentToScreenCoordinates(
            amendment.x,
            amendment.y,
            amendment.width,
            amendment.height
          );

          return (
            <div
              key={amendment.id}
              className={annotationStyles.textAmendmentHighlight}
              style={{
                left: screenCoords.x,
                top: screenCoords.y,
                width: screenCoords.width,
                height: screenCoords.height,
                backgroundColor: amendment.color,
                position: 'absolute',
                border: '1px dashed rgba(0, 0, 0, 0.5)',
                cursor: 'pointer',
                zIndex: 1000
              }}
              onClick={() => handleAmendmentClick(amendment.id)}
            >
              <div className={annotationStyles.amendmentTooltip}>
                {amendment.text}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const handleAmendmentClick = (amendmentId) => {
    console.log('Amendment clicked:', amendmentId);
    console.log('Background image available:', !!backgroundImage);
    setTextAmendmentsModalOpen(true);
  };

  useEffect(() => {
    if (!canvas) return;

    const updatePositions = () => {
      setTextAmendments([...textAmendments]);
    };

    canvas.on('zoom:changed', updatePositions);
    canvas.on('object:moving', updatePositions);
    canvas.on('mouse:up', updatePositions);

    return () => {
      canvas.off('zoom:changed', updatePositions);
      canvas.off('object:moving', updatePositions);
      canvas.off('mouse:up', updatePositions);
    };
  }, [canvas, textAmendments]);

  return (
    <Fragment>
      <Box component="main" sx={{ flexGrow: 1, pb: 0 }}>
        <PaperlessDrawer />
        <ValidationTopBar />

        <Box className="paperlessBody">
          <Box
            className="paperlessBodyRight"
            sx={{
              overflow: 'hidden',
              position: 'relative',
              width: '100% !important',
              height: 'calc(100vh - 64px)', // Subtract header height
            }}
          >
            <canvas ref={canvasRef} />
            {renderTextAmendments()}
          </Box>
        </Box>
      </Box>
      <ZoomInOut
        value={zoomScale}
        zoomIn={handleZoomIn}
        zoomOut={handleZoomOut}
      />
      {textAmendmentsModalOpen && (
        <ConfirmationModal
          open={textAmendmentsModalOpen}
          handleClose={() => setTextAmendmentsModalOpen(false)}
          title="Text Amendments"
          message="Are you sure you want to check out this page?"
          confirmFunc={() => setTextAmendmentsModalOpen(false)}
          confirmText="Yes"
          isDeleteModal={false}
        />
      )}
    </Fragment>
  );
};

export default PaperlessValidation;

import { AppBar, Box, Toolbar } from '@mui/material';
import { Fragment, useEffect, useRef, useState } from 'react';
import "../paperlessManagement.scss"
import { useNavigate } from 'react-router-dom';
import PaperlessDrawer from '../../../components/paperlessPageManagement/PaperlessDrawer';
import ZoomInOut from '../../../components/paperlessPageManagement/ZoomInOut';
import ConfirmationModal from '../../../components/popups/Common/ConfirmationModal';
import {
  CustomCheckbox,
  CustomIconButton,
  CustomImage,
  CustomSelect,
} from '../../../components/ui';
import { PATHS } from '../../../routes/routePaths';
import Images from '../../../utils/images';
import { ArrowLeftToLine } from 'lucide-react';
import * as fabric from 'fabric';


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
              <CustomSelect minWidth="240px" placeholder="Annotation By" />
              <CustomCheckbox label="Deleted" />
              <CustomCheckbox label="Ads" />
            </Box>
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

const PaperlessPreview = () => {
  const [zoomScale, setZoomScale] = useState(1);
  const [canvas, setCanvas] = useState(null);
  const canvasRef = useRef(null);
  const [backgroundImage, setBackgroundImage] = useState(null);

  useEffect(() => {
    // Calculate canvas size based on container
    const container = document.querySelector(`.paperlessBodyRight`);
    const containerWidth = container ? container.clientWidth : window.innerWidth - 400;
    const containerHeight = container ? container.clientHeight : window.innerHeight - 100;
    
    // Initialize canvas with proper dimensions and gray background
    const fabricCanvas = new fabric.Canvas(canvasRef.current, {
      width: containerWidth,
      height: containerHeight,
      selection: false,
      backgroundColor: '#e0e0e0'  // Gray background
    });
    
    // Make the canvas responsive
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
              width: '100% !important',
              position: 'relative',
              height: 'calc(100vh - 64px)', // Subtract header height
            }}
          >
            <canvas ref={canvasRef} />
          </Box>
        </Box>
      </Box>
      <ZoomInOut
        value={zoomScale}
        zoomIn={handleZoomIn}
        zoomOut={handleZoomOut}
      />
      {/* <ViewDetails
        open={viewDetailsModalOpen}
        handleClose={() => setViewDetailsModalOpen(false)}
      />
      <RelatedStoriesModal
        open={relatedStoriesModalOpen}
        handleClose={() => setRelatedStoriesModalOpen(false)}
      />
      <NoteModal
        open={noteModalOpen}
        handleClose={() => setNoteModalOpen(false)}
      />
      <RestoreRevisionModal
        open={restoreRevisionModalOpen}
        handleClose={() => setRestoreRevisionModalOpen(false)}
      />
      
      <ConfirmationModal
        open={deleteModalOpen}
        handleClose={() => setDeleteModalOpen(false)}
        title="Delete"
        message="Are you sure you want to delete this story?"
        confirmFunc={() => setDeleteModalOpen(false)}
        confirmText="Delete"
      />
      <ConfirmationModal
        open={textAmendmentsModalOpen}
        handleClose={() => setTextAmendmentsModalOpen(false)}
        title="Text Amendments"
        message="Are you sure you want to check out this page?"
        confirmFunc={() => setTextAmendmentsModalOpen(false)}
        confirmText="Yes"
        isDeleteModal={false}
      /> */}
    </Fragment>
  );
};

export default PaperlessPreview;

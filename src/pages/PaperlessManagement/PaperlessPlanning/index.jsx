import { AppBar, Box, Toolbar, Typography } from '@mui/material';
import { Fragment, useEffect, useRef, useState } from 'react';
import "../paperlessManagement.scss"
import PaperlessDrawer from '../../../components/paperlessPageManagement/PaperlessDrawer';
import ZoomInOut from '../../../components/paperlessPageManagement/ZoomInOut';
import ConfirmationModal from '../../../components/popups/Common/ConfirmationModal';
import NoteModal from '../../../components/popups/PaperlessManagement/NoteModal';
import RelatedStoriesModal from '../../../components/popups/PaperlessManagement/RelatedStoriesModal';
import RestoreRevisionModal from '../../../components/popups/PaperlessManagement/RestoreRevisionModal';
import ViewDetails from '../../../components/popups/PaperlessManagement/ViewDetails';
import {
  CustomButton,
  CustomIconButton,
  CustomImage,
  CustomSelect,
} from '../../../components/ui';
import palette from '../../../theme/palette';
import Images from '../../../utils/images';
import * as fabric from 'fabric';
import { ArrowLeftToLine, ChevronLeft, ChevronRight } from 'lucide-react';

const PlanningTopBar = () => {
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
            <CustomIconButton color="secondary" size="large">
              <ArrowLeftToLine />
            </CustomIconButton>
          </Box>
          <Box sx={{ flexGrow: 1, display: 'flex', paddingLeft: '60px' }}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <CustomSelect minWidth="240px" placeholder="Section" />
              <CustomSelect minWidth="240px" placeholder="Status" />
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
          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
};

const PaperlessPlanning = () => {
  const [relatedStoriesModalOpen, setRelatedStoriesModalOpen] = useState(false);
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [viewDetailsModalOpen, setViewDetailsModalOpen] = useState(false);
  const [restoreRevisionModalOpen, setRestoreRevisionModalOpen] =
    useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [textAmendmentsModalOpen, setTextAmendmentsModalOpen] = useState(false);
  const [allPagesModalOpen, setAllPagesModalOpen] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);
  const [canvas, setCanvas] = useState(null);
  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(5);
  const canvasRef = useRef(null);

  useEffect(() => {
    // Initialize canvas
    const fabricCanvas = new fabric.Canvas(canvasRef.current, {
      width: window.innerWidth - 400,
      height: window.innerHeight - 200,
      isDrawingMode: false,
    });

    // Initialize the drawing brush
    fabricCanvas.freeDrawingBrush = new fabric.PencilBrush(fabricCanvas);
    fabricCanvas.freeDrawingBrush.width = brushSize;
    fabricCanvas.freeDrawingBrush.color = color;

    // Enable pinch zoom
    fabricCanvas.on('mouse:wheel', (opt) => {
      const delta = opt.e.deltaY;
      let zoom = fabricCanvas.getZoom();
      zoom *= 0.999 ** delta;
      if (zoom > 20) zoom = 20;
      if (zoom < 0.1) zoom = 0.1;
      fabricCanvas.zoomToPoint({ x: opt.e.offsetX, y: opt.e.offsetY }, zoom);
      opt.e.preventDefault();
      opt.e.stopPropagation();
    });

    setCanvas(fabricCanvas);

    return () => {
      fabricCanvas.dispose();
    };
  }, []);

  // Update brush when color or size changes
  useEffect(() => {
    if (canvas?.freeDrawingBrush) {
      canvas.freeDrawingBrush.color = color;
      canvas.freeDrawingBrush.width = brushSize;
    }
  }, [color, brushSize, canvas]);

  const handleToolSelect = (tool) => {
    if (!canvas) return;

    switch (tool.title.toLowerCase()) {
      case 'hand':
        canvas.isDrawingMode = false;
        canvas.selection = true;
        break;
      case 'pencil':
        canvas.isDrawingMode = true;
        canvas.freeDrawingBrush = new fabric.PencilBrush(canvas);
        canvas.freeDrawingBrush.color = color;
        canvas.freeDrawingBrush.width = brushSize;
        break;
      case 'square':
        canvas.isDrawingMode = false;
        canvas.selection = true;
        const rect = new fabric.Rect({
          left: canvas.width / 2 - 50,
          top: canvas.height / 2 - 50,
          width: 100,
          height: 100,
          fill: color,
          selectable: true,
        });
        canvas.add(rect);
        canvas.setActiveObject(rect);
        break;
      case 'circle':
        canvas.isDrawingMode = false;
        canvas.selection = true;
        const circle = new fabric.Circle({
          left: canvas.width / 2 - 50,
          top: canvas.height / 2 - 50,
          radius: 50,
          fill: color,
          selectable: true,
        });
        canvas.add(circle);
        canvas.setActiveObject(circle);
        break;
      case 'eraser':
        // Clear all objects from canvas
        canvas.clear();
        canvas.renderAll();
        break;
    }
    canvas.renderAll();
  };

  const handleColorChange = (newColor) => {
    setColor(newColor);
    if (canvas?.freeDrawingBrush) {
      canvas.freeDrawingBrush.color = newColor;
    }
  };

  const handleBrushSizeChange = (newSize) => {
    setBrushSize(newSize);
    if (canvas?.freeDrawingBrush) {
      canvas.freeDrawingBrush.width = newSize;
    }
  };

  return (
    <Fragment>
      <Box component="main" sx={{ flexGrow: 1, pb: 0 }}>
        <PaperlessDrawer />
        <PlanningTopBar />

        <Box className="paperlessBody">
          <Box className="paperlessBodyLeft">
            <Box
              sx={{
                padding: '24px',
                borderBottom: `1px solid ${palette.neutral[200]}`,
              }}
            >
              <Typography variant="h5" fontWeight={700}>
                Planning
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                padding: '24px',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              <Box
                sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
              >
                <CustomSelect
                  size="large"
                  options={[{ label: 'API Pending', value: 'apiPending' }]}
                />
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '20px',
                  }}
                >
                  <CustomButton size="large" variant="outlined">
                    Add
                  </CustomButton>
                  <CustomButton size="large">Save</CustomButton>
                </Box>
              </Box>
            </Box>
          </Box>
          <Box
            className="paperlessBodyRight"
            sx={{ overflow: 'hidden' }}
          >
            <Box sx={{ transform: `scale(${zoomScale})` }}>
              <CustomImage
                src={Images.paperlessDemoImage}
                className="fit-contain"
              />
            </Box>
            <Box sx={{ position: 'absolute', top: 0, zIndex: 1 }}>
              {/* <canvas ref={canvasRef} /> */}
            </Box>
          </Box>
        </Box>
      </Box>
      <ZoomInOut
        value={zoomScale}
        zoomIn={() => {
          setZoomScale(zoomScale + 0.1);
        }}
        zoomOut={() => {
          setZoomScale(zoomScale - 0.1);
        }}
      />
      <ViewDetails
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
      />
    </Fragment>
  );
};

export default PaperlessPlanning;

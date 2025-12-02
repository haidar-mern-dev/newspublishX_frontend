import { Box, Typography } from '@mui/material';
import * as fabric from 'fabric';
import { Eye, History, PenLine, RefreshCw, Search, Trash2 } from 'lucide-react';
import { Fragment, useEffect, useRef, useState } from 'react';
import Compare from '../../components/paperlessPageManagement/Compare';
import FreeDrawingOptions from '../../components/paperlessPageManagement/FreeDrwingContent';
import Information from '../../components/paperlessPageManagement/Information';
import ManagementTopBar from '../../components/paperlessPageManagement/ManagementTopBar';
import PaperlessDrawer from '../../components/paperlessPageManagement/PaperlessDrawer';
import ZoomInOut from '../../components/paperlessPageManagement/ZoomInOut';
import ConfirmationModal from '../../components/popups/Common/ConfirmationModal';
import NoteModal from '../../components/popups/PaperlessManagement/NoteModal';
import RelatedStoriesModal from '../../components/popups/PaperlessManagement/RelatedStoriesModal';
import {
  CustomAccordion,
  CustomIconButton,
  CustomImage,
  CustomSeperator,
  CustomTab,
} from '../../components/ui';
import Images from '../../utils/images';
import palette from '../../theme/palette';
import RestoreRevisionModal from '../../components/popups/PaperlessManagement/RestoreRevisionModal';
import ViewDetails from '../../components/popups/PaperlessManagement/ViewDetails';
import annotationStyles from './annotations.module.scss';
import AnnotationPopup from './AnotationPopup';
import { MARKER_COLORS } from '../../utils/constants';
import "./paperlessManagement.scss"
import TextAmendments from '../../components/paperlessPageManagement/TextAmendments';

const PaperlessManagement = () => {
  const [relatedStoriesModalOpen, setRelatedStoriesModalOpen] = useState(false);
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [viewDetailsModalOpen, setViewDetailsModalOpen] = useState(false);
  const [restoreRevisionModalOpen, setRestoreRevisionModalOpen] =
    useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [textAmendmentsModalOpen, setTextAmendmentsModalOpen] = useState(false);
  const [storyActiveTab, setStoryActiveTab] = useState(0);
  const [allPagesModalOpen, setAllPagesModalOpen] = useState(false);
  const [canvas, setCanvas] = useState(null);
  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(5);
  const canvasRef = useRef(null);
  const [annotations, setAnnotations] = useState([]);
  const [selectedAnnotation, setSelectedAnnotation] = useState(null);
  const [annotationText, setAnnotationText] = useState('');
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [zoomScale, setZoomScale] = useState(1);
  const [selectedTool, setSelectedTool] = useState(null);

  const [textAmendments, setTextAmendments] = useState([
    {
      id: '1',
      x: 200,
      y: 120,
      width: 70,
      height: 80,
      color: 'rgba(255, 255, 0, 0.3)',
      text: ''
    },
    {
      id: '2',
      x: 430,
      y: 230,
      width: 160,
      height: 155,
      color: 'rgba(0, 255, 0, 0.3)',
      text: ''
    }
  ]);

  const tabs = ['All Logs', 'Annotation', 'Text Amendments', 'Compare', 'Information', 'Free Drawing'];
  const panels = [
    {
      id: 1,
      title: (
        <>
          <Box className="headerWrap" sx={{ mb: '0 !important' }}>
            <CustomImage src={Images.aUnderlineImage} alt="..." className="" />
            <Typography variant="body2" component="h3" fontWeight={700}>
              Text Amendments
            </Typography>
          </Box>
          <Box
            className="listWrap hide-on-expand"
            sx={{ mt: '12px !important' }}
          >
            <Box className="listItem">
              <Typography
                variant="body2"
                component="h4"
                fontWeight={600}
                className="listItemTitle"
              >
                Story
              </Typography>
              <Typography
                variant="body2"
                component="p"
                className="listItemDescription"
              >
                -
              </Typography>
            </Box>
            <Box className="listItem">
              <Typography
                variant="body2"
                component="h4"
                fontWeight={600}
                className="listItemTitle"
              >
                Note
              </Typography>
              <Typography
                variant="body2"
                component="p"
                className="listItemDescription"
              >
                -
              </Typography>
            </Box>
          </Box>
        </>
      ),
      content: (
        <Box
          className="paperlessBodyLeftItems"
          sx={{ padding: '0 !important' }}
        >
          <Box className="paperlessTopHeader">
            <Box className="listWrap">
              <Box className="listItem">
                <Typography
                  variant="body2"
                  component="h4"
                  fontWeight={600}
                  className="listItemTitle"
                >
                  Ref
                </Typography>
                <Typography
                  variant="body2"
                  component="p"
                  className="listItemDescription"
                >
                  498075
                </Typography>
              </Box>
              <Box className="listItem">
                <Typography
                  variant="body2"
                  component="h4"
                  fontWeight={600}
                  className="listItemTitle"
                >
                  Date Created
                </Typography>
                <Typography
                  variant="body2"
                  component="p"
                  className="listItemDescription"
                >
                  22-08-2024 132040
                </Typography>
              </Box>
              <Box className="listItem">
                <Typography
                  variant="body2"
                  component="h4"
                  fontWeight={600}
                  className="listItemTitle"
                >
                  From
                </Typography>
                <Typography
                  variant="body2"
                  component="p"
                  className="listItemDescription"
                >
                  Root Admin
                </Typography>
              </Box>
              <Box className="listItem">
                <Typography
                  variant="body2"
                  component="h4"
                  fontWeight={600}
                  className="listItemTitle"
                >
                  Status
                </Typography>
                <Typography
                  variant="body2"
                  component="p"
                  className="listItemDescription"
                >
                  -
                </Typography>
              </Box>
              <Box className="listItem">
                <Typography
                  variant="body2"
                  component="h4"
                  fontWeight={600}
                  className="listItemTitle"
                >
                  Ref
                </Typography>
                <Typography
                  variant="body2"
                  component="p"
                  className="listItemDescription"
                >
                  498075
                </Typography>
              </Box>
              <Box className="listItem">
                <Typography
                  variant="body2"
                  component="h4"
                  fontWeight={600}
                  className="listItemTitle"
                >
                  Date Created
                </Typography>
                <Typography
                  variant="body2"
                  component="p"
                  className="listItemDescription"
                >
                  22-08-2024 132040
                </Typography>
              </Box>
              <Box className="listItem">
                <Typography
                  variant="body2"
                  component="h4"
                  fontWeight={600}
                  className="listItemTitle"
                >
                  From
                </Typography>
                <Typography
                  variant="body2"
                  component="p"
                  className="listItemDescription"
                >
                  Root Admin
                </Typography>
              </Box>
              <Box className="listItem">
                <Typography
                  variant="body2"
                  component="h4"
                  fontWeight={600}
                  className="listItemTitle"
                >
                  Status
                </Typography>
                <Typography
                  variant="body2"
                  component="p"
                  className="listItemDescription"
                >
                  -
                </Typography>
              </Box>
            </Box>
          </Box>
          <Box className="paperlessFooter">
            <CustomIconButton color="secondary">
              <Search />
            </CustomIconButton>
            <CustomIconButton
              color="secondary"
              onClick={() => setDeleteModalOpen(true)}
            >
              <Trash2 />
            </CustomIconButton>
            <CustomIconButton
              color="secondary"
              onClick={() => setRestoreRevisionModalOpen(true)}
            >
              <RefreshCw />
            </CustomIconButton>
            <CustomIconButton
              color="secondary"
              onClick={() => setNoteModalOpen(true)}
            >
              <PenLine />
            </CustomIconButton>
            <CustomIconButton color="secondary">
              <Eye />
            </CustomIconButton>
            <CustomIconButton color="secondary">
              <History />
            </CustomIconButton>
          </Box>
        </Box>
      ),
    },
  ];

  useEffect(() => {
    // Calculate canvas size based on container
    const container = document.querySelector(`.paperlessBodyRight`);
    const containerWidth = container ? container.clientWidth : window.innerWidth - 400;
    const containerHeight = container ? container.clientHeight : window.innerHeight - 100;

    // Initialize canvas with proper dimensions
    const fabricCanvas = new fabric.Canvas(canvasRef.current, {
      width: containerWidth,
      height: containerHeight,
      isDrawingMode: false,
      selection: false,
      backgroundColor: '#e0e0e0'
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


    const loadImageDirectly = () => {
      const imgElement = new Image();
      imgElement.crossOrigin = "anonymous";

      imgElement.onload = function () {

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
        fabricCanvas.renderAll();
        setBackgroundImage(fabricImage);

        // Set initial zoom to 120%
        fabricCanvas.setZoom(1.2);
        setZoomScale(1.2);
      };

      imgElement.onerror = function (err) {
        console.error("Direct image loading failed:", err);
        tryPlaceholderImage();
      };

      imgElement.src = Images.paperlessDemoImage;
    };

    const tryPlaceholderImage = () => {
      const placeholderUrl = "https://via.placeholder.com/800x600.png?text=Document+Image";

      const placeholderImg = new Image();
      placeholderImg.crossOrigin = "anonymous";

      placeholderImg.onload = function () {

        const fabricImage = new fabric.Image(placeholderImg, {
          selectable: false,
          evented: false
        });

        // Calculate scale to fit
        const canvasWidth = fabricCanvas.width;
        const canvasHeight = fabricCanvas.height;

        fabricImage.set({
          scaleX: canvasWidth / placeholderImg.width,
          scaleY: canvasHeight / placeholderImg.height,
          left: canvasWidth / 2,
          top: canvasHeight / 2,
          originX: 'center',
          originY: 'center'
        });

        fabricCanvas.add(fabricImage);
        fabricCanvas.renderAll();
        setBackgroundImage(fabricImage);
      };

      placeholderImg.onerror = function () {
        console.error("Even placeholder image failed to load");
      };

      placeholderImg.src = placeholderUrl;
    };

    // Start image loading process
    loadImageDirectly();

    // Initialize drawing brush
    fabricCanvas.freeDrawingBrush = new fabric.PencilBrush(fabricCanvas);
    fabricCanvas.freeDrawingBrush.width = brushSize;
    fabricCanvas.freeDrawingBrush.color = color;

    // Set default tool to hand
    fabricCanvas.defaultCursor = 'grab';
    fabricCanvas.hoverCursor = 'grab';

    // Add panning capability with both left and middle mouse buttons when in hand mode
    fabricCanvas.on('mouse:down', (opt) => {
      if (opt.e.button === 0 || opt.e.button === 1) { // Left or middle mouse button
        const activeObject = fabricCanvas.getActiveObject();
        // Only enable panning if no object is selected or we're in hand mode
        if (!activeObject && fabricCanvas.defaultCursor === 'grab') {
          fabricCanvas.isDragging = true;
          fabricCanvas.selection = false;
          fabricCanvas.lastPosX = opt.e.clientX;
          fabricCanvas.lastPosY = opt.e.clientY;
          fabricCanvas.requestRenderAll();
        }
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

    fabricCanvas.on('mouse:up', (opt) => {
      fabricCanvas.isDragging = false;
      fabricCanvas.selection = true;
    });

    setCanvas(fabricCanvas);

    fabricCanvas.on('path:created', function (e) {
      e.path.set('objectType', 'drawing');
    });

    return () => {
      fabricCanvas.dispose();
      window.removeEventListener('resize', () => { });
    };
  }, []);

  // Improve zoom button handlers
  const handleZoomIn = () => {
    if (!canvas) return;

    let newZoom = zoomScale + 0.1;
    if (newZoom > 20) newZoom = 20;

    // Get canvas center
    const center = {
      x: canvas.width / 2,
      y: canvas.height / 2
    };

    // Apply zoom
    canvas.setZoom(newZoom);
    setZoomScale(newZoom);

    // Trigger update for annotations
    canvas.fire('zoom:changed');
    canvas.renderAll();
  };

  const handleZoomOut = () => {
    if (!canvas) return;

    let newZoom = zoomScale - 0.1;
    if (newZoom < 0.1) newZoom = 0.1;

    // Get canvas center
    const center = {
      x: canvas.width / 2,
      y: canvas.height / 2
    };

    // Apply zoom
    canvas.setZoom(newZoom);
    setZoomScale(newZoom);

    // Trigger update for annotations
    canvas.fire('zoom:changed');
    canvas.renderAll();
  };


  const handleAnnotationAreaDoubleClick = (e) => {
    if (storyActiveTab !== 1 || !canvas) return;

    // Get mouse position relative to canvas, accounting for zoom and pan
    const pointer = canvas.getPointer(e);

    // Get a random color from the array
    const randomColor = MARKER_COLORS[Math.floor(Math.random() * MARKER_COLORS.length)];

    const newAnnotation = {
      id: Date.now().toString(),
      x: pointer.x,
      y: pointer.y,
      text: '',
      color: randomColor
    };

    setAnnotations([...annotations, newAnnotation]);
    setSelectedAnnotation(newAnnotation.id);
    setAnnotationText('');

    const rect = e.currentTarget.getBoundingClientRect();
    const screenPosition = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };

    setPopupPosition(screenPosition);
    setAnnotationPopupOpen(true);
  };

  // Update handleAnnotationMarkerClick to account for zoom
  const handleAnnotationMarkerClick = (e, annotationId) => {
    e.stopPropagation(); // Prevent creating a new annotation

    const annotation = annotations.find(a => a.id === annotationId);
    if (!annotation) return;

    setSelectedAnnotation(annotationId);
    setAnnotationText(annotation.text);

    // Use screen coordinates for the popup
    const rect = e.currentTarget.getBoundingClientRect();
    const screenPosition = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };

    setPopupPosition(screenPosition);
    setAnnotationPopupOpen(true);
  };

  const [popupPosition, setPopupPosition] = useState({ x: 0, y: 0 });
  const [annotationPopupOpen, setAnnotationPopupOpen] = useState(false);

  // Save the annotation text - update to work with AnnotationPopup
  const handleSaveAnnotation = () => {
    if (!selectedAnnotation) return;

    // Update annotations array with new text
    setAnnotations(
      annotations.map((annotation) =>
        annotation.id === selectedAnnotation
          ? { ...annotation, text: annotationText }
          : annotation
      )
    );

    setSelectedAnnotation(null);
    setAnnotationPopupOpen(false);
  };

  // Delete an annotation
  const handleDeleteAnnotation = () => {
    if (!selectedAnnotation) return;

    setAnnotations(
      annotations.filter((annotation) => annotation.id !== selectedAnnotation)
    );

    setSelectedAnnotation(null);
    setAnnotationPopupOpen(false);
  };

  useEffect(() => {
    if (!canvas) return;

    if (storyActiveTab === 3) {
      canvas.isDrawingMode = false;
      canvas.defaultCursor = 'grab';
      canvas.hoverCursor = 'grab';

      canvas.forEachObject(obj => {
        obj.selectable = false;
        obj.evented = false;
      });

      setSelectedTool && setSelectedTool(FreeDrawingOptions[0]);
    } else {
      // Disable drawing mode for other tabs
      canvas.isDrawingMode = false;
    }
  }, [canvas, storyActiveTab]);

  const handleTakeScreenshot = () => {
    if (!canvas) return;

    const dataURL = canvas.toDataURL({
      format: 'png',
      quality: 1.0,
      multiplier: 1
    });

    // Create a temporary link element to download the image
    const link = document.createElement('a');
    link.href = dataURL;
    link.download = `canvas-screenshot-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleToolSelect = (tool) => {
    if (!canvas || storyActiveTab !== 3) return;

    // First, clean up any previous tool's event handlers
    canvas.fire('tool:changed');

    // Dispatch to the selected tool handler
    switch (tool.title.toLowerCase()) {
      case 'hand':
        canvas.isDrawingMode = false;
        canvas.selection = true;
        canvas.defaultCursor = 'grab';
        canvas.hoverCursor = 'grab';
        // Make all objects non-selectable in hand mode
        canvas.forEachObject(obj => {
          // Check if it's a background image
          if (obj === backgroundImage || obj.objectType === 'background') {
            obj.selectable = false;
            obj.evented = false;
          } else {
            obj.selectable = false;
            obj.evented = false;
          }
        });
        break;
      case 'pencil':
        canvas.isDrawingMode = true;
        canvas.freeDrawingBrush = new fabric.PencilBrush(canvas);
        canvas.freeDrawingBrush.color = color;
        canvas.freeDrawingBrush.width = brushSize;
        canvas.defaultCursor = 'crosshair';
        canvas.hoverCursor = 'crosshair';
        // Reset object selectability
        canvas.forEachObject(obj => {
          if (obj === backgroundImage || obj.objectType === 'background') {
            obj.selectable = false;
            obj.evented = false;
          } else {
            obj.selectable = true;
            obj.evented = true;
          }
        });
        break;
      case 'square': {
        canvas.isDrawingMode = false;
        canvas.selection = true;
        canvas.defaultCursor = 'default';
        canvas.hoverCursor = 'default';
        // Reset object selectability
        canvas.forEachObject(obj => {
          if (obj === backgroundImage || obj.objectType === 'background') {
            obj.selectable = false;
            obj.evented = false;
          } else {
            obj.selectable = true;
            obj.evented = true;
          }
        });

        // Center the shape on visible canvas area
        const centerX = canvas.getWidth() / 2;
        const centerY = canvas.getHeight() / 2;

        const rect = new fabric.Rect({
          left: centerX - 50,
          top: centerY - 50,
          width: 100,
          height: 100,
          fill: 'transparent',
          stroke: color,
          strokeWidth: 2,
          selectable: true,
          originX: 'center',
          originY: 'center',
          objectType: 'drawing'  // Add this to identify as drawing object
        });
        canvas.add(rect);
        canvas.setActiveObject(rect);
        break;
      }
      case 'circle': {
        canvas.isDrawingMode = false;
        canvas.selection = true;
        canvas.defaultCursor = 'default';
        canvas.hoverCursor = 'default';
        // Reset object selectability
        canvas.forEachObject(obj => {
          if (obj === backgroundImage || obj.objectType === 'background') {
            obj.selectable = false;
            obj.evented = false;
          } else {
            obj.selectable = true;
            obj.evented = true;
          }
        });

        // Center the shape on visible canvas area
        const circleCenterX = canvas.getWidth() / 2;
        const circleCenterY = canvas.getHeight() / 2;

        const circle = new fabric.Circle({
          left: circleCenterX,
          top: circleCenterY,
          radius: 50,
          fill: 'transparent',
          stroke: color,
          strokeWidth: 2,
          selectable: true,
          originX: 'center',
          originY: 'center',
          objectType: 'drawing'  // Add this to identify as drawing object
        });
        canvas.add(circle);
        canvas.setActiveObject(circle);
        break;
      }
      case 'eraser':
        (() => {
          canvas.isDrawingMode = false;
          canvas.defaultCursor = 'crosshair';
          canvas.hoverCursor = 'crosshair';
          // Allow selecting objects
          canvas.forEachObject(obj => {
            if (obj === backgroundImage || obj.objectType === 'background') {
              obj.selectable = false;
              obj.evented = false;
            } else {
              obj.selectable = true;
              obj.evented = true;
            }
          });


          const eraserCursor = new fabric.Circle({
            left: 0,
            top: 0,
            radius: 15,
            fill: 'rgba(56, 72, 247, 0.2)',
            stroke: 'transparent',
            strokeWidth: 3,
            originX: 'center',
            originY: 'center',
            selectable: false,
            evented: false,

          });
          canvas.add(eraserCursor);

          let isErasing = false;

          const onEraserMove = (opt) => {
            const pointer = canvas.getPointer(opt.e);
            eraserCursor.set({
              left: pointer.x,
              top: pointer.y
            });
            canvas.renderAll();

            if (isErasing) {
              canvas.forEachObject(obj => {
                if (obj !== eraserCursor && obj !== backgroundImage && obj.objectType !== 'background') {
                  if (obj.containsPoint(pointer) ||
                    (obj.getBoundingRect().left <= pointer.x &&
                      obj.getBoundingRect().top <= pointer.y &&
                      obj.getBoundingRect().left + obj.getBoundingRect().width >= pointer.x &&
                      obj.getBoundingRect().top + obj.getBoundingRect().height >= pointer.y)) {
                    canvas.remove(obj);
                  }
                }
              });
            }
          };

          // Mouse down to start erasing
          const onEraserDown = (opt) => {
            isErasing = true;
            const pointer = canvas.getPointer(opt.e);

            // Immediately check for objects under the eraser when clicked
            canvas.forEachObject(obj => {
              if (obj !== eraserCursor && obj !== backgroundImage && obj.objectType !== 'background') {
                if (obj.containsPoint(pointer) ||
                  (obj.getBoundingRect().left <= pointer.x &&
                    obj.getBoundingRect().top <= pointer.y &&
                    obj.getBoundingRect().left + obj.getBoundingRect().width >= pointer.x &&
                    obj.getBoundingRect().top + obj.getBoundingRect().height >= pointer.y)) {
                  canvas.remove(obj);
                }
              }
            });
          };

          // Function to clean up eraser mode
          const cleanUpEraser = () => {
            canvas.remove(eraserCursor);
            canvas.off('mouse:move', onEraserMove);
            canvas.off('mouse:down', onEraserDown);
            canvas.off('mouse:up', onEraserUp);
          };

          // Handle mouse up to stop erasing
          const onEraserUp = () => {
            isErasing = false;
          };

          // Attach event handlers
          canvas.on('mouse:move', onEraserMove);
          canvas.on('mouse:down', onEraserDown);
          canvas.on('mouse:up', onEraserUp);

          // Clean up when switching to other tools
          const handleSwitchTool = () => {
            cleanUpEraser();
          };

          // Attach this for cleanup when another tool is selected
          canvas.once('tool:changed', handleSwitchTool);
        })();
        break;
      case 'camera':
        handleTakeScreenshot();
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
      canvas.renderAll(); // Ensure canvas is updated
    }
  };

  // Update how we render annotations
  const renderAnnotations = () => {
    if (!canvas || storyActiveTab !== 1) return null;

    return (
      <div className={annotationStyles.annotationLayer}>
        {annotations.map((annotation, index) => {
          // Convert canvas coordinates to screen coordinates
          const screenCoords = fabricToScreenCoordinates(annotation.x, annotation.y);

          return (
            <div
              key={annotation.id}
              className={annotationStyles.annotationMarker}
              style={{
                left: screenCoords.x,
                top: screenCoords.y,
                backgroundColor: annotation.color || '#FF9F45'
              }}
              onClick={(e) => handleAnnotationMarkerClick(e, annotation.id)}
            >
              {index + 1}

              {annotation.text && (
                <div className={annotationStyles.annotationTooltip}>
                  {annotation.text}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const fabricToScreenCoordinates = (x, y) => {
    if (!canvas) return { x, y };

    const zoom = canvas.getZoom();
    const pan = canvas.viewportTransform;

    // Calculate screen coordinates
    const screenX = x * zoom + pan[4];
    const screenY = y * zoom + pan[5];

    return { x: screenX, y: screenY };
  };

  useEffect(() => {
    if (!canvas) return;

    const updateAnnotationPositions = () => {
      setAnnotations([...annotations]);
    };

    canvas.on('zoom:changed', updateAnnotationPositions);
    canvas.on('object:moving', updateAnnotationPositions);
    canvas.on('mouse:up', updateAnnotationPositions);

    return () => {
      canvas.off('zoom:changed', updateAnnotationPositions);
      canvas.off('object:moving', updateAnnotationPositions);
      canvas.off('mouse:up', updateAnnotationPositions);
    };
  }, [canvas, annotations]);


  // Modify the canvas event handler for mouse events
  useEffect(() => {
    if (!canvas) return;

    const handleObjectAdded = (e) => {
      const obj = e.target;
      if (!obj) return;

      // Set visibility based on current tab
      if (obj !== backgroundImage && obj.objectType !== 'background') {
        if (storyActiveTab === 3) {
          obj.set('objectType', 'drawing');
        } else if (storyActiveTab === 1) {
          obj.set('objectType', 'annotation');
        }

        obj.set('visible',
          (obj.objectType === 'drawing' && storyActiveTab === 3) ||
          (obj.objectType === 'annotation' && storyActiveTab === 1));
      }
    };

    canvas.on('object:added', handleObjectAdded);

    return () => {
      canvas.off('object:added', handleObjectAdded);
    };
  }, [canvas, storyActiveTab, backgroundImage]);

  // Add this useEffect to control object visibility when tabs change
  useEffect(() => {
    if (!canvas) return;

    // Hide/show objects based on active tab
    canvas.getObjects().forEach(obj => {
      // Skip the background image - always keep it visible
      if (obj === backgroundImage || obj.objectType === 'background') {
        obj.visible = true;
      }
      // For drawing objects (circles, squares, pencil paths)
      else if (obj.objectType === 'drawing' || (!obj.objectType && storyActiveTab === 3)) {
        obj.visible = storyActiveTab === 3;
      }
      // For annotation objects (currently managed separately via React state)
      else if (obj.objectType === 'annotation') {
        obj.visible = storyActiveTab === 1;
      }
      // Default case - if object type is unknown
      else {
        // For objects created in free drawing tab
        const wasCreatedInDrawingTab = canvas.getObjects().indexOf(obj) > 0;
        obj.visible = storyActiveTab === 3 && wasCreatedInDrawingTab;
      }
    });

    // Update canvas to reflect visibility changes
    canvas.renderAll();
  }, [canvas, storyActiveTab, backgroundImage]);

  // Add this function to convert canvas coordinates to screen coordinates for text amendments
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
    if (!canvas || storyActiveTab !== 2) return null;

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
    setTextAmendmentsModalOpen(true);
  };

  useEffect(() => {
    if (!canvas) return;

    const updatePositions = () => {
      if (storyActiveTab === 1) {
        setAnnotations([...annotations]);
      } else if (storyActiveTab === 2) {
        setTextAmendments([...textAmendments]);
      }
    };

    canvas.on('zoom:changed', updatePositions);
    canvas.on('object:moving', updatePositions);
    canvas.on('mouse:up', updatePositions);

    return () => {
      canvas.off('zoom:changed', updatePositions);
      canvas.off('object:moving', updatePositions);
      canvas.off('mouse:up', updatePositions);
    };
  }, [canvas, annotations, textAmendments, storyActiveTab]);

  return (
    <Fragment>
      <Box component="main" sx={{ flexGrow: 1, pb: 0 }}>
        <PaperlessDrawer />
        <ManagementTopBar
          setAllPagesModalOpen={setAllPagesModalOpen}
          allPagesModalOpen={allPagesModalOpen}
        />

        <Box className="paperlessBody">
          <Box className="paperlessBodyLeft">
            <Box className="paperlessBodyLeftItems">
              <Box sx={{ margin: '0 -24px' }}>
                <CustomTab
                  tabs={tabs}
                  value={storyActiveTab}
                  onChange={setStoryActiveTab}
                />
              </Box>
              {storyActiveTab === 0 && (
                <>
                  <Box className="accordion-right-icon accordion-arrow-down remove-accordion-styles">
                    <CustomAccordion panels={panels} defaultExpanded />
                  </Box>
                  <CustomSeperator
                    width="100%"
                    height="1px"
                    color={palette.neutral[200]}
                  />
                  <Box className="accordion-right-icon accordion-arrow-down remove-accordion-styles">
                    <CustomAccordion panels={panels} defaultExpanded />
                  </Box>
                </>
              )}
              {storyActiveTab === 1 && (
                <>
                  <Box className="accordion-right-icon accordion-arrow-down remove-accordion-styles">
                    <CustomAccordion panels={panels} defaultExpanded />
                  </Box>
                  <CustomSeperator
                    width="100%"
                    height="1px"
                    color={palette.neutral[200]}
                  />
                  <Box className="accordion-right-icon accordion-arrow-down remove-accordion-styles">
                    <CustomAccordion panels={panels} defaultExpanded />
                  </Box>
                </>
              )}
              {storyActiveTab === 2 && (
                <TextAmendments />
              )}
              {storyActiveTab === 3 && (
                <>
                  <Compare />
                </>
              )}
              {storyActiveTab === 4 && (
                <>
                  <Information />
                </>
              )}
              {storyActiveTab === 5 && (
                <>
                  <FreeDrawingOptions
                    onToolSelect={handleToolSelect}
                    currentColor={color}
                    onColorChange={handleColorChange}
                    brushSize={brushSize}
                    onBrushSizeChange={handleBrushSizeChange}
                    selectedTool={selectedTool || FreeDrawingOptions[0]} // Use hand tool as default
                  />
                </>
              )}
            </Box>
          </Box>
          <Box
            className="paperlessBodyRight"
            sx={{
              position: 'relative',
              height: 'calc(100vh - 64px)', // Subtract header height
              overflow: 'hidden' // Prevent double scrollbars
            }}
            onDoubleClick={storyActiveTab === 1 ? handleAnnotationAreaDoubleClick : undefined}
          >
            <Box
              sx={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: '100%',
                height: '100%',
                minWidth: '100%',
                minHeight: '100%'
              }}
            >
              <canvas ref={canvasRef} />
            </Box>

            {storyActiveTab === 1 && renderAnnotations()}
            {storyActiveTab === 2 && renderTextAmendments()}
          </Box>
        </Box>
      </Box>
      <ZoomInOut
        value={zoomScale}
        zoomIn={handleZoomIn}
        zoomOut={handleZoomOut}
      />
      {viewDetailsModalOpen && (
        <ViewDetails
          open={viewDetailsModalOpen}
          handleClose={() => setViewDetailsModalOpen(false)}
        />
      )}
      {relatedStoriesModalOpen && (
        <RelatedStoriesModal
          open={relatedStoriesModalOpen}
          handleClose={() => setRelatedStoriesModalOpen(false)}
        />
      )}
      {noteModalOpen && (
        <NoteModal
          open={noteModalOpen}
          handleClose={() => setNoteModalOpen(false)}
        />
      )}

      {restoreRevisionModalOpen && (
        <RestoreRevisionModal
          open={restoreRevisionModalOpen}
          handleClose={() => setRestoreRevisionModalOpen(false)}
        />
      )}
      {deleteModalOpen && (
        <ConfirmationModal
          open={deleteModalOpen}
          handleClose={() => setDeleteModalOpen(false)}
          title="Delete"
          message="Are you sure you want to delete this story?"
          confirmFunc={() => setDeleteModalOpen(false)}
          confirmText="Delete"
        />
      )}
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
      {annotationPopupOpen && (
        <AnnotationPopup
          annotationPopupOpen={annotationPopupOpen}
          setAnnotationPopupOpen={setAnnotationPopupOpen}
          popupPosition={popupPosition}
          annotationText={annotationText}
          setAnnotationText={setAnnotationText}
          handleSaveAnnotation={handleSaveAnnotation}
          handleDeleteAnnotation={handleDeleteAnnotation}
        />
      )}
    </Fragment>
  );
};

export default PaperlessManagement;

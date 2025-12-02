import { Box, Typography, CircularProgress } from '@mui/material';
import { useEffect, useState } from 'react';
import GridLayout from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { deleteWidget } from '../../api/digitalBuilder';
import { setMultipleComponentsVisibility } from '../../store/actions/digitalBuilderActions';
import palette from '../../theme/palette';
import ReusableModal from '../common/ReusableModal';
import * as UiComponents from '../ui';
import useElementWidth from './useWidthHook';
import { Info } from 'lucide-react';

const PageLayoutEditor = ({
  pageWidgets,
  setPageWidgets,
  setShowCopyModal,
  setWidgetId,
  refreshWidgets,
}) => {
  const dispatch = useDispatch();
  const [width, ref] = useElementWidth();
  const [layout, setLayout] = useState([]);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [widgetToDelete, setWidgetToDelete] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    if (pageWidgets && pageWidgets.length > 0) {
      const mappedLayout = pageWidgets.map((widget) => ({
        i: widget.id.toString(),
        x: widget.col - 1,
        y: widget.row - 1,
        w: widget.width,
        h: widget.height,
      }));
      setLayout(mappedLayout);
    }
  }, [pageWidgets]);

  const handleDrag = (newLayout) => {
    const updatedWidgets = newLayout.map((widget) => {
      // Find the original widget based on the id
      const originalWidget = pageWidgets.find(
        (w) => w.id.toString() === widget.i
      );
      return {
        ...originalWidget, // Copy the widget's original data
        id: widget.i, // Keep the updated layout properties
        col: widget.x + 1,
        row: widget.y + 1,
        width: widget.w,
        height: widget.h,
      };
    });

    setPageWidgets(updatedWidgets);
  };

  const handleDeleteClick = (widgetId) => {
    setWidgetToDelete(widgetId);
    setOpenDeleteDialog(true);
  };
  const handleDeleteConfirm = async () => {
    if (!widgetToDelete) return;
    setDeleteLoading(true);
    try {
      const response = await deleteWidget({ id: widgetToDelete });
      if (response.success) {
        toast.success('Widget deleted successfully!');
        refreshWidgets();
        // setPageWidgets((prevWidgets) =>
        //   prevWidgets.filter((widget) => widget.id !== widgetToDelete)
        // );
      } else {
        toast.error('Failed to delete widget.');
      }
    } catch (error) {
      console.error('Error deleting widget:', error);
      toast.error('An error occurred while deleting.');
    }
    setDeleteLoading(false);
    setOpenDeleteDialog(false);
  };

  // const handleDeleteWidget = async (widgetId) => {
  //   const confirmDelete = window.confirm(
  //     'Are you sure you want to delete this widget?'
  //   );
  //   if (!confirmDelete) return;

  //   try {
  //     const response = await deleteWidget({ id: widgetId });
  //     if (response.success) {
  //       toast.success('Widget deleted successfully!');
  //       setPageWidgets((prevWidgets) =>
  //         prevWidgets.filter((widget) => widget.id !== widgetId)
  //       );
  //     } else {
  //       toast.error('Failed to delete widget.');
  //     }
  //   } catch (error) {
  //     console.error('Error deleting widget:', error);
  //     toast.error('An error occurred while deleting.');
  //   }
  // };

  const handleResize = (newLayout) => {
    const updatedWidgets = newLayout.map((widget) => {
      const originalWidget = pageWidgets.find(
        (w) => w.id.toString() === widget.i
      );
      return {
        ...originalWidget,
        id: widget.i,
        col: widget.x + 1,
        row: widget.y + 1,
        width: widget.w,
        height: widget.h,
      };
    });

    setPageWidgets(updatedWidgets);
  };

  const actionEditWidgetById = (widgetId) => {
    const updatedComponents = {
      pageLayout: { isVisible: false },
      editWidget: { isVisible: true, data: { id: widgetId } },
    };

    dispatch(setMultipleComponentsVisibility(updatedComponents));
  };

  const handleOptionClick = (option, widgetId) => {
    switch (option) {
      case 'Edit':
        actionEditWidgetById(widgetId.i);

        break;
      case 'Copy':
        setWidgetId(widgetId.i);
        setShowCopyModal(true);
        break;
      case 'Delete':
        handleDeleteClick(widgetId.i);
        break;
      default:
        console.log('No action for this option');
    }
  };

  return (
    <Box ref={ref} className="custom-widget-wrap">
      <GridLayout
        className="layout"
        layout={layout}
        cols={12}
        rowHeight={30}
        width={width}
        onDrag={handleDrag}
        onResize={handleResize}
      >
        {layout.map((widget) => {
          const correspondingWidget = pageWidgets.find(
            (w) => w.id.toString() === widget.i
          );

          return (
            <div key={widget.i}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  width: '100%',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  height: 'min-content',
                  borderBottom: `1px solid ${palette.neutral[200]}`,
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 2,
                  }}
                >
                  <Typography
                    variant="h6"
                    fontWeight={600}
                    sx={{ display: 'flex', alignItems: 'center', gap: 2 }}
                  >
                    {correspondingWidget?.name}{' '}
                    <UiComponents.CustomTooltip
                      title={
                        <>
                          <Typography variant="body2">{`Element Type: ${correspondingWidget?.element_type?.elt_name}`}</Typography>
                          <Typography variant="body2">{`Component: ${correspondingWidget?.component?.title}`}</Typography>
                          <Typography variant="body2">{`X: ${widget.x}, Y: ${widget.y}`}</Typography>
                          <Typography variant="small">{`col: ${widget.w}, row: ${widget.h}`}</Typography>
                        </>
                      }
                    >
                      <Info color={palette.text.secondary} size={16} />
                    </UiComponents.CustomTooltip>
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 2,
                  }}
                >
                  {/* <UiComponents.CustomIconButton color="secondary">
                    <PenLine />
                  </UiComponents.CustomIconButton>
                  <UiComponents.CustomIconButton color="secondary">
                    <Copy />
                  </UiComponents.CustomIconButton>
                  <UiComponents.CustomIconButton color="secondary">
                    <Trash2 />
                  </UiComponents.CustomIconButton> */}
                  <UiComponents.CustomMoreIconDropdown
                    options={['Edit', 'Copy', 'Delete']}
                    className="custom-menu"
                    onOptionSelect={(option) =>
                      handleOptionClick(option, widget)
                    }
                  />
                </Box>
              </Box>

              <Typography
                variant="small"
                fontWeight={600}
                className="size-info"
              >{`col: ${widget.w}, row: ${widget.h}`}</Typography>
            </div>
          );
        })}
      </GridLayout>

      <ReusableModal
        open={openDeleteDialog}
        title="Delete Widget"
        handleClose={() => setOpenDeleteDialog(false)}
        size={{ maxWidth: '600px' }}
      >
        <Box>
          <p> Are you sure you want to delete this Widget ??</p>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 3 }}>
            <UiComponents.CustomButton
              variant="outlined"
              color="primary"
              onClick={() => setOpenDeleteDialog(false)}
              disabled={deleteLoading}
            >
              Close
            </UiComponents.CustomButton>
            <UiComponents.CustomButton
              size="large"
              variant="contained"
              type="submit"
              onClick={() => handleDeleteConfirm()}
              disabled={deleteLoading}
            >
              {deleteLoading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                'Yes'
              )}
            </UiComponents.CustomButton>
          </Box>
        </Box>
      </ReusableModal>
    </Box>
  );
};

export default PageLayoutEditor;

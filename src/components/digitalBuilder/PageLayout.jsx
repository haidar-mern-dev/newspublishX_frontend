import { Box, CircularProgress, Typography } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';

import { getPageWidgets, updateWidgetsLayout } from '../../api/digitalBuilder';
import { setMultipleComponentsVisibility } from '../../store/actions/digitalBuilderActions';
import palette from '../../theme/palette';
import CopyWidgetModel from '../popups/DigitalBuilder/CopyWidgetModel';
import * as UiComponents from '../ui';

import PageLayoutEditor from './PageLayoutEditor';

const PageLayout = ({ selectedPageId, showEditWidgetWithId }) => {
  const dispatch = useDispatch();

  const [pageWidgets, setPageWidgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showCopyModal, setShowCopyModal] = useState(false);
  const [widgetId, setWidgetId] = useState('');
  const [isAddWidget, setIsAddWidget] = useState(false);
  const [triggerFetch, setTriggerFetch] = useState(0);
  const componentsVisibility = useSelector(
    (state) => state.digitalBuilder.componentsVisibility
  );

  useEffect(() => {
    const fetchPageWidgets = async () => {
      try {
        const response = await getPageWidgets({ page_id: selectedPageId });
        if (response.success) {
          setPageWidgets(response.data);
        } else {
          console.error('Error fetching page comments:', response.message);
        }
      } catch (error) {
        console.error('Failed to fetch page comments:', error);
      } finally {
        setLoading(false);
      }
    };

    if (selectedPageId) {
      fetchPageWidgets();
    }
  }, [selectedPageId, triggerFetch]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const updatedWidgets = pageWidgets.map((widget) => ({
        id: widget.id,
        row: Math.max(widget.row, 1),
        col: Math.max(widget.col, 1),
        width: widget.width,
        height: widget.height,
      }));

      const payload = {
        p_id: selectedPageId,
        widgets: updatedWidgets,
      };

      const response = await updateWidgetsLayout(payload);

      if (response.success) {
        toast.success('Widgets updated successfully!');
      } else {
        console.error('Failed to update widgets:', response.message);
      }
    } catch (error) {
      console.error('Error while saving widgets:', error);
      toast.error('An error occurred while updating widgets');
    } finally {
      setSaving(false);
    }
  };
  const handleEditWidget = () => {
    const updatedComponents = {
      iFrame: { isVisible: false },
      pageLayout: { isVisible: false },
      editWidget: {
        isVisible: true,
      },
      addComponentToWidget: {
        isVisible: true,
      },
    };
    dispatch(setMultipleComponentsVisibility(updatedComponents));
  };
  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }
  const handleWidgetCopied = () => {
    setTriggerFetch((prev) => prev + 1); // Increment trigger state to refresh widgets
  };
  const handleCloseCopyModal = () => {
    setShowCopyModal(false); // Close the modal
  };

  // if (showEditWidget) {
  //   return (
  //     <EditWidget
  //       setShowEditWidget={setShowEditWidget}
  //       isAddWidget={isAddWidget}
  //       setIsAddWidget={setIsAddWidget}
  //     />
  //   );
  // }

  return (
    <Box
      sx={{
        padding: '20px 10px',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        gap: 5,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          backgroundColor: palette.background.default,
          alignItems: 'center',
          padding: 8,
          borderRadius: 2,
          margin: '10px',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          {/* <UiComponents.CustomIconButton size="large" color="secondary">
            <ArrowLeft />
          </UiComponents.CustomIconButton> */}
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
            Page Layout
          </Typography>
        </Box>
        {saving && (
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'rgba(255, 255, 255, 0.7)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 10,
            }}
          >
            <CircularProgress />
          </Box>
        )}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            size="large"
            onClick={handleSave}
          >
            Save
          </UiComponents.CustomButton>
          <UiComponents.CustomButton
            variant="outlined"
            color="primary"
            size="large"
            startIcon={<Plus />}
            onClick={handleEditWidget}
            // onClick={() => {
            //   setIsAddWidget(true);
            //   setShowEditWidget(true);
            // }}
          >
            Add Widget
          </UiComponents.CustomButton>
        </Box>
      </Box>

      <PageLayoutEditor
        pageWidgets={pageWidgets}
        setPageWidgets={setPageWidgets}
        setShowCopyModal={setShowCopyModal}
        setWidgetId={setWidgetId}
        refreshWidgets={handleWidgetCopied}
      />
      {showCopyModal && (
        <CopyWidgetModel
          show={showCopyModal}
          handleClose={handleCloseCopyModal}
          widgetId={widgetId}
          refreshWidgets={handleWidgetCopied}
        />
      )}
    </Box>
  );
};

export default PageLayout;

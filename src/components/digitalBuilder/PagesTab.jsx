import {
  Box,
  Typography,
  List,
  CircularProgress,
} from '@mui/material';
import { FilePlus } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { getPageTypes, addPage, updatePage } from '../../api/digitalBuilder';
import { endPoints } from '../../api/endpoints';
import { postApiCallSafe } from '../../api/methods';
import {
  setSelectedPage,
  setMultipleComponentsVisibility,
} from '../../store/actions/digitalBuilderActions';
import ReusableModal from '../common/ReusableModal';
import * as UiComponents from '../ui';
import AddPageForm from './AddPageForm';
import DraggablePageItem from './DraggablePageItem';
import EditPageTab from './EditPageTab';

const PagesTab = ({
  pages,
  loading,
  channelId,
  fetchPages,
  setSelectedPageId,
  setEditPageModeOn,
}) => {
  const dispatch = useDispatch();

  // Local state for DnD and selection
  const [localPages, setLocalPages] = useState(pages);
  const [selectedPageId, setSelectedPageIdLocal] = useState(null);
  const [hoveredPageId, setHoveredPageId] = useState(null);

  // Original modal & editing states
  const [editPageMode, setEditPageMode] = useState(false);
  const [addPageModalOpen, setAddPageModalOpen] = useState(false);
  const [pageTypes, setPageTypes] = useState([]);
  const [pageTypesLoading, setPageTypesLoading] = useState(false);
  const [pageTypesError, setPageTypesError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [pageData, setPageData] = useState(null);
  const [editPageSaving, setEditPageSaving] = useState(false);
  const apiTimeoutRef = useRef(null);

  // Sync localPages when prop changes
  useEffect(() => setLocalPages(pages), [pages]);

  // Initial selection
  useEffect(() => {
    if (localPages && localPages.length > 0) {
      const first = localPages.find((p) => !p.is_layout_page) || localPages[0];
      setSelectedPageIdLocal(first.p_id);
      setSelectedPageId(first.p_id);
      dispatch(setSelectedPage(first));
    }
  }, [localPages]);

  // Fetch page types
  const fetchPageTypes = async () => {
    setPageTypesLoading(true);
    setPageTypesError(null);
    try {
      const res = await getPageTypes();
      setPageTypes(res.data);
    } catch {
      setPageTypesError('Failed to load page types.');
    } finally {
      setPageTypesLoading(false);
    }
  };


  useEffect(() => {
    fetchPageTypes();
  }, []);

  // Create & update handlers
  const createPage = async (payload) => {
    setSaving(true);
    try {
      await addPage({ ...payload, channel_id: channelId });
      fetchPages();
      setAddPageModalOpen(false);
      toast.success('Page Added');
    } catch {
      toast.error('Error creating page');
    } finally {
      setSaving(false);
    }
  };
  const updatePageHandler = async (payload) => {
    setEditPageSaving(true);
    try {
      await updatePage(payload);
      fetchPages();
      setEditPageMode(false);
      toast.success('Page Updated');
    } catch {
      toast.error('Error updating page');
    } finally {
      setEditPageSaving(false);
    }
  };

  const handleOpenAddPageModal = () => {
    setAddPageModalOpen(true);
    fetchPageTypes();
  };
  const handleOpenEditPage = () => {
    setEditPageMode(true);
    setEditPageModeOn(true);
  };
  const handleCloseEditPage = () => {
    setEditPageMode(false);
    setEditPageModeOn(false);
  };

  // Handle selecting a page
  const handlePageChange = (page) => {
    setSelectedPageIdLocal(page.p_id);
    setSelectedPageId(page.p_id);
    dispatch(setSelectedPage(page));
    dispatch(
      setMultipleComponentsVisibility({
        iFrame: { isVisible: true },
        pageLayout: { isVisible: false },
        editWidget: { isVisible: false },
        addComponentToWidget: { isVisible: false },
        addMenu: { isVisible: false },
        staticArticles: { isVisible: false },
      })
    );
  };

  const handleReorderPages = async (params) => {
    const response = await postApiCallSafe(
      endPoints.DigitalBuilder.reorderPages,
      { pages: params }
    );
    if (response?.success) {
      toast.success('Pages reordered successfully');
      fetchPages();
    } else {
      toast.error('Failed to reorder pages');
    }
  };

  // Reorder pages
  const movePage = (from, to) => {
    const updated = [...localPages];
    const [moved] = updated.splice(from, 1);
    updated.splice(to, 0, moved);
    setLocalPages(updated);
    // Debounce saving new order
    clearTimeout(apiTimeoutRef.current);
    apiTimeoutRef.current = setTimeout(() => {
      const payload = updated.map((item, i) => ({ page_id: item.p_id, order: i }));
      handleReorderPages(payload);
    }, 700);
  };

  // API call for page reordering
  // useEffect(() => {
  //   const currentOrder = localPages.map((p) => p.p_id);
  //   // Skip on initial render
  //   if (initialRenderRef.current) {
  //     initialRenderRef.current = false;
  //     // Initialize snapshot
  //     initialOrderRef.current = currentOrder;
  //     return;
  //   }
  //   // Do nothing if order unchanged
  //   if (currentOrder.join(',') === initialOrderRef.current.join(',')) {
  //     return;
  //   }
  //   clearTimeout(apiTimeoutRef.current);
  //   apiTimeoutRef.current = setTimeout(() => {
  //     const payload = currentOrder.map((id, i) => ({ page_id: id, order: i }));
  //     handleReorderPages(payload);
  //     // Update snapshot after successful call
  //     initialOrderRef.current = currentOrder;
  //   }, 700);
  // }, [localPages]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <>
        <Box className="leftBarHeader">
          <Typography
            variant="h3"
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            Pages
            <UiComponents.CustomIconButton
              color="secondary"
              aria-label="Add Page"
              size="large"
              onClick={handleOpenAddPageModal}
            >
              <FilePlus size={19} />
            </UiComponents.CustomIconButton>
          </Typography>
          <ReusableModal
            open={addPageModalOpen}
            handleClose={() => setAddPageModalOpen(false)}
            title="Add Page"
          >
            <AddPageForm
              createPage={createPage}
              onCancel={() => setAddPageModalOpen(false)}
              pageTypes={pageTypes}
              loading={pageTypesLoading}
            />
          </ReusableModal>
        </Box>
        <Box className="leftBarContent" sx={{ padding: 0 }}>
          <nav>
            <List>
              {localPages.map((page, idx) => (
                <DraggablePageItem
                  key={page.p_id}
                  page={page}
                  index={idx}
                  movePage={movePage}
                  selectedPageId={selectedPageId}
                  setSelectedPageIdLocal={setSelectedPageIdLocal}
                  setEditPageMode={setEditPageMode}
                  handleOpenEditPage={handleOpenEditPage}
                  handlePageChange={handlePageChange}
                  hoveredPageId={hoveredPageId}
                  setHoveredPageId={setHoveredPageId}
                />
              ))}
            </List>
          </nav>
        </Box>
        {selectedPageId && editPageMode && (
          <EditPageTab
            pageId={selectedPageId}
            pageData={pageData}
            updatePageHandler={updatePageHandler}
            fetchPages={fetchPages}
            saving={editPageSaving}
            closeClick={() => {
              setEditPageMode(false);
              handleCloseEditPage();
            }}
          />
        )}
      </>
    </DndProvider>
  );
};

PagesTab.propTypes = {
  pages: PropTypes.array,
  loading: PropTypes.bool,
  channelId: PropTypes.string,
  fetchPages: PropTypes.func,
  setSelectedPageId: PropTypes.func,
  setEditPageModeOn: PropTypes.func,
};

export default PagesTab;

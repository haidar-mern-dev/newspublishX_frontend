import { Box, CircularProgress, Container, Grid } from '@mui/material';

import 'assets/scss/Form.scss';
import 'assets/scss/StoryDetails.scss';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';

import api from 'utils/api';

import {
  componentRevisions,
  getChannels,
  getComponentData,
  updateComponent,
} from '../../api/digitalBuilder';
import ComponentEditorModal from '../../components/digitalBuilder/ComponentEditorModal';
import Iframe from '../../components/digitalBuilder/Iframe';
import LeftBar from '../../components/digitalBuilder/LeftBar';
import PageLayout from '../../components/digitalBuilder/PageLayout';
import TopBar from '../../components/digitalBuilder/TopBar';
import DocumentationModal from '../../components/popups/DigitalBuilder/DocumentationModal';
import {
  saveActiveId,
  saveNavigation,
} from '../../store/actions/commonActions';
import {
  setChannels,
  setMultipleComponentsVisibility,
  setSelectedChannel,
} from '../../store/actions/digitalBuilderActions';
import EditWidget from '../EditorPages/EditWidget';
import ReorderArticles from '../ui/ReorderArticles/ReorderArticles';

import DigitalBuilderMenuSection from './DigitalBuilderMenuSection';

const DigitalBuilder = () => {
  const dispatch = useDispatch();
  const { story_id } = useParams();
  const resizableSectionRef = useRef(null);
  const [selectedPageId, setSelectedPageId] = useState('');
  const [loading, setLoading] = useState(false);
  const [sizeClass, setSizeClass] = useState('large');
  const [parentSize, setParentSize] = useState('laptop');
  const [showPageLayout, setShowPageLayout] = useState(false);
  const [documentationModal, setDocumentationModal] = useState(false);
  const [revisionsData, setRevisionsData] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [showReorderStories, setShowReorderStories] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingEditorData, setLoadingEditorData] = useState(false);
  const [showComponentForm, setShowComponentForm] = useState(true);

  const [componentData, setComponentData] = useState({
    id: '',
    title: '',
    category: '',
    html: '',
    mode: 'html',
  });
  const [components, setComponents] = useState([]);
  const activeChannelId = useSelector(
    (state) => state.digitalBuilder.editingPublication.publication
  );
  const componentsVisibility = useSelector(
    (state) => state.digitalBuilder.componentsVisibility
  );
  const activePage = useSelector((state) => state.digitalBuilder.selectedPage);

  const updateComponents = (data) => {
    setComponents(data);
  };

  const handleEditClick = async (id) => {
    setIsModalOpen(true);
    setLoadingEditorData(true);

    try {
      // Call getComponentData and getComponentRevisions at the same time
      const [componentDataResponse, revisionsResponse] = await Promise.all([
        getComponentData({ id }),
        componentRevisions({ component_id: id }),
      ]);

      const data = componentDataResponse?.data?.component;

      setComponentData({
        id: data.id,
        title: data.title,
        category: data.category,
        html: data.html,
        mode: data.mode || 'html',
      });

      setRevisionsData(revisionsResponse?.data || []);
    } catch (error) {
      console.error('Error fetching component data or revisions', error);
    }

    setLoadingEditorData(false);
  };

  useEffect(() => {
    dispatch(saveActiveId({ story_id: story_id }));
  }, [story_id, dispatch]);

  const fetchStoryNavigation = useCallback(() => {
    api.stories.storyNavigation(story_id).then(
      (response) => {
        dispatch(saveNavigation(response.data.data));
      },
      (error) => {
        console.error(error);
      }
    );
  }, [dispatch, story_id]);

  useEffect(() => {
    fetchStoryNavigation();
  }, [fetchStoryNavigation]);

  useEffect(() => {
    const fetchChannels = async () => {
      try {
        const response = await getChannels();
        dispatch(setChannels(response.data));
        const defaultChannel = response.data[0]?.PUB_ID || null;
        dispatch(setSelectedChannel(defaultChannel));
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch channels:', error);
        setLoading(false);
      }
    };
    fetchChannels();
    fetchStoryNavigation();
  }, [fetchStoryNavigation, dispatch]);

  const actionEditWidgetById = useCallback(
    (data) => {
      const updatedComponents = {
        iFrame: { isVisible: false },
        editWidget: { isVisible: true, data: data },
      };

      dispatch(setMultipleComponentsVisibility(updatedComponents));
    },
    [dispatch]
  );

  const actionAddWidget = useCallback(() => {
    const updatedComponents = {
      iFrame: { isVisible: false },
      editWidget: { isVisible: true },
    };

    dispatch(setMultipleComponentsVisibility(updatedComponents));
  }, [dispatch]);

  const actionEditComponentById = useCallback(async (data) => {
    await handleEditClick(data.id);
  }, []);

  const handleModuleClose = useCallback(() => {
    setIsModalOpen(false);
    setShowComponentForm(true);
  }, []);

  const saveComponent = async (formData) => {
    setIsSaving(true);

    const payload = {
      ...formData,
      ...(componentData.id && {
        id: componentData.id,
        regenerate_preview: true,
        revision_comment: formData?.commit || 'Updated',
      }),
    };

    try {
      if (componentData.id) {
        await updateComponent(payload);
        toast.success('Component updated successfully!');

        // ✅ After update, refetch fresh componentData and fresh revisions
        const [newComponentDataRes, newRevisionsRes] = await Promise.all([
          getComponentData({ id: componentData.id }),
          componentRevisions({ component_id: componentData.id }),
        ]);

        // ✅ Update componentData
        if (newComponentDataRes?.success) {
          const data = newComponentDataRes.data.component;
          setComponentData({
            id: data.id,
            title: data.title,
            category: data.category,
            html: data.html,
            mode: data.mode || 'html',
          });
        }

        // ✅ Update revisionsData
        if (newRevisionsRes?.success) {
          setRevisionsData(newRevisionsRes.data || []);
        }
      } else {
        toast.error('Adding new component is not allowed from Edit popup.');
      }
    } catch (error) {
      console.error('Error saving component', error);
      toast.error('Failed to save component.');
              handleEditClick(componentData.id);

    } finally {
      setIsSaving(false);
    }
  };

  useEffect(() => {
    const handleResize = (entries) => {
      for (let entry of entries) {
        const width = entry.contentRect.width;
        if (width < 400) {
          setSizeClass('small');
        } else if (width >= 400 && width < 800) {
          setSizeClass('medium');
        } else {
          setSizeClass('large');
        }
      }
    };

    const handleIframeMessage = (event) => {
      if (event.data && event.data.isPBVAction) {
        if (event.data.message == 'API:reportHasStaticArticlesWidgets') {
          if (event.data.value) {
            setShowReorderStories(true);
          } else {
            setShowReorderStories(false);
          }
        }

        switch (event.data.message) {
          case 'API:editWidget':
            actionEditWidgetById(event.data);
            break;
          case 'API:editComponent':
            actionEditComponentById(event.data);
            break;
          case 'API:addWidget':
            actionAddWidget();
            break;
          case 'API:refreshPreview':
            //reloadInnerPage('preview');
            break;
          case 'API:switchToPreviewPage':
            // dispatch(
            //   saveState({
            //     currentInnerPageTab: 'render',
            //   })
            // );
            // reloadInnerPage();
            break;

          case 'API:reportPageTypeData':
            //handlePageTypeData(event.data.value);
            break;
          default:
            break;
        }
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    if (resizableSectionRef.current) {
      resizeObserver.observe(resizableSectionRef.current);
    }

    window.addEventListener('message', handleIframeMessage);

    return () => {
      if (resizableSectionRef.current) {
        resizeObserver.unobserve(resizableSectionRef.current);
      }
      window.removeEventListener('message', handleIframeMessage);
    };
  }, [actionEditWidgetById, actionAddWidget, actionEditComponentById]);

  const handleExternalLinkClick = useCallback(() => {
    const iframeUrl = `https://npx-latest.layoutworkflows.com/app/website-preview/?pageId=${selectedPageId}&publicationId=${activeChannelId}&redirect`;
    window.open(iframeUrl, '_blank');
  }, [selectedPageId, activeChannelId]);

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

  return (
    <>
      <React.Fragment>
        <Box component="main" sx={{ flexGrow: 1, pb: 0 }}>
          <Container
            columnSpacing={4}
            rowSpacing={0}
            sx={{ padding: '0 !important' }}
            maxWidth="100%"
          >
            {componentsVisibility.topBar.isVisible && (
              <TopBar
                className="appBar"
                setParentSize={setParentSize}
                parentSize={parentSize}
                setShowPageLayout={setShowPageLayout}
                showPageLayout={showPageLayout}
                handleExternalLinkClick={handleExternalLinkClick}
                setDocumentationModal={setDocumentationModal}
              />
            )}
            <Grid
              container
              columnSpacing={6}
              style={{ paddingTop: '0 !important' }}
              rowSpacing={0}
              flexWrap={'nowrap'}
            >
              {componentsVisibility.leftBar.isVisible && (
                <LeftBar
                  setSelectedPageId={setSelectedPageId}
                  setDocumentationModal={setDocumentationModal}
                  updateComponents={updateComponents}
                />
              )}
              <Grid
                item
                flexGrow={1}
                sx={{
                  width: 'calc(100% - 260px)',
                }}
              >
                {componentsVisibility.iFrame.isVisible && (
                  <Iframe
                    parentSize={parentSize}
                    activePage={activePage}
                    resizableSectionRef={resizableSectionRef}
                    sizeClass={sizeClass}
                    selectedPageId={selectedPageId}
                    showReorderStories={showReorderStories}
                  />
                )}
                {componentsVisibility.pageLayout.isVisible && (
                  <PageLayout
                    selectedPageId={selectedPageId}
                    setShowPageLayout={setShowPageLayout}
                  />
                )}
                {componentsVisibility.addMenu.isVisible && (
                  <DigitalBuilderMenuSection />
                )}
                {componentsVisibility.editWidget.isVisible && <EditWidget />}
                {componentsVisibility.staticArticles.isVisible && (
                  <ReorderArticles activePage={activePage} />
                )}

                {documentationModal && (
                  <DocumentationModal
                    show={documentationModal}
                    handleClose={() => setDocumentationModal(false)}
                  />
                )}
              </Grid>
            </Grid>
          </Container>
        </Box>
      </React.Fragment>
      <ComponentEditorModal
        key={componentData.id + '-' + revisionsData.length}
        open={isModalOpen}
        isEdit={true}
        showComponentForm={showComponentForm}
        loadingEditorData={loadingEditorData}
        componentData={componentData}
        revisionsData={revisionsData}
        categoryList={components?.categories}
        isSaving={isSaving}
        handleClose={handleModuleClose}
        handleSave={saveComponent}
        toggleFormRevision={() => setShowComponentForm((prev) => !prev)}
        setComponentData={setComponentData}
      />
    </>
  );
};

export default DigitalBuilder;

import { Box, Container, Menu, MenuItem } from '@mui/material';
import {
  Info,
  Minus,
  Plus,
  Lock,
  PenLine,
  EllipsisVertical,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

import { getStoriesActions } from '../../api/stories';
import BulkActions from '../../components/BulkActions';
import StoriesListContent from '../../components/storiesList/StoriesListContent';
import StoriesListControls from '../../components/storiesList/StoriesListControls';
import StoriesListHeader from '../../components/storiesList/StoriesListHeader';
import StoriesListModals from '../../components/storiesList/StoriesListModals';
import StorySidePanel from '../../components/storiesList/StorySidePanel';
import * as UiComponents from '../../components/ui';
import { useError } from '../../contexts/ErrorContext';
import { useStoriesData } from '../../hooks/useStoriesData';
import { setSelectedStories } from '../../store/actions/digitalBuilderActions';
import { openInfoModal } from '../../store/actions/listActions';
import {
  closePopup,
  openPopup,
  popupOpened,
} from '../../store/actions/storiesActions';
import { setFilters } from '../../store/actions/storiesMediaActions';
import { CHECKOUT_STATUS, STORIES_ACTION } from '../../utils/constants';
import { useContent } from '../../utils/contentManager';
import {
  deleteFilter,
  formatFiltersForBadges,
} from '../../utils/storiesMediaUtils/storiesUtils';
import 'assets/scss/Filters.scss';
import 'assets/scss/Form.scss';
import 'assets/scss/StoriesList.scss';

const StoriesList = ({
  showTopbar = true,
  isInDigitalBuilder = false,
  handleCloseBacklogStories,
}) => {
  const content = useContent();
  const dispatch = useDispatch();
  const { handleApiError } = useError();
  const { openedSidePanel, subheader } = useSelector((state) => state.list);
  const filters = useSelector((state) => state?.storiesMedia?.filters);
  const currentPage = useSelector((state) => state.storiesMedia.currentPage);
  const activeAddInternalLinksButton = useSelector(
    (state) => state.storiesState.setInternalStoryLinks
  );
  const statusOptions = useSelector(
    (state) => state.dropdown.dropdownData.statuses
  );
  const popups = useSelector((state) => state.storiesState.popups);

  const {
    storiesData,
    loading,
    globalLoading,
    createStoryLoading,
    totalPages,
    tableData,
    handlePageChange,
    handleCheckout,
    createStory: createStoryFromHook,
    handleOpenInfoModal: handleOpenInfoModalFromHook,
    handleAddInternalLink,
    forceSilentRefresh,
    isTabVisible,
    fetchStories,
  } = useStoriesData();




  // Layout and UI state
  const [layout, setLayout] = useState(() => {
    return localStorage.getItem('storiesLayout') || 'list';
  });

  // Filter state
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [drawerFormValues, setDrawerFormValues] = useState({});
  const [drawerFormFields] = useState([]);
  const [formattedFilters, setFormattedFilters] = useState([]);

  // Modal state
  const [createStoryModalOpen, setCreateStoryModalOpen] = useState(false);
  const [infoModalData, setInfoModalData] = useState(null);
  const [commentsModalOpen, setCommentsModalOpen] = useState(false);
  const [storyImagesModalOpen, setStoryImagesModalOpen] = useState(false);
  const [selectedStoryId, setSelectedStoryId] = useState(null);
  const [clickedMediaId, setClickedMediaId] = useState();
  const [revisionCompareData, setRevisionCompareData] = useState(null);
  const [checkoutPopupOpen, setCheckoutPopupOpen] = useState(false);

  // Menu state
  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [storiesAction, setStoriesAction] = useState([]);

  // Selection state
  const [selectedItems, setSelectedItems] = useState([]);

  // Form state
  const initialFormValues = {
    channel_id: '',
    section_id: '',
    subsection_id: '',
    content_type_id: {
      label: content.pages.stories.story(),
      value: 1,
    },
  };
  const [formValues, setFormValues] = useState(initialFormValues);

  const changeView = (view) => {
    setLayout(view);
    localStorage.setItem('storiesLayout', view);
  };

  const handleClose = () => {
    setOpen(false);
    setStoriesAction([]);
  };

  const openedPopup = (modalId) => {
    return popups?.includes(modalId);
  };

  const openPopupAction = (modalId, storyId) => {
    dispatch(openPopup(modalId));
    setSelectedStoryId(storyId);
  };

  const closePopupAction = (modalId) => {
    dispatch(closePopup(modalId));
    setSelectedStoryId(null);
  };

  const toggleItem = (e, item) => {
    e.stopPropagation();
    if (selectedItems.includes(item)) {
      setSelectedItems(
        selectedItems.filter((selectedItem) => selectedItem !== item)
      );
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const toggleAll = () => {
    if (selectedItems?.length === storiesData?.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems([...storiesData.map((item) => item.A_ID)]);
    }
  };

  const toggleFilterDrawer = (open) => {
    setFilterDrawerOpen(open);
  };

  const handleChangeDrawer = (event) => {
    const { name, value } = event.target;
    setDrawerFormValues((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSaveFilters = (updatedFilters) => {
    dispatch(setFilters(updatedFilters));
  };

  const handleCheckedOutByAnotherUser = (data) => {
    if (data?.permissions?.can_override_checkout) {
      setCheckoutPopupOpen(true);
    } else {
      toast.error(content.ui.messages.operationFailed());
    }
  };

  const handleOpenInfoModal = async (id) => {
    await handleOpenInfoModalFromHook(
      id,
      setInfoModalData,
      () => dispatch(openInfoModal()),
    );
  };

  const createStory = async () => {
    await createStoryFromHook(
      formValues,
      initialFormValues,
      setFormValues,
      setCreateStoryModalOpen
    );
  };

  const onCancel = () => {
    setCreateStoryModalOpen(false);
    setFormValues(initialFormValues);
  };

  const fetchStoriesActions = async (storyId) => {
    const response = await getStoriesActions(
      {
        context: STORIES_ACTION.COMPOSE,
        story_id: storyId,
      },
      handleApiError
    );

    if (response?.success) {
      setStoriesAction(response?.data);
    } else {
      setStoriesAction([]);
    }
  };

  const handleDeleteFilter = (filterKey, filterValue) => {
    const updatedFilters = deleteFilter(filters, filterKey, filterValue);
    dispatch(setFilters(updatedFilters));
    setFormattedFilters(formatFiltersForBadges(updatedFilters));
  };

  const handleStoreSelectedStories = () => {
    const selectedFullItems = storiesData.filter((item) =>
      selectedItems.includes(item.A_ID)
    );

    dispatch(setSelectedStories(selectedFullItems));
    handleCloseBacklogStories();
    toast.success(content.pages.stories.selectedStoriesStored());
  };

  // Table columns configuration
  const columns = [
    { label: content.pages.stories.headline(), key: 'headline', type: 'text' },
    { label: content.pages.stories.date(), key: 'date', type: 'text' },
    {
      label: content.pages.stories.actions(),
      key: 'actionStatus',
      type: 'customHtml',
      render: (item) => (
        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
          {activeAddInternalLinksButton && (
            <UiComponents.CustomButton
              variant="text"
              startIcon={
                item?.is_linked_to_story ? (
                  <Minus size={14} />
                ) : (
                  <Plus size={14} />
                )
              }
              onClick={() => {
                handleAddInternalLink(item.id, item?.is_linked_to_story);
              }}
            >
              {item?.is_linked_to_story
                ? content.pages.stories.unlinkArticle()
                : content.pages.stories.linkArticle()}
            </UiComponents.CustomButton>
          )}
          {item.checkout_status === CHECKOUT_STATUS.NOT_CHECKED_OUT && (
            <UiComponents.CustomIconButton
              variant="text"
              size="large"
              color="default"
              component="a"
              href={`/story/${item.id}`}
            >
              <UiComponents.CustomTooltip
                title={
                  item.checked_out_by
                    ? `${content.pages.stories.editedBy()} ${
                        item?.checked_out_by?.name
                      }`
                    : content.pages.stories.notCheckedOut()
                }
              >
                <Lock size={14} />
              </UiComponents.CustomTooltip>
            </UiComponents.CustomIconButton>
          )}
          {item.checkout_status ===
            CHECKOUT_STATUS.CHECKED_OUT_BY_ANOTHER_USER && (
            <UiComponents.CustomIconButton
              component="p"
              variant="text"
              size="large"
              color="error"
            >
              <UiComponents.CustomTooltip
                title={
                  item.checked_out_by
                    ? `${content.pages.stories.checkedOutBy()} ${
                        item?.checked_out_by?.name
                      }`
                    : content.pages.stories.checkedOut()
                }
              >
                <Lock
                  size={14}
                  color="red"
                  onClick={() => {
                    handleCheckedOutByAnotherUser(item);
                  }}
                />
              </UiComponents.CustomTooltip>
            </UiComponents.CustomIconButton>
          )}
          {item.checkout_status ===
            CHECKOUT_STATUS.CHECKED_OUT_BY_CURRENT_USER && (
            <UiComponents.CustomIconButton
              component="a"
              href={`/story/${item.id}`}
              variant="text"
              size="large"
              color="secondary"
            >
              <UiComponents.CustomTooltip title={content.pages.stories.edit()}>
                <PenLine size={14} />
              </UiComponents.CustomTooltip>
            </UiComponents.CustomIconButton>
          )}
          <UiComponents.CustomIconButton
            size="large"
            color="secondary"
            onClick={() => handleOpenInfoModal(item.id)}
          >
            <Info />
          </UiComponents.CustomIconButton>
          {!activeAddInternalLinksButton && (
            <Box>
              <UiComponents.CustomIconButton
                variant="text"
                size="large"
                onClick={(event) => {
                  setAnchorEl(event.currentTarget);
                  setOpen(true);
                  fetchStoriesActions(item.id);
                }}
              >
                <EllipsisVertical size={16} />
              </UiComponents.CustomIconButton>
              <Menu
                elevation={0}
                open={open}
                onClose={() => handleClose()}
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
                }}
                className="subMenu"
              >
                {storiesAction?.map((action) => (
                  <MenuItem
                    onClick={() => handleClose()}
                    disableRipple
                    key={action.id}
                  >
                    <Link
                      to={action.link_type === 'POPUP' ? '#' : action.to}
                      style={{
                        textDecoration: 'none',
                        color: 'inherit',
                      }}
                      onClick={(e) => {
                        if (action.link_type === 'POPUP') {
                          e.preventDefault();
                          openPopup(action.to);
                        }
                      }}
                    >
                      {action.label}
                    </Link>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          )}
        </Box>
      ),
    },
  ];

  useEffect(() => {
    setFormattedFilters(formatFiltersForBadges(filters));
  }, [filters]);

  useEffect(() => {
    if (popups.includes('New Story')) {
      setCreateStoryModalOpen(true);
      dispatch(popupOpened('New Story'));
    }
  }, [popups, dispatch]);

  return (
    <>
      <StoriesListModals
        openPopupAction={openPopupAction}
        closePopupAction={closePopupAction}
        openedPopup={openedPopup}
        selectedStoryId={selectedStoryId}
        revisionCompareData={revisionCompareData}
        commentsModalOpen={commentsModalOpen}
        setCommentsModalOpen={setCommentsModalOpen}
        setSelectedStoryId={setSelectedStoryId}
        storyImagesModalOpen={storyImagesModalOpen}
        setStoryImagesModalOpen={setStoryImagesModalOpen}
        clickedMediaId={clickedMediaId}
        createStoryModalOpen={createStoryModalOpen}
        setCreateStoryModalOpen={setCreateStoryModalOpen}
        checkoutPopupOpen={checkoutPopupOpen}
        setCheckoutPopupOpen={setCheckoutPopupOpen}
        formValues={formValues}
        setFormValues={setFormValues}
        initialFormValues={initialFormValues}
        createStory={createStory}
        onCancel={onCancel}
        createStoryLoading={createStoryLoading}
        handleCheckout={handleCheckout}
        setRevisionCompareData={setRevisionCompareData}
        selectedStoriesData={storiesData.filter(
          (story) => story.A_ID === selectedStoryId
        )}
        forceSilentRefresh={forceSilentRefresh}
      />

      <StoriesListHeader
        showTopbar={showTopbar}
        subheader={subheader}
        onCreateStory={() => setCreateStoryModalOpen(true)}
      />

      <Container
        sx={{
          height: '100%',
          padding: '0 !important',
        }}
        maxWidth="100%"
        className="ar-news-list"
      >
        {selectedItems?.length > 0 ? (
          <BulkActions
            selectedItems={selectedItems}
            selectedStoriesData={storiesData.filter((story) =>
              selectedItems.includes(story.A_ID)
            )}
            allChecked={selectedItems?.length === storiesData?.length}
            toggleAll={toggleAll}
            setSelectedItems={setSelectedItems}
            isInDigitalBuilder={isInDigitalBuilder}
            handleStoreSelectedStories={handleStoreSelectedStories}
            listType="stories"
          />
        ) : (
          <StoriesListControls
            openedSidePanel={openedSidePanel}
            layout={layout}
            changeView={changeView}
            toggleFilterDrawer={toggleFilterDrawer}
            filterDrawerOpen={filterDrawerOpen}
            handleChangeDrawer={handleChangeDrawer}
            drawerFormFields={drawerFormFields}
            drawerFormValues={drawerFormValues}
            onSave={handleSaveFilters}
            currentFilters={filters}
            formattedFilters={formattedFilters}
            handleDeleteFilter={handleDeleteFilter}
            forceSilentRefresh={forceSilentRefresh}
            isTabVisible={isTabVisible}
            setFilters={setFilters}
            fetchStories={fetchStories}
          />
        )}

        <StoriesListContent
          storiesData={storiesData}
          loading={loading}
          layout={layout}
          tableData={tableData}
          columns={columns}
          activeAddInternalLinksButton={activeAddInternalLinksButton}
          toggleItem={toggleItem}
          selectedItems={selectedItems}
          statusOptions={statusOptions}
          isInDigitalBuilder={isInDigitalBuilder}
          handleOpenInfoModal={handleOpenInfoModal}
          handleAddInternalLink={handleAddInternalLink}
          openPopupAction={openPopupAction}
          infoModalData={infoModalData}
          setInfoModalData={setInfoModalData}
          setCommentsModalOpen={setCommentsModalOpen}
          setStoryImagesModalOpen={setStoryImagesModalOpen}
          setSelectedStoryId={setSelectedStoryId}
          setClickedMediaId={setClickedMediaId}
          setRevisionCompareData={setRevisionCompareData}
          totalPages={totalPages}
          currentPage={currentPage}
          handlePageChange={(page) => handlePageChange(page, setInfoModalData)}
          forceSilentRefresh={forceSilentRefresh}
        />
      </Container>

      {infoModalData && (
        <StorySidePanel 
          data={infoModalData} 
          loading={globalLoading} 
          setInfoModalData={setInfoModalData}
          setCommentsModalOpen={setCommentsModalOpen}
          setSelectedStoryId={setSelectedStoryId}
          setStoryImagesModalOpen={setStoryImagesModalOpen}
          setClickedMediaId={setClickedMediaId}
          setRevisionCompareData={setRevisionCompareData}
          openPopupAction={openPopupAction}
        />
      )}
    </>
  );
};

StoriesList.propTypes = {
  showTopbar: PropTypes.bool,
  isInDigitalBuilder: PropTypes.bool,
  handleCloseBacklogStories: PropTypes.func,
};

export default StoriesList;

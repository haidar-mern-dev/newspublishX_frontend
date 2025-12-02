import {
  Box,
  Container,
  Pagination,
} from '@mui/material';
import {
  Info,
  Minus,
  Plus,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState, useMemo } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { endPoints } from '../../api/endpoints';
import { postApiCall } from '../../api/methods';
import BulkActions from '../../components/BulkActions';
import Breadcrumb from '../../components/common/Breadcrumbs';
import NoDataFound from '../../components/common/NoDataFound';
import TableComponent from '../../components/common/TableComponent';
import ConvertToArticle from '../../components/newsList/ConvertToArticle';
import NewsCard from '../../components/newsList/NewsCard';
import NewsCardShimmer from '../../components/newsList/NewsCardShimmer';
import CreateQrModal from '../../components/popups/CreateQrModal';
import SearchModal from '../../components/popups/SearchModal';
import CommentsModal from '../../components/storiesList/CommentsModal';
import CreateStoryModal from '../../components/storiesList/createStoryModal';
import StoryImagesModal from '../../components/storiesList/StoryImagesModal';
import {
  CustomButton,
  CustomIconButton,
} from '../../components/ui';
import { useError } from '../../contexts/ErrorContext';
import { useNewsData } from '../../hooks/useNewsData';

import { closePopup, openPopup } from '../../store/actions/storiesActions';
import { setFilters } from '../../store/actions/storiesMediaActions';
import { getNewsIdsForUser } from '../../utils/client';
import {
  formatFiltersForBadges,
} from '../../utils/storiesMediaUtils/storiesUtils';
import Filters from './Filters';
import NewsSidePanel from './NewsSidePanel';
import 'assets/scss/Form.scss';
import 'assets/scss/StoriesList.scss';
import { openInfoModal } from '../../store/actions/listActions';

const NewsList = ({ showTopbar = true }) => {
  const authId = localStorage.getItem('userId');
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { showSuccess, showError } = useError();

  const filters = useSelector((state) => state?.storiesMedia?.filters);
  const newsIds = getNewsIdsForUser(authId) || [];
  const activeAddInternalLinksButton = useSelector(
    (state) => state.storiesState.setInternalStoryLinks
  );

  const memoizedFilters = useMemo(() => filters, [filters]);

  const {
    newsData,
    loading,
    createStoryLoading,
    totalPages,
    tableData,
    handlePageChange,
    handleDeleteNews,
    handleDownloadNews,
    handleAddToNewsBasket,
    handleOpenInfoModal: handleOpenInfoModalFromHook,
    handleCopyNewsItem,
    createStory: createStoryFromHook,
    fetchNewsList,
    currentPage,
  } = useNewsData();


  const [layout, setLayout] = useState(() => {
    return localStorage.getItem('newsLayout') || 'list';
  });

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
  const [convertToArticleModalOpen, setConvertToArticleModalOpen] =
    useState(false);
  const [showHighLightedNews, setShowHighLightedNews] = useState(false);

  const [selectedItems, setSelectedItems] = useState([]);

  // Form state
  const initialFormValues = {
    channel_id: '',
    section_id: '',
    subsection_id: '',
    content_type_id: '',
  };
  const [formValues, setFormValues] = useState(initialFormValues);

  const popups = useSelector((state) => state.storiesState.popups);
  const { subheader } = useSelector((state) => state.list);

  const changeView = (view) => {
    setLayout(view);
    localStorage.setItem('newsLayout', view);
  };

  const handleMoreIconDropdown = async (option) => {
    const success = await handleAddToNewsBasket(option.id, selectedItems);
    if (success) {
      setSelectedItems([]);
    }
  };

  const openedPopup = (modalId) => {
    return popups.includes(modalId);
  };

  const openPopupAction = (modalId) => {
    dispatch(openPopup(modalId));
  };

  const closePopupAction = (modalId) => {
    dispatch(closePopup(modalId));
  };

  const toggleAll = () => {
    if (selectedItems.length === newsData.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems([...newsData.map((item) => item.ni_id)]);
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

  const handleOpenInfoModal = async (data) => {
    await handleOpenInfoModalFromHook(
      data,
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

  const onSetFavourite = async (item) => {
    try {
      const response = await postApiCall(endPoints.news.setFavourite, {
        filter_type: 'news_baskets',
        filter_id: item,
      });
      if (response) {
        // refetch news
        fetchNewsList();
        showSuccess('Added to news basket successfully!');
      }
    } catch (error) {
      console.error(error);
      showError('Failed to add to news basket');
    }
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

  const handleConvertToStory = async () => {
    setConvertToArticleModalOpen(true);
  };

  
  const columns = [
    {
      label: 'Headline',
      key: 'headline',
      type: 'text',
      render: (value) => (
        <Box
          sx={{
            maxWidth: 400,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {value?.headline}
        </Box>
      ),
    },
    { label: 'Date', key: 'date', type: 'text' },
    {
      label: 'Actions',
      key: 'actionStatus',
      type: 'customHtml',
      render: (item) => (
        <Box>
          <CustomIconButton
            size="large"
            color="secondary"
            onClick={() => handleOpenInfoModal(item)}
          >
            <Info />
          </CustomIconButton>
          {activeAddInternalLinksButton && (
            <CustomButton
              variant="text"
              startIcon={
                item?.is_linked_to_story ? (
                  <Minus size={14} />
                ) : (
                  <Plus size={14} />
                )
              }
              onClick={() => handleCopyNewsItem(item)}
            >
              {item?.is_linked_to_story ? 'Unlink Article' : 'Copy News Item'}
            </CustomButton>
          )}
        </Box>
      ),
    },
  ];

  useEffect(() => {
    setFormattedFilters(formatFiltersForBadges(memoizedFilters));
  }, [memoizedFilters]);

  return (
    <DndProvider backend={HTML5Backend}>

      <CreateQrModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
      />
      <SearchModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
      />

      <Box id="headerHeight">
        {showTopbar && (
          <Box className="media-top-head">
            <Box
              className="subheaderLeftTop"
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                minHeight: '36px',
              }}
            >
              <Box className="filtersTree">
                <Breadcrumb
                  breadcrumpsData={subheader.breadcrumbs}
                  linking={false}
                />
              </Box>
              <CustomButton
                variant="contained"
                color="primary"
                size="large"
                onClick={() => setCreateStoryModalOpen(true)}
              >
                {t('create_article', { defaultValue: 'Create Article' })}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>

      <Container
        sx={{
          height: '100%',
          padding: '0 !important',
        }}
        maxWidth="100%"
        className="ar-news-list"
      >
        <>
          {selectedItems.length > 0 ? (
            <BulkActions
              selectedItems={selectedItems}
              allChecked={selectedItems.length === newsData.length}
              toggleAll={toggleAll}
              setSelectedItems={setSelectedItems}
              listType="news"
              onSetFavourite={onSetFavourite}
              handleMoreIconDropdown={handleMoreIconDropdown}
              isInDigitalBuilder={false}
              convertToStory={handleConvertToStory}
              resetFunc={fetchNewsList}
            />
          ) : (
            <>
              <Box
                className="subHeader"
                sx={{
                  flexDirection: 'column',
                  gap: 2,
                  alignItems: 'flex-start !important',
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                  }}
                >
                  <Box className="subheaderLeft" sx={{ flexGrow: 1 }}>
                    <Box className="subheaderLeftTop" sx={{ gap: 2 }}>
                   
                      <Filters
                        toggleFilterDrawer={toggleFilterDrawer}
                        filterDrawerOpen={filterDrawerOpen}
                        changeView={changeView}
                        layout={layout}
                        handleChangeDrawer={handleChangeDrawer}
                        drawerFormFields={drawerFormFields}
                        drawerFormValues={drawerFormValues}
                        onSave={handleSaveFilters}
                        currentFilters={memoizedFilters}
                        />
                 
                    </Box>
                  </Box>
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 1,
                  }}
                >
           
                
                </Box>
              </Box>
            </>
          )}
          {loading && newsData.length === 0 ? (
            <Box
              sx={{
                display: 'grid',
                gap: 4,
                mt: 4,
                gridTemplateColumns:
                  layout === 'grid'
                    ? 'repeat(auto-fill, minmax(227px, 1fr)) !important'
                    : layout === 'minimal'
                    ? '1fr !important'
                    : '',
              }}
              className={`storiesList ${
                layout === 'list' ? 'newsListWrapper' : ''
              } ${layout}`}
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <NewsCardShimmer 
                  key={index} 
                  layout={layout}
                  hideFeatures={false}
                />
              ))}
            </Box>
          ) : newsData?.length > 0 ? (
            <>
              <Box
                sx={{
                  display: 'grid',
                  gap: 4,
                  mt: 4,
                  gridTemplateColumns:
                    layout === 'grid'
                      ? 'repeat(auto-fill, minmax(227px, 1fr)) !important'
                      : layout === 'minimal'
                      ? '1fr !important'
                      : '',
                }}
                className={`storiesList ${
                  layout === 'list' ? 'newsListWrapper' : ''
                } ${layout}`}
              >
                {layout === 'minimal' ? (
                  <TableComponent
                    columns={columns}
                    data={tableData}
                    hasAction={false}
                    isRowSelectable={true}
                    isSectionTable={true}
                    hasCheckbox={!activeAddInternalLinksButton ? true : false}
                    hasPagination={false}
                    onCheckboxChange={(e, item) => toggleItem(e, item.id)}
                    selectedItems={selectedItems}
                    isView={true}
                    isHighlightedNews={showHighLightedNews}
                    isViewFunction={handleOpenInfoModal}
                  />
                ) : (
                  newsData?.map((item) => (
                    <Box key={item.id}>
                      <NewsCard
                        item={item}
                        layout={layout}
                        toggleItem={toggleItem}
                        handleOpenInfoModal={handleOpenInfoModal}
                        checked={selectedItems.includes(item.ni_id)}
                        refetchNewsList={fetchNewsList}
                        handleConvertToStory={handleConvertToStory}
                        isInBasket={false}
                        type={item?.type}
                        handleCopyNewsItem={handleCopyNewsItem}
                        newsIds={newsIds}
                        isBulkSelectionMode={selectedItems.length > 0}
                        isHighlightedNews={showHighLightedNews}
                        onDeleteNews={handleDeleteNews}
                        onDownloadNews={handleDownloadNews}
                        infoModalData={infoModalData}
                      />
                    </Box>
                  ))
                )}
              </Box>
              <Box display="flex" my={3}>
                <Pagination
                  size="small"
                  count={totalPages}
                  page={currentPage}
                  onChange={(event, value) => {
                    handlePageChange(value);
                    setInfoModalData(null);
                  }}
                  color="primary"
                />
              </Box>
            </>
          ) : (
            <NoDataFound
              title="No items found"
              description="There are no news matching your current filters. Try changing the publication, date, or other criteria."
              showButton={false}
            />
          )}
        </>
      </Container>
      {infoModalData && (
        <NewsSidePanel
          data={infoModalData}
          setInfoModalData={setInfoModalData}
        />
      )}
      {commentsModalOpen && (
        <CommentsModal
          open={commentsModalOpen}
          onClose={() => {
            setCommentsModalOpen(false);
            setSelectedStoryId(null);
          }}
          storyId={selectedStoryId}
        />
      )}
      {storyImagesModalOpen && (
        <StoryImagesModal
          open={storyImagesModalOpen}
          onClose={() => setStoryImagesModalOpen(false)}
        />
      )}
      {createStoryModalOpen && (
        <CreateStoryModal
          open={createStoryModalOpen}
          handleClose={onCancel}
          title="Create Story"
          onSubmit={createStory}
          onCancel={onCancel}
          formValues={formValues}
          setFormValues={setFormValues}
          loading={createStoryLoading}
        />
      )}
      {convertToArticleModalOpen && (
        <ConvertToArticle
          open={convertToArticleModalOpen}
          onClose={() => {
            setConvertToArticleModalOpen(false);
            setSelectedItems([]);
          }}
          selectedIds={selectedItems}
          newsData={newsData}
        />
      )}
    </DndProvider>
  );
};

NewsList.propTypes = {
  showTopbar: PropTypes.bool,
};

export default NewsList;

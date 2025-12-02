import { Box, Container, Pagination, Stack, Typography } from '@mui/material';
import {
  Grid3X3,
  Info,
  List,
  PanelLeftClose,
  PanelRightClose,
  StretchHorizontal,
  X,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState, useMemo, useCallback } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import 'assets/scss/Form.scss';
import 'assets/scss/StoriesList.scss';
import { endPoints } from '../../api/endpoints';
import { getApiCall, postApiCall } from '../../api/methods';
import BulkActions from '../../components/BulkActions';
import Breadcrumb from '../../components/common/Breadcrumbs';
import NoDataFound from '../../components/common/NoDataFound';
import TableComponent from '../../components/common/TableComponent';
import NewsCard from '../../components/newsList/NewsCard';
import NewsCardShimmer from '../../components/newsList/NewsCardShimmer';
import FileUploadMetadataModal from '../../components/popups/FileUploadMetadataModal';
import RevisionLogsModal from '../../components/popups/RevisionLogsModal';
import SearchModal from '../../components/popups/SearchModal';
import { StoriesFilterModal } from '../../components/popups/StoriesAndMedia';
import CommentsModal from '../../components/storiesList/CommentsModal';
import CreateStoryModal from '../../components/storiesList/createStoryModal';
import Filters from '../../components/storiesList/Filters';
import StoryImagesModal from '../../components/storiesList/StoryImagesModal';
import * as UiComponents from '../../components/ui';
import { CustomBadge } from '../../components/ui';
import {
  closeInfoModal,
  closeSidePanel,
  openInfoModal,
  toggleSidePanel,
} from '../../store/actions/listActions';
import { closePopup, openPopup } from '../../store/actions/storiesActions';
import { setFilters } from '../../store/actions/storiesMediaActions';
import palette from '../../theme/palette';
import {
  formatFiltersForBadges,
  transformedCreateStoryData,
} from '../../utils/storiesMediaUtils/storiesUtils';
import NewsSidePanel from '../News/NewsSidePanel';

const NewsBasketsList = ({ showTopbar = true }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { openedSidePanel } = useSelector((state) => state.list);
  const filters = useSelector((state) => state?.storiesMedia?.filters);

  // Memoize filters to prevent unnecessary re-renders when object reference changes
  const memoizedFilters = useMemo(() => filters, [filters]);

  const [layout, setLayout] = useState(() => {
    return localStorage.getItem('storiesLayout') || 'list';
  });
  const [totalPages, setTotalPages] = useState(1);
  const [newsData, setNewsData] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [globalLoading] = useState(false);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [drawerFormValues, setDrawerFormValues] = useState({});
  const [infoModalData, setInfoModalData] = useState(newsData[0]);
  const [commentsModalOpen, setCommentsModalOpen] = useState(false);
  const [storyImagesModalOpen, setStoryImagesModalOpen] = useState(false);
  const [selectedStoryId, setSelectedStoryId] = useState(null);
  const popups = useSelector((state) => state.storiesState.popups);
  const { activeFilterId, subheader } = useSelector((state) => state.list);
  const [formattedFilters, setFormattedFilters] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [createStoryModalOpen, setCreateStoryModalOpen] = useState(false);
  const initialFormValues = {
    channel_id: '',
    section_id: '',
    subsection_id: '',
    content_type_id: '',
  };
  const [formValues, setFormValues] = useState(initialFormValues);
  const [createStoryLoading, setCreateStoryLoading] = useState(false);

  const fetchStories = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getApiCall(
        endPoints.news.newsBasketsList,
        {
          basket_id: activeFilterId,
          page: currentPage,
          itemsPerPage: itemsPerPage,
        },
        true
      );

      setNewsData(response?.data);
      setTotalPages(response?.pagination?.total_pages || 1);
    } catch (error) {
      console.error('Error fetching stories:', error);
    } finally {
      setLoading(false);
    }
  }, [activeFilterId, currentPage, itemsPerPage]);

  const changeView = (view) => {
    setLayout(view);
    localStorage.setItem('storiesLayout', view);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    setLoading(true);
    setNewsData([]);
    fetchStories();
  }, [memoizedFilters, currentPage, activeFilterId, fetchStories]);


  useEffect(() => {
    setFormattedFilters(formatFiltersForBadges(memoizedFilters));
  }, [memoizedFilters]);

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

  const [tableData, setTableData] = useState([]);

  useEffect(() => {
    if (newsData.length > 0) {
      const transformedData = newsData.map((item) => ({
        id: item?.ni_id,
        headline: item.ni_headline || item.ni_title || '--',
        ni_title: item.ni_title || '--',
        date: item.ni_date_created || '--',
        actionStatus: 'Allow',
        image: item.ni_image || '--',
        word_count: item.word_count,
        provider: item?.provider || '--',
        source: item.ni_source || '--',
        byline: item.ni_byline || '--',
        ni_content: item.ni_content || '--',
      }));
      setTableData(transformedData);
    }
  }, [newsData]);

  const handleOpenInfoModal = (data) => {
    if (data) {
      setInfoModalData(data);
      dispatch(openInfoModal());
    } else {
      console.warn(`Story with id ${data.id} not found in newsData`);
    }
  };

  const columns = [
    { label: 'Headline', key: 'headline', type: 'text', width: 300 },
    { label: 'Date', key: 'date', type: 'text' },
    {
      label: 'Actions',
      key: 'actionStatus',
      type: 'customHtml',
      render: (item) => (
        <Box>
          <UiComponents.CustomIconButton
            size="large"
            color="secondary"
            onClick={() => handleOpenInfoModal(item)}
          >
            <Info />
          </UiComponents.CustomIconButton>
        </Box>
      ),
    },
  ];

  const handleDeleteFilter = (filterKey, filterValue) => {
    const updatedFilters = { ...memoizedFilters };
    if (filterKey === 'section_id') {
      updatedFilters.section_id = updatedFilters.section_id.filter(
        (item) => item.value !== filterValue.key
      );
    } else if (filterKey === 'channel_id') {
      updatedFilters.channel_id = updatedFilters.channel_id.filter(
        (item) => item.value !== filterValue.key
      );
    } else if (filterKey === 'status') {
      updatedFilters.status = '';
    } else if (filterKey === 'author') {
      updatedFilters.author = updatedFilters.author.filter(
        (item) => item.value !== filterValue.key
      );
    } else if (filterKey === 'search_criteria') {
      updatedFilters.search_criteria = '';
    }
    dispatch(setFilters(updatedFilters));
    setFormattedFilters(formatFiltersForBadges(updatedFilters));
  };

  const createStory = async () => {
    setCreateStoryLoading(true);
    const transformedData = transformedCreateStoryData(formValues);
    try {
      const response = await postApiCall(
        endPoints.stories.createNewStory,
        transformedData
      );
      const storyId = response?.data?.A_ID;
      setCreateStoryModalOpen(false);
      setFormValues(initialFormValues);

      if (storyId) {
        toast.success('Story created successfully!');
        navigate(`/story/${storyId}`);
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to create story');
    } finally {
      setCreateStoryLoading(false);
    }
  };

  const onSetFavourite = async (item) => {
    try {
      const response = await postApiCall(endPoints.news.setFavourite, {
        filter_type: 'news_baskets',
        filter_id: item,
      });
      if (response) {
        // refetch news
        fetchStories();
        toast.success('Added to news basket successfully!');
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to add to news basket');
    }
  };

  const onCancel = () => {
    setCreateStoryModalOpen(false);
    setFormValues(initialFormValues);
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

  return (
    <DndProvider backend={HTML5Backend}>
      {globalLoading && (
        <Box className={'topLoader'}>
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
            {Array.from({ length: 8 }).map((_, index) => (
              <NewsCardShimmer 
                key={index} 
                layout={layout}
                hideFeatures={false}
              />
            ))}
          </Box>
        </Box>
      )}

      <FileUploadMetadataModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
      />
      <RevisionLogsModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
      />
      <SearchModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
      />

      <StoriesFilterModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
      />

      <Box id="headerHeight">
        {/* Todo:  New topbar show hide accordingly*/}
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
              <UiComponents.CustomButton
                variant="contained"
                color="primary"
                size="large"
                onClick={() => setCreateStoryModalOpen(true)}
              >
                {t('create_article', { defaultValue: 'Create Article' })}
              </UiComponents.CustomButton>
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
              isNews={false}
              basketId={activeFilterId}
              resetFunc={fetchStories}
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
                      <Box>
                        <UiComponents.CustomIconButton
                          size="large"
                          sx={{
                            height: '44px',
                            width: '44px',
                            padding: '0',
                            border: `1px solid ${palette.neutral[200]}`,
                          }}
                          className="expandLeft"
                          onClick={() => {
                            dispatch(toggleSidePanel());
                            dispatch(closeInfoModal());
                          }}
                        >
                          {openedSidePanel ? (
                            <PanelLeftClose />
                          ) : (
                            <PanelRightClose />
                          )}
                        </UiComponents.CustomIconButton>
                      </Box>
                      <Filters
                        toggleFilterDrawer={toggleFilterDrawer}
                        filterDrawerOpen={filterDrawerOpen}
                        changeView={changeView}
                        handleChangeDrawer={handleChangeDrawer}
                        drawerFormFields={[]}
                        drawerFormValues={drawerFormValues}
                        onSave={handleSaveFilters}
                        currentFilters={memoizedFilters}
                      ></Filters>
                    </Box>
                  </Box>
                  <Box className="viewsIcons withSpacing">
                    <UiComponents.CustomIconButton
                      color="secondary"
                      onClick={() => changeView('list')}
                      className={`${layout === 'list' ? 'active' : ''}`}
                    >
                      <StretchHorizontal size={16} />
                    </UiComponents.CustomIconButton>
                    <UiComponents.CustomIconButton
                      color="secondary"
                      onClick={() => changeView('grid')}
                      className={`${layout === 'grid' ? 'active' : ''}`}
                    >
                      <Grid3X3 size={18} />
                    </UiComponents.CustomIconButton>
                    <UiComponents.CustomIconButton
                      onClick={() => changeView('minimal')}
                      className={`${layout === 'minimal' ? 'active' : ''}`}
                      color="secondary"
                    >
                      <List size={18} />
                    </UiComponents.CustomIconButton>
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
                  <Typography
                    variant="body2"
                    sx={{ color: palette.neutral[500] }}
                  >
                    Filters
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    {formattedFilters?.map((filter) => (
                      <CustomBadge
                        key={filter.key}
                        label={filter.label}
                        variant="outlined"
                        color="secondary"
                        onDelete={() => handleDeleteFilter(filter.type, filter)}
                        deleteIcon={<X />}
                      />
                    ))}
                  </Stack>
                </Box>
              </Box>
            </>
          )}
          {newsData?.length > 0 && (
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
                    isRowSelectable={true}
                    data={tableData}
                    hasAction={false}
                    hasCheckbox={true}
                    hasPagination={false}
                    onCheckboxChange={(e, item) => toggleItem(e, item.id)}
                    selectedItems={selectedItems}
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
                        isInBasket={true}
                        isBulkSelectionMode={true}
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
                  onChange={(event, value) => handlePageChange(value)}
                  color="primary"
                />
              </Box>
            </>
          )}
          {newsData && newsData.length === 0 && (
            <>
              {loading ? (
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
              ) : (
                <NoDataFound
                  title="No items found"
                  description="There are no news matching your current filters. Try changing the publication, date, or other criteria."
                  showButton={false}
                />
              )}
            </>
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
          onSubmit={createStory}
          open={createStoryModalOpen}
          handleClose={onCancel}
          title="Create Story"
          onCancel={onCancel}
          formValues={formValues}
          setFormValues={setFormValues}
          loading={createStoryLoading}
        />
      )}
    </DndProvider>
  );
};

NewsBasketsList.propTypes = {
  showTopbar: PropTypes.bool,
};

export default NewsBasketsList;

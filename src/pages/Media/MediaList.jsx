import { Box, Container, Pagination } from '@mui/material';
import {
  Grid3X3,
  PanelLeftClose,
  PanelRightClose,
  Settings,
  StretchHorizontal,
  CheckSquare,

} from 'lucide-react';
import PropTypes from 'prop-types';
import { Fragment, useEffect, useState, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import 'assets/scss/Form.scss';
import { endPoints } from '../../api/endpoints';
import { postApiCallSafe } from '../../api/methods';
import BulkActions from '../../components/BulkActions';
import DraggableFloatingButton from '../../components/common/DraggableFloatingButton';
import NoDataFound from '../../components/common/NoDataFound';
import ReusableModal from '../../components/common/ReusableModal';
import MediaAdvancedFilters from '../../components/mediaList/MediaAdvancedFilters';
import MediaCard from '../../components/mediaList/MediaCard';
import MediaCardShimmer from '../../components/mediaList/MediaCardShimmer';
import MediaFilters from '../../components/mediaList/MediaFilters';
import CreateStoryModal from '../../components/storiesList/createStoryModal';
import StatusChangeModal from '../../components/storiesList/StatusChangeModal';
import {
  CustomButton,
  CustomIconButton,
  CustomSearchBar,
} from '../../components/ui';
import { useError } from '../../contexts/ErrorContext';
import useDebounce from '../../hooks/useDebounce';
import { useMediaData } from '../../hooks/useMediaData';
import {
  closeInfoModal,
  toggleSidePanel,
} from '../../store/actions/listActions';
import { setMediaFilters } from '../../store/actions/storiesMediaActions';
import palette from '../../theme/palette';
import Breadcrumb from '../../components/common/Breadcrumbs';

const MediaList = ({ showTopbar = true }) => {
  const { t } = useTranslation();
  const { handleApiError } = useError();
  const { openedSidePanel } = useSelector((state) => state.list);
  const mediaFilters = useSelector((state) => state.storiesMedia.mediaFilters);
  const dispatch = useDispatch();
  const [createStoryModalOpen, setCreateStoryModalOpen] = useState(false);
  const initialFormValues = {
    channel_id: '',
    section_id: '',
    subsection_id: '',
    content_type_id: '',
  };
  const [formValues, setFormValues] = useState(initialFormValues);
  const [listMode, setListMode] = useState('grid');
  const [bulkStatusChangeOpen, setBulkStatusChangeOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [advancedFilterOpen, setAdvancedFilterOpen] = useState(false);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const { subheader } = useSelector((state) => state.list);
  const debounceRef = useRef(null);


  // Use the custom hook for media data management
  const {
    mediaData,
    loading,
    createStoryLoading,
    totalPages,
    currentPage,
    selectedItems,
    statusOptions,
    fetchMediaList,
    handlePageChange,
    handleBulkStatusChange,
    createStory,
    toggleItem,
    toggleAll,
    clearSelection,
    forceSilentRefresh,
  } = useMediaData();

  // Debounced search function
  const debouncedSearch = useCallback(
    (searchValue) => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        const updatedFilters = {
          ...mediaFilters,
          search_criteria: searchValue,
        };
        dispatch(setMediaFilters(updatedFilters));
      }, 500);
    },
    [dispatch, mediaFilters]
  );

  // Handle search term changes
  useEffect(() => {
    if (debouncedSearchTerm === '') {
      debouncedSearch('');
    } else if (debouncedSearchTerm?.length > 3) {
      debouncedSearch(debouncedSearchTerm);
    }
  }, [debouncedSearchTerm, debouncedSearch]);


  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  useEffect(() => {
    return () => {
      dispatch(setMediaFilters({}));
    };
  }, [dispatch]);
  
  // Set up manual interval for silent refresh every 10 seconds
  useEffect(() => {
    const intervalId = setInterval(() => {
      forceSilentRefresh();
    }, 10000);
    
    return () => clearInterval(intervalId);
  }, [forceSilentRefresh]);

  const handleSaveFilters = (updatedFilters) => {
    dispatch(setMediaFilters(updatedFilters));
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    // Only auto-apply search filter
    if (value === '' || value.length > 3) {
      debouncedSearch(value);
    }
  };

  const toggleAdvancedFilter = (open) => {
    setAdvancedFilterOpen(open);
  };

  const handleAdvancedFilterApply = (advancedFilters) => {
    // Apply the advanced filters to the Redux state
    const updatedFilters = {
      ...mediaFilters,
      ...advancedFilters,
    };
    dispatch(setMediaFilters(updatedFilters));
  };

  const handleFloatingButtonClick = () => {
  //  navigate(mediaUrl);
 
  };

  const handleAdvancedFilterClose = () => {
    setAdvancedFilterOpen(false);
  };

  const onCancel = () => {
    setCreateStoryModalOpen(false);
    setFormValues(initialFormValues);
  };

  const setRevertImage = async () => {
    const response = await postApiCallSafe(
      endPoints.media.revertMediaImage,
      {
        media_ids: selectedItems,
      },
      {},
      handleApiError
    );
    if (response.success) {
      toast.success('Media image reverted successfully');
      fetchMediaList();
    }
    clearSelection();
  };

  const handleActionsDropdown = (e) => {
    const { value } = e.target.value;

    switch (value) {
      case 'changeStatus':
        setBulkStatusChangeOpen(true);
        break;
      case 'revertImage':
        setRevertImage();
        break;
      case 'sendToClaro':
        break;
    }
  };
  const mediaUrl = `${import.meta.env.VITE_PUBLIC_URL}/media?selected_items=${selectedItems.join(',')}`;

  return (
    <>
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
              <Box>
                <Box className="filtersTree">
                  <Breadcrumb
                    breadcrumpsData={subheader.breadcrumbs}
                    linking={false}
                  />
                </Box>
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
        sx={{ padding: '0 !important' }}
        maxWidth="100%"
        className="ar-news-list"
      >
        {selectedItems?.length > 0 ? (
          <BulkActions
            selectedItems={selectedItems}
            allChecked={selectedItems?.length === mediaData?.length}
            toggleAll={toggleAll}
            setSelectedItems={clearSelection}
            listType="media"
            handleActionsDropdown={handleActionsDropdown}
          />
        ) : (
          <Box
            className="subHeader"
            sx={{
              flexDirection: 'column',
              gap: 2,
              mb: 2,
              alignItems: 'flex-start !important',
            }}
          >
            {/* Controls Section */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              <Box className="subheaderLeft" sx={{ flexGrow: 1 }}>
                <Box
                  className="subheaderLeftTop"
                  sx={{ gap: 2, justifyContent: 'space-between' }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box>
                      <CustomIconButton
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
                      </CustomIconButton>
                    </Box>

                    {/* Search Bar */}
                    <Box>
                      <CustomSearchBar
                        value={searchTerm}
                        onChange={handleSearchChange}
                        placeholder="Search media..."
                        sx={{ minWidth: '250px' }}
                      />
                    </Box>

                    {/* Advanced Filters Button */}
                    <CustomIconButton
                      color="secondary"
                      sx={{ height: '44px', width: '44px' }}
                      onClick={() => toggleAdvancedFilter(true)}
                    >
                      <Settings size={20} />
                    </CustomIconButton>
                  </Box>
                  <Box
                    className="viewsIcons withSpacing"
                    sx={{ display: 'flex', alignItems: 'center' }}
                  >
                    <CustomIconButton
                      color="secondary"
                      onClick={() => setListMode('list')}
                      className={`${listMode === 'list' ? 'active' : ''}`}
                    >
                      <StretchHorizontal size={16} />
                    </CustomIconButton>

                    <CustomIconButton
                      color="secondary"
                      className={`${listMode === 'grid' ? 'active' : ''}`}
                      onClick={() => setListMode('grid')}
                    >
                      <Grid3X3 size={18} />
                    </CustomIconButton>
                  </Box>
                </Box>
              </Box>
            </Box>
            {/* Filters Section */}
            <MediaFilters
              onSave={handleSaveFilters}
              currentFilters={mediaFilters}
            />
          </Box>
        )}
        {loading ? (
          <Box
            className="mediaListWrapper"
            sx={{
              display: listMode === 'grid' ? 'grid' : '',
              gap: 4,
            }}
          >
            {Array.from({ length: 12 }).map((_, index) => (
              <Box
                key={index}
                sx={{ marginBottom: listMode === 'grid' ? '' : '20px' }}
              >
                <MediaCardShimmer
                  key={index}
                  listMode={listMode}
                  hideFeatures={false}
                />
              </Box>
            ))}
          </Box>
        ) : mediaData.length === 0 ? (
          <Box sx={{ mt: 8 }}>
            <NoDataFound
              title="No items found"
              description="There are no media matching your current filters. Try changing the publication, date, or other criteria."
              showButton={false}
            />
          </Box>
        ) : (
          <Fragment>
            <Box
              className="mediaListWrapper"
              sx={{
                display: listMode === 'grid' ? 'grid' : '',
                gap: 4,
              }}
            >
              {mediaData?.map((item) => (
                <Box
                  key={item?.im_files_id}
                  sx={{ marginBottom: listMode === 'grid' ? '' : '20px' }}
                >
                  <MediaCard
                    key={item.id}
                    mode={listMode}
                    data={item}
                    toggleItem={(e, item) => toggleItem(e, item)}
                    checked={selectedItems.includes(item.im_files_id)}
                    hideFeatures={false}
                    statusOptions={statusOptions}
                    listMode={listMode}
                    onActionComplete={fetchMediaList}
                  />
                </Box>
              ))}
            </Box>
            {totalPages > 1 && (
              <Box
                sx={{ display: 'flex', justifyContent: 'flex-start', mt: 2 }}
              >
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(event, value) => handlePageChange(value)}
                />
              </Box>
            )}
          </Fragment>
        )}
      </Container>
      {createStoryModalOpen && (
        <CreateStoryModal
          onSubmit={createStory}
          open={createStoryModalOpen}
          handleClose={() => {
            setCreateStoryModalOpen(false);
            setFormValues(initialFormValues);
          }}
          title="Create Story"
          onCancel={onCancel}
          formValues={formValues}
          setFormValues={setFormValues}
          loading={createStoryLoading}
        />
      )}
      <ReusableModal
        anchor="right"
        open={advancedFilterOpen}
        handleClose={handleAdvancedFilterClose}
        title="Advanced Filters"
      >
        <MediaAdvancedFilters
          open={advancedFilterOpen}
          onClose={handleAdvancedFilterClose}
          onApply={handleAdvancedFilterApply}
          currentFilters={mediaFilters}
        />
      </ReusableModal>
      {bulkStatusChangeOpen && (
        <StatusChangeModal
          open={bulkStatusChangeOpen}
          onClose={() => setBulkStatusChangeOpen(false)}
          selectedStatus=""
          statusOptions={statusOptions}
          onSubmit={async (newStatus) => {
            const success = await handleBulkStatusChange(newStatus);
            if (success) {
              setBulkStatusChangeOpen(false);
            }
          }}
          loading={loading}
        />
      )}

      {/* Draggable Floating Button for Selected Items */}
      <DraggableFloatingButton
        selectedCount={selectedItems.length}
        onButtonClick={handleFloatingButtonClick}
        buttonText="Drag to your preffered software"
        buttonIcon={<CheckSquare size={20} />}
        disabled={selectedItems.length === 0}
        url={mediaUrl}
      />
    </>
  );
};

MediaList.propTypes = {
  showTopbar: PropTypes.bool,
};

export default MediaList;

import { Box, Pagination } from '@mui/material';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { setFilters } from '../../store/actions/storiesMediaActions';
import NoDataFound from '../common/NoDataFound';
import TableComponent from '../common/TableComponent';
import StoryCard from './StoryCard';
import StoryCardShimmer from './StoryCardShimmer';

const StoriesListContent = ({
  storiesData,
  loading,
  layout,
  tableData,
  columns,
  activeAddInternalLinksButton,
  toggleItem,
  selectedItems,
  statusOptions,
  isInDigitalBuilder,
  handleOpenInfoModal,
  handleAddInternalLink,
  openPopupAction,
  infoModalData,
  setInfoModalData,
  setCommentsModalOpen,
  setStoryImagesModalOpen,
  setSelectedStoryId,
  setClickedMediaId,
  setRevisionCompareData,
  totalPages,
  currentPage,
  handlePageChange,
  forceSilentRefresh,
}) => {
  const dispatch = useDispatch();
  
  // Show loading skeleton when loading and no data
  if (loading && storiesData?.length === 0) {
    return (
      <Box
        className={`storiesList ${layout}`}
        sx={
          layout === 'grid'
            ? {
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(450px, 1fr))',
              gap: 4,
            }
            : { gap: 4, display: 'flex', flexDirection: 'column' }
        }
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <StoryCardShimmer key={index} layout={layout} />
        ))}
      </Box>
    );
  }

  // Show no data message when not loading and no data
  if (!loading && storiesData?.length === 0) {
    return (
      <NoDataFound
        title="No items found"
        description="There are no story matching your current filters. Try changing the publication, date, or other criteria."
        onButtonClick={() => {
          dispatch(setFilters([]));
          forceSilentRefresh();
        }}
      />
    );
  }

  // Show the actual data
  return (
    <>
      <Box
        className={`storiesList ${layout}`}
        sx={
          layout === 'grid'
            ? {
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(450px, 1fr))',
              gap: 4,
            }
            : { gap: 4, display: 'flex', flexDirection: 'column' }
        }
      >
        {layout === 'minimal' ? (
          <TableComponent
            columns={columns}
            data={tableData}
            hasAction={false}
            isRowSelectable={true}
            isSectionTable={true}
            hasCheckbox={activeAddInternalLinksButton ? false : true}
            hasPagination={false}
            onCheckboxChange={(e, item) => toggleItem(e, item.id)}
            selectedItems={selectedItems}
          />
        ) : (
          storiesData?.map((item) => (
            <Box key={item.A_ID}>
              <StoryCard
                key={item.A_ID}
                data={item}
                layout={layout}
                shareActions={false}
                openPopup={openPopupAction}
                toggleItem={toggleItem}
                checked={selectedItems.includes(item.A_ID)}
                getStoryInfo={handleOpenInfoModal}
                infoModalData={infoModalData}
                setInfoModalData={setInfoModalData}
                setCommentsModalOpen={setCommentsModalOpen}
                setStoryImagesModalOpen={setStoryImagesModalOpen}
                setSelectedStoryId={setSelectedStoryId}
                setClickedMediaId={setClickedMediaId}
                statusOptions={statusOptions}
                isInDigitalBuilder={isInDigitalBuilder}
                handleOpenInfoModal={handleOpenInfoModal}
                handleAddInternalLink={handleAddInternalLink}
                setRevisionCompareData={setRevisionCompareData}
                openPopupAction={openPopupAction}
                forceSilentRefresh={forceSilentRefresh}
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
          onChange={(event, value) => handlePageChange(value, setInfoModalData)}
          color="primary"
        />
      </Box>
    </>
  );
};

StoriesListContent.propTypes = {
  storiesData: PropTypes.array.isRequired,
  loading: PropTypes.bool.isRequired,
  layout: PropTypes.string.isRequired,
  tableData: PropTypes.array.isRequired,
  columns: PropTypes.array.isRequired,
  activeAddInternalLinksButton: PropTypes.bool.isRequired,
  toggleItem: PropTypes.func.isRequired,
  selectedItems: PropTypes.array.isRequired,
  statusOptions: PropTypes.array,
  isInDigitalBuilder: PropTypes.bool.isRequired,
  handleOpenInfoModal: PropTypes.func.isRequired,
  handleAddInternalLink: PropTypes.func.isRequired,
  openPopupAction: PropTypes.func.isRequired,
  infoModalData: PropTypes.object,
  setInfoModalData: PropTypes.func.isRequired,
  setCommentsModalOpen: PropTypes.func.isRequired,
  setStoryImagesModalOpen: PropTypes.func.isRequired,
  setSelectedStoryId: PropTypes.func.isRequired,
  setClickedMediaId: PropTypes.func.isRequired,
  totalPages: PropTypes.number.isRequired,
  currentPage: PropTypes.number.isRequired,
  handlePageChange: PropTypes.func.isRequired,
  setRevisionCompareData: PropTypes.func.isRequired,
  forceSilentRefresh: PropTypes.bool,
};

export default StoriesListContent; 
import PropTypes from 'prop-types';
import ConfirmationModal from '../popups/Common/ConfirmationModal';
import CreateQrModal from '../popups/CreateQrModal';
import DuplicateArticleModal from '../popups/DuplicateArticleModal';
import FileUploadMetadataModal from '../popups/FileUploadMetadataModal';
import RevisionLogsModal from '../popups/RevisionLogsModal';
import SearchModal from '../popups/SearchModal';
import CommentsModal from './CommentsModal';
import CreateStoryModal from './createStoryModal';
import RevisionCompareModal from './RevisionCompareModal';
import StoryImagesModal from './StoryImagesModal';

const StoriesListModals = ({
  // Modal control functions
  openPopupAction,
  closePopupAction,
  openedPopup,

  // Modal state
  selectedStoryId,
  revisionCompareData,
  commentsModalOpen,
  setCommentsModalOpen,
  setSelectedStoryId,
  storyImagesModalOpen,
  setStoryImagesModalOpen,
  clickedMediaId,
  createStoryModalOpen,
  setCreateStoryModalOpen,
  checkoutPopupOpen,
  setCheckoutPopupOpen,
  setRevisionCompareData,

  // Form data
  formValues,
  setFormValues,
  initialFormValues,

  // Actions
  createStory,
  onCancel,
  createStoryLoading,
  handleCheckout,
  selectedStoriesData,
  forceSilentRefresh,
}) => {
  return (
    <>
      <FileUploadMetadataModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
        selectedStoryId={selectedStoryId}
      />
      <RevisionLogsModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
        selectedStoryId={selectedStoryId}
        setRevisionCompareData={setRevisionCompareData}
      />
      <DuplicateArticleModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
        selectedStoryId={selectedStoryId}
        selectedStoriesData={selectedStoriesData}
      />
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
      {revisionCompareData && (
        <RevisionCompareModal
          openPopup={openPopupAction}
          closePopup={closePopupAction}
          openedPopup={openedPopup}
          data={revisionCompareData}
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
          forceSilentRefresh={forceSilentRefresh}
        />
      )}
      {storyImagesModalOpen && (
        <StoryImagesModal
          open={storyImagesModalOpen}
          clickedMediaId={clickedMediaId}
          onClose={() => setStoryImagesModalOpen(false)}
        />
      )}
      {createStoryModalOpen && (
        <CreateStoryModal
          open={createStoryModalOpen}
          handleClose={() => {
            setCreateStoryModalOpen(false);
            setFormValues(initialFormValues);
          }}
          title="Create Story"
          onSubmit={createStory}
          onCancel={onCancel}
          formValues={formValues}
          setFormValues={setFormValues}
          loading={createStoryLoading}
        />
      )}
      {checkoutPopupOpen && (
        <ConfirmationModal
          open={checkoutPopupOpen}
          handleClose={() => setCheckoutPopupOpen(false)}
          title="Checkout"
          message="Are you sure you want to checkout this story?"
          confirmFunc={handleCheckout}
          confirmText="Checkout"
        />
      )}
    </>
  );
};

StoriesListModals.propTypes = {
  openPopupAction: PropTypes.func.isRequired,
  closePopupAction: PropTypes.func.isRequired,
  openedPopup: PropTypes.func.isRequired,
  selectedStoryId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  revisionCompareData: PropTypes.object,
  commentsModalOpen: PropTypes.bool.isRequired,
  setCommentsModalOpen: PropTypes.func.isRequired,
  setSelectedStoryId: PropTypes.func.isRequired,
  storyImagesModalOpen: PropTypes.bool.isRequired,
  setStoryImagesModalOpen: PropTypes.func.isRequired,
  clickedMediaId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  createStoryModalOpen: PropTypes.bool.isRequired,
  setCreateStoryModalOpen: PropTypes.func.isRequired,
  checkoutPopupOpen: PropTypes.bool.isRequired,
  setCheckoutPopupOpen: PropTypes.func.isRequired,
  formValues: PropTypes.object.isRequired,
  setFormValues: PropTypes.func.isRequired,
  initialFormValues: PropTypes.object.isRequired,
  createStory: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  createStoryLoading: PropTypes.bool.isRequired,
  handleCheckout: PropTypes.func.isRequired,
  setRevisionCompareData: PropTypes.func.isRequired,
  selectedStoriesData: PropTypes.array.isRequired,
  forceSilentRefresh: PropTypes.func.isRequired,
};

export default StoriesListModals; 
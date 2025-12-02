import { Box, Typography } from '@mui/material';
import { X } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState } from 'react';
import ExternalLinksPopup from '../../../components/popups/StoryPage/ExternalLinksPopup';
import PollsPopup from '../../../components/popups/StoryPage/PollsPopup';
import CommentsModal from '../../../components/storiesList/CommentsModal';
import MediaSection from '../../../components/storiesList/MediaSection';
import PollsSection from '../../../components/storiesList/PollsSection';
import RelatedArticlesSection from '../../../components/storiesList/RelatedArticlesSection';
import StatusActionSection from '../../../components/storiesList/StatusActionSection';
import StoryInfoTab from '../../../components/storiesList/StoryInfoTab';
import PrepareGeneralForm from '../../../components/storyDetail/PrepareGeneralForm';
import PrepareStoryFormCustomFields from '../../../components/storyDetail/PrepareStoryFormCustomFields';
import { CustomIconButton, CustomTab } from '../../../components/ui';
import { usePrepareStoryData } from '../../../hooks/usePrepareStoryData';
import { usePrepareStoryForm } from '../../../hooks/usePrepareStoryForm';
import { usePrepareStoryPopups } from '../../../hooks/usePrepareStoryPopups';
import styles from './PrepareStoryForm.module.scss';

const PrepareStoryForm = ({
  initialData,
  closePrepareStory,
  onFormDataChange,
  onValidationChange,
  isPrepareFormValid,
  onStatusChange,
  editorData,
}) => {
  const [storyActiveTab, setStoryActiveTab] = useState(0);
  const [channelId, setChannelId] = useState(null);
  const storyTabs = ['General', 'Story Info'];

  // Custom hooks
  const formik = usePrepareStoryForm(initialData);
  const {
    dropdownData,
    loading,
    story_id,
    relatedMedia,
    subSection,
    categoriesFormData,
    mediaLoading,
    storyPublishEligibility,
    publishLoading,
    checkingLoading,
    handlePollSave,
    handlePublishStory,
    pollData,
    pollLoading,
  } = usePrepareStoryData();

  const {
    pollsPopupOpen,
    externalLinksPopupOpen,
    commentsModalOpen,
    selectedStoryId,
    openPollsPopup,
    closePollsPopup,
    openExternalLinksPopup,
    closeExternalLinksPopup,
    openCommentsModal,
    closeCommentsModal,
  } = usePrepareStoryPopups();

  // Handle poll save with popup close
  const handlePollSaveAndClose = async (payload) => {
    const success = await handlePollSave(payload);
    if (success) {
      closePollsPopup();
    }
  };

  return (
    <>
      <Box
        className={styles.formHead}
        sx={{
          background: '#fff',
          height: '52px',
          padding: '24px 24px 0px 23px',
          borderRadius: '8px 8px 0px 0px',
        }}
      >
        <Typography variant="h5" fontWeight={700} component="h4">
          Prepare
        </Typography>
        <CustomIconButton size="large" onClick={closePrepareStory}>
          <X size={44} />
        </CustomIconButton>
      </Box>
      <Box
        sx={{
          padding: '25px',
          borderRadius: '0 0px 8px 8px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
          backgroundColor: '#fff',
          maxHeight: 'calc(100vh - 152px)',
          overflowY: 'auto',
          // Hide scrollbar while keeping scroll functionality
          scrollbarWidth: 'none', // Firefox
          msOverflowStyle: 'none', // IE and Edge
          '&::-webkit-scrollbar': {
            display: 'none', // Chrome, Safari, Opera
          },
        }}
      >
        <Box
          sx={{
            flex: 1 /* take all available space */,
            minHeight: 0 /* allow flex‐children to shrink properly */,
          }}
        >
          <CustomTab
            tabs={storyTabs}
            value={storyActiveTab}
            onChange={setStoryActiveTab}
            maxWidth={{ width: '100%' }}
            showScrollButtons={false}
            variant="fullWidth"
          />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            {storyActiveTab === 0 ? (
              <PrepareGeneralForm
                styles={styles}
                formik={formik}
                loading={loading}
                dropdownData={dropdownData}
                subSection={subSection}
                storyPublishEligibility={storyPublishEligibility}
                onFormDataChange={onFormDataChange}
                onValidationChange={onValidationChange}
                editorData={editorData}
                setChannelId={setChannelId}
              />
            ) : (
              <StoryInfoTab
                styles={styles}
                initialData={initialData}
                onCommentsClick={openCommentsModal}
              />
            )}
            <PrepareStoryFormCustomFields
              styles={styles}
              formik={formik}
              categoriesFormData={categoriesFormData}
              editorData={editorData}
              channelId={channelId}
            />
            {storyPublishEligibility?.show_related_stories &&
              <RelatedArticlesSection
                styles={styles}
                dropdownData={dropdownData}
                loading={loading}
                onExternalLinksClick={openExternalLinksPopup}
              />
            }
            {storyPublishEligibility?.show_polls &&
              <PollsSection
                styles={styles}
                loading={loading}
                onAddPollClick={openPollsPopup}
                pollData={pollData}
              />
            }
            {storyPublishEligibility?.show_media &&
              <MediaSection
                styles={styles}
                relatedMedia={relatedMedia}
                mediaLoading={mediaLoading}
              />
            }
            <StatusActionSection
              storyId={story_id}
              storyStatusValue={initialData?.status || null}
              formik={formik}
              onStatusChange={onStatusChange}
              checkingLoading={checkingLoading}
              storyPublishEligibility={storyPublishEligibility}
              onPublishClick={handlePublishStory}
              publishLoading={publishLoading}
              isPrepareFormValid={isPrepareFormValid}
            />
          </Box>
        </Box>
      </Box>
      {pollsPopupOpen && (
        <PollsPopup
          open={pollsPopupOpen}
          handleClose={closePollsPopup}
          onSave={handlePollSaveAndClose}
          storyId={story_id}
        />
      )}
      {externalLinksPopupOpen && (
        <ExternalLinksPopup
          open={externalLinksPopupOpen}
          handleClose={closeExternalLinksPopup}
        />
      )}
      {commentsModalOpen && (
        <CommentsModal
          open={commentsModalOpen}
          onClose={closeCommentsModal}
          storyId={selectedStoryId}
        />
      )}
    </>
  );
};

PrepareStoryForm.propTypes = {
  initialData: PropTypes.object,
  closePrepareStory: PropTypes.func,
  onFormDataChange: PropTypes.func,
  onValidationChange: PropTypes.func,
  isPrepareFormValid: PropTypes.bool,
  onStatusChange: PropTypes.func,
  editorData: PropTypes.object,
};

export default PrepareStoryForm;

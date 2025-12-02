import { useState } from 'react';

export const usePrepareStoryPopups = () => {
  const [pollsPopupOpen, setPollsPopupOpen] = useState(false);
  const [externalLinksPopupOpen, setExternalLinksPopupOpen] = useState(false);
  const [commentsModalOpen, setCommentsModalOpen] = useState(false);
  const [selectedStoryId, setSelectedStoryId] = useState(null);

  const openPollsPopup = () => setPollsPopupOpen(true);
  const closePollsPopup = () => setPollsPopupOpen(false);

  const openExternalLinksPopup = () => setExternalLinksPopupOpen(true);
  const closeExternalLinksPopup = () => setExternalLinksPopupOpen(false);

  const openCommentsModal = (storyId) => {
    setSelectedStoryId(storyId);
    setCommentsModalOpen(true);
  };
  const closeCommentsModal = () => {
    setCommentsModalOpen(false);
    setSelectedStoryId(null);
  };

  return {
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
  };
}; 
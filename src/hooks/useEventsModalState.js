import { useState } from 'react';

const useEventsModalState = () => {
  const [addTaskPopup, setAddTaskPopup] = useState(false);
  const [eventDetailPopup, setEventDetailPopup] = useState(false);
  const [taskCoverPopup, setTaskCoverPopup] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const closeAllModals = () => {
    setAddTaskPopup(false);
    setEventDetailPopup(false);
    setTaskCoverPopup(false);
    setIsDeleteModalOpen(false);
  };

  return {
    // Modal states
    addTaskPopup,
    eventDetailPopup,
    taskCoverPopup,
    isDeleteModalOpen,
    
    // Modal setters
    setAddTaskPopup,
    setEventDetailPopup,
    setTaskCoverPopup,
    setIsDeleteModalOpen,
    
    // Utility functions
    closeAllModals,
  };
};

export default useEventsModalState; 
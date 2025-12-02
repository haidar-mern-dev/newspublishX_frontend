import dayjs from 'dayjs';
import { useState } from 'react';
import { useEventCreation } from './useEventCreation';
import { useTaskManagement } from './useTaskManagement';

const useEventsOperations = (refreshData) => {
  const [clickedEvent, setClickedEvent] = useState(null);
  const [deleteTaskData, setDeleteTaskData] = useState(null);
  const [drawerFormValues, setDrawerFormValues] = useState({});

  const { saveEvent, loading: eventLoading } = useEventCreation(() => refreshData(['events']));
  const { createNewTask, removeTask, isLoading: taskLoading } = useTaskManagement(refreshData);

  const handleDateClick = (arg, activeButton, handleAddEventModal, setAddTaskPopup) => {
    const date = dayjs(arg.date);
    setDrawerFormValues({
      ...drawerFormValues,
      startDate: date,
      endDate: date.add(1, 'hour'),
    });
    
    if (activeButton === 'events') {
      handleAddEventModal(true);
    } else {
      setAddTaskPopup(true);
    }
  };

  const handleEventClick = (info, setEventDetailPopup, setTaskCoverPopup) => {
    const event = info?.event?.extendedProps?.fullEvent;
    setClickedEvent(event);
    
    if (event.type === 'event') {
      setEventDetailPopup(true);
    } else if (event.type === 'task') {
      setTaskCoverPopup(true);
    }
  };

  const handleSaveEvent = async (formData, handleAddEventModal, setActiveButton) => {
    const result = await saveEvent(formData);
    if (result !== false) {
      handleAddEventModal(false);
      setActiveButton('events');
    }
    return result;
  };

  const handleSaveTask = async (formData, setAddTaskPopup) => {
    const result = await createNewTask(formData);
    if (result.success) {
      setAddTaskPopup(false);
    }
    return result;
  };

  const handleOpenDeleteModal = (task, setClickedEvent) => {
    setClickedEvent(null);
    setDeleteTaskData(task);
  };

  const handleCloseDeleteModal = () => {
    setDeleteTaskData(null);
  };

  const handleConfirmDelete = async (setIsDeleteModalOpen) => {
    if (!deleteTaskData) return false;
    
    const result = await removeTask(deleteTaskData.at_id);
    if (result.success) {
      setIsDeleteModalOpen(false);
    }
    return result;
  };

  const handleChangeDrawer = (event) => {
    const { name, value } = event.target;
    setDrawerFormValues((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const clearFormValues = () => {
    setDrawerFormValues({});
  };

  return {
    // State
    clickedEvent,
    deleteTaskData,
    drawerFormValues,
    eventLoading,
    taskLoading,
    
    // Actions
    handleDateClick,
    handleEventClick,
    handleSaveEvent,
    handleSaveTask,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleConfirmDelete,
    handleChangeDrawer,
    clearFormValues,
    
    // Setters
    setClickedEvent,
    setDeleteTaskData,
  };
};

export default useEventsOperations; 
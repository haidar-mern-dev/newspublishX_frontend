import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import 'assets/scss/EventsCalendar.scss';
import 'assets/scss/Form.scss';
import 'assets/scss/StoriesList.scss';

import Header from 'components/common/Header';
import EventsContent from 'components/events/EventsContent';
import EventsModals from 'components/events/EventsModals';
import TaskAndEventBtn from 'components/events/TaskAndEventBtn';

import { useEventsData } from '../../hooks/useEventsData';
import useEventsFilters from '../../hooks/useEventsFilters';
import useEventsModalState from '../../hooks/useEventsModalState';
import useEventsOperations from '../../hooks/useEventsOperations';
import useEventsUrlState from '../../hooks/useEventsUrlState';
import { popupOpened } from '../../store/actions/storiesActions';

const Events = ({ activePage = 'events' }) => {
  const dispatch = useDispatch();
  const popups = useSelector((state) => state.storiesState.popups);

  // Custom hooks
  const { data, eventCount, isLoading, fetchData, refreshData, fetchEventCount } = useEventsData();
  const modalState = useEventsModalState();
  const operations = useEventsOperations(refreshData);
  const filters = useEventsFilters(data, eventCount);
  const urlState = useEventsUrlState();

  // Effects
  useEffect(() => {
    filters.setActiveButton(activePage);
    fetchEventCount();
  }, [activePage, fetchEventCount, filters.setActiveButton]);

  useEffect(() => {
    fetchData(filters.activeButton);
  }, [filters.activeButton, fetchData]);

  useEffect(() => {
    if (popups.includes('New Event')) {
      dispatch(popupOpened('New Event'));
    }
  }, [popups, dispatch]);

  // Event handlers with proper context
  const handleDateClick = (arg) => {
    operations.handleDateClick(
      arg, 
      filters.activeButton, 
      urlState.handleAddEventModal, 
      modalState.setAddTaskPopup
    );
  };

  const handleEventClick = (info) => {
    operations.handleEventClick(
      info, 
      modalState.setEventDetailPopup, 
      modalState.setTaskCoverPopup
    );
  };

  const handleSaveEvent = async (formData) => {
    return operations.handleSaveEvent(
      formData, 
      urlState.handleAddEventModal, 
      filters.setActiveButton
    );
  };

  const handleSaveTask = async (formData) => {
    return operations.handleSaveTask(formData, modalState.setAddTaskPopup);
  };

  const handleOpenDeleteModal = (task) => {
    operations.handleOpenDeleteModal(task, operations.setClickedEvent);
    modalState.setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    modalState.setIsDeleteModalOpen(false);
    operations.handleCloseDeleteModal();
  };

  const handleConfirmDelete = async () => {
    return operations.handleConfirmDelete(modalState.setIsDeleteModalOpen);
  };

  // Filter props for EventsContent
  const filterProps = {
    toggleFilterDrawer: filters.toggleFilterDrawer,
    filterDrawerOpen: filters.filterDrawerOpen,
    changeCalendarView: filters.changeCalendarView,
    calendarView: filters.calendarView,
    handleChangeDrawer: operations.handleChangeDrawer,
    drawerFormFields: [],
    drawerFormValues: operations.drawerFormValues,
    activeButton: filters.activeButton,
    setActiveButton: filters.setActiveButton,
    btnFilterList: filters.btnFilterList,
    handleButtonClick: filters.handleButtonClick,
    selectedDate: filters.selectedDateInFilters,
    setSelectedDate: filters.setSelectedDateInFilters,
  };

  return (
    <>
      <Header title="Events">
        <TaskAndEventBtn
          setAddTaskPopup={modalState.setAddTaskPopup}
          setAddEventPopup={urlState.handleAddEventModal}
        />
      </Header>
      
      <EventsContent
        isLoading={isLoading}
        calendarView={filters.calendarView}
        events={data[filters.activeButton] || []}
        onEventClick={handleEventClick}
        onDateClick={handleDateClick}
        filterProps={filterProps}
      />

      <EventsModals
        // Add Event Modal
        addEventPopup={urlState.addEventPopup}
        onCloseAddEvent={() => urlState.handleAddEventModal(false)}
        onSubmitEvent={handleSaveEvent}
        saveEventLoading={operations.eventLoading}

        // Add Task Modal
        addTaskPopup={modalState.addTaskPopup}
        onCloseAddTask={() => modalState.setAddTaskPopup(false)}
        onSubmitTask={handleSaveTask}
        saveTaskLoading={operations.taskLoading}
        taskFormValues={operations.drawerFormValues}
        onTaskFormChange={operations.handleChangeDrawer}

        // Event Detail Modal
        eventDetailPopup={modalState.eventDetailPopup}
        onCloseEventDetail={() => modalState.setEventDetailPopup(false)}
        selectedEvent={operations.clickedEvent}

        // Task Cover Modal
        taskCoverPopup={modalState.taskCoverPopup}
        onCloseTaskCover={() => modalState.setTaskCoverPopup(false)}
        selectedTask={operations.clickedEvent}
        onDeleteTask={handleOpenDeleteModal}

        // Delete Confirmation Modal
        isDeleteModalOpen={modalState.isDeleteModalOpen}
        onCloseDeleteModal={handleCloseDeleteModal}
        onConfirmDelete={handleConfirmDelete}
        deleteTaskData={operations.deleteTaskData}
      />
    </>
  );
};

Events.propTypes = {
  activePage: PropTypes.string,
};

export default Events;

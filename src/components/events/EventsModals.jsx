import PropTypes from 'prop-types';
import ConfirmationModal from '../popups/Common/ConfirmationModal';
import AddEventsPopup from '../popups/Events/AddEventsPopup';
import AddTaskPopup from '../popups/Events/AddTaskPopup';
import EventDetailPopup from '../popups/Events/EventDetailPopup';
import TaskCoverPopup from '../popups/Events/TaskCoverPopup';

const EventsModals = ({
  // Add Event Modal
  addEventPopup,
  onCloseAddEvent,
  onSubmitEvent,
  saveEventLoading,

  // Add Task Modal  
  addTaskPopup,
  onCloseAddTask,
  onSubmitTask,
  saveTaskLoading,
  taskFormValues,
  onTaskFormChange,

  // Event Detail Modal
  eventDetailPopup,
  onCloseEventDetail,
  selectedEvent,

  // Task Cover Modal
  taskCoverPopup,
  onCloseTaskCover,
  selectedTask,
  onDeleteTask,

  // Delete Confirmation Modal
  isDeleteModalOpen,
  onCloseDeleteModal,
  onConfirmDelete,
  deleteTaskData,
}) => {
  return (
    <>
      {/* Add Event Popup */}
      {addEventPopup && (
        <AddEventsPopup
          open={addEventPopup}
          handleClose={onCloseAddEvent}
          onSubmit={onSubmitEvent}
          loading={saveEventLoading}
        />
      )}

      {/* Add Task Popup */}
      {addTaskPopup && (
        <AddTaskPopup
          open={addTaskPopup}
          handleClose={onCloseAddTask}
          onSubmit={onSubmitTask}
          loading={saveTaskLoading}
          formValues={taskFormValues}
          handleChange={onTaskFormChange}
        />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={onCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete task "${deleteTaskData?.title}"?`}
        confirmFunc={onConfirmDelete}
        confirmText="Delete"
      />

      {/* Event Detail Popup */}
      {eventDetailPopup && (
        <EventDetailPopup
          open={eventDetailPopup}
          handleClose={onCloseEventDetail}
          event={selectedEvent}
        />
      )}

      {/* Task Cover Popup */}
      {taskCoverPopup && (
        <TaskCoverPopup
          open={taskCoverPopup}
          handleClose={onCloseTaskCover}
          task={selectedTask}
          onDelete={onDeleteTask}
        />
      )}
    </>
  );
};

EventsModals.propTypes = {
  // Add Event Modal
  addEventPopup: PropTypes.bool.isRequired,
  onCloseAddEvent: PropTypes.func.isRequired,
  onSubmitEvent: PropTypes.func.isRequired,
  saveEventLoading: PropTypes.bool.isRequired,

  // Add Task Modal
  addTaskPopup: PropTypes.bool.isRequired,
  onCloseAddTask: PropTypes.func.isRequired,
  onSubmitTask: PropTypes.func.isRequired,
  saveTaskLoading: PropTypes.bool.isRequired,
  taskFormValues: PropTypes.object.isRequired,
  onTaskFormChange: PropTypes.func.isRequired,

  // Event Detail Modal
  eventDetailPopup: PropTypes.bool.isRequired,
  onCloseEventDetail: PropTypes.func.isRequired,
  selectedEvent: PropTypes.object,

  // Task Cover Modal
  taskCoverPopup: PropTypes.bool.isRequired,
  onCloseTaskCover: PropTypes.func.isRequired,
  selectedTask: PropTypes.object,
  onDeleteTask: PropTypes.func.isRequired,

  // Delete Confirmation Modal
  isDeleteModalOpen: PropTypes.bool.isRequired,
  onCloseDeleteModal: PropTypes.func.isRequired,
  onConfirmDelete: PropTypes.func.isRequired,
  deleteTaskData: PropTypes.object,
};

export default EventsModals; 
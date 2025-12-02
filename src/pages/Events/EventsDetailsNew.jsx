import { Box, CircularProgress, Container } from '@mui/material';
import 'assets/scss/EventsCalendar.scss';
import 'assets/scss/Form.scss';
import 'assets/scss/StoriesList.scss';
import dayjs from 'dayjs';
import { CircleCheckBig, Plus } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import Header from 'components/common/Header';
import { endPoints } from '../../api/endpoints';
import { getEventMedia } from '../../api/events';
import {
  getEventRelatedArticles,
  getEventRelatedTasks,
  showEventDetails,
  createNewStory,
  linkArticleToEvent,
  createArticleEvent,
  updateArticleEvent,
  createTask,
  updateTask,
  deleteTask,
} from '../../api/stories';
import TaskAndEventBtn from '../../components/events/TaskAndEventBtn';
import ConfirmationModal from '../../components/popups/Common/ConfirmationModal';
import AddEventsPopup from '../../components/popups/Events/AddEventsPopup';
import AddTaskPopup from '../../components/popups/Events/AddTaskPopup';
import EventLogsPopup from '../../components/popups/Events/EventLogsPopup';
import FileUploadMetadataModal from '../../components/popups/TestUploadMediaModal';
import CreateStoryModal from '../../components/storiesList/createStoryModal';
import { PATHS } from '../../routes/routePaths';
import { closePopup, openPopup } from '../../store/actions/storiesActions';
import { transformedCreateStoryData } from '../../utils/storiesMediaUtils/storiesUtils';
import DataTableSection from './components/DataTableSection';
import EventDetailsCard from './components/EventDetailsCard';
import EventImagesSection from './components/EventImagesSection';
import {
  tasksTableColumns,
  articlesTableColumns,
} from './constants/tableConfigs';

const EventsDetailsNew = ({
  isHeader = true,
  showTopbar = true,
  searchDrawer = false,
}) => {
  const dispatch = useDispatch();
  const { event_id } = useParams();
  const openPopUp = useSelector((state) => state?.storiesState?.popups);
  const [isEdit, setIsEdit] = useState(false);
  const [addTaskPopup, setAddTaskPopup] = useState(false);
  const [addEventPopup, setAddEventPopup] = useState(false);
  const [createStoryModalOpen, setCreateStoryModalOpen] = useState(false);
  const [eventData, setEventData] = useState(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [tableData, setTableData] = useState();
  const [tableDataArticle, setTableDataArticle] = useState();
  const [eventLogsPopup, setEventLogsPopup] = useState(false);
  const [formValues, setFormValues] = useState({
    channel_id: '',
    section_id: '',
    subsection_id: '',
    content_type_id: {
      label: 'Story',
      value: 1,
    },
  });
  const [createStoryLoading, setCreateStoryLoading] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemId, setItemId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const breadcrumbs = [
    {
      label: 'Events',
      to: PATHS.EVENTS,
    },
    {
      label: 'Event Details',
      to: ''
    },
  ];

  const handleDelete = (id) => {
    setItemId(id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setItemId(null);
  };

  const fetchEventDetails = async () => {
    try {
      setIsLoading(true);
      const response = await showEventDetails({ id: event_id });
      if (response?.success) {
        const data = response?.data;
        const formattedStartDate = dayjs(data?.event_start_date).format(
          'YYYY-MM-DD HH:mm'
        );
        const formattedEndDate = dayjs(data?.event_end_date).format(
          'YYYY-MM-DD HH:mm'
        );

        setEventData({
          ...data,
          startDate: formattedStartDate,
          endDate: formattedEndDate,
        });
      }
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching event details:', error);
      setIsLoading(false);
    }
  };

  const fetchEventRelatedTasks = async () => {
    try {
      setIsLoading(true);
      const response = await getEventRelatedTasks({ event_id: event_id });
      if (response?.success) {
        const data = response?.data;
        setTableData(() => data);
      }
    } catch (error) {
      console.error('Error fetching event tasks:', error);
    }
    setIsLoading(false);
  };

  const fetcheventRelatedArticles = async () => {
    try {
      const response = await getEventRelatedArticles({ event_id: event_id });
      if (response?.success) {
        const data = response?.data;
        setTableDataArticle(() => data);
      }
    } catch (error) {
      console.error('Error fetching event related articles:', error);
    }
  };

  useEffect(() => {
    if (event_id) {
      fetchEventDetails();
      fetchEventRelatedTasks();
      fetcheventRelatedArticles();
    }
  }, [event_id]);

  const openedPopup = (popup) => {
    return popup.includes(popup);
  };

  const createStory = async () => {
    setCreateStoryLoading(true);
    try {
      const response = await createNewStory(
        transformedCreateStoryData(formValues)
      );
      const storyId = response?.data?.A_ID;
      setCreateStoryModalOpen(false);
      setFormValues({
        channel_id: '',
        section_id: '',
        subsection_id: '',
        content_type_id: {
          label: 'Story',
          value: 1,
        },
      });
      const res = await linkArticleToEvent({
        story_id: storyId,
        event_id: Number(event_id),
      });
      if (!res?.success) {
        toast.error('Failed to link Article to event');
      }
      if (storyId) {
        await fetcheventRelatedArticles();
        toast.success('Article created successfully');
      }
    } catch (error) {
      console.error(error);
      toast.error('Error creating article', error);
    } finally {
      setCreateStoryLoading(false);
    }
  };

  const onCancel = () => {
    setCreateStoryModalOpen(false);
    setFormValues({
      channel_id: '',
      section_id: '',
      subsection_id: '',
      content_type_id: {
        label: 'Story',
        value: 1,
      },
    });
  };

  const handleAddEditEvent = async (values) => {
    let sDate = null;
    let eDate = null;
    if (values.startDate?.target) {
      sDate = values.startDate.target.value;
    } else {
      sDate = values.startDate;
    }
    if (values.endDate?.target) {
      eDate = values.endDate.target.value;
    } else {
      eDate = values.endDate;
    }
    const payload = {
      name: values.name,
      publication_id: values.publication.value,
      section_id: values.section.value,
      start_date: `${dayjs(sDate).format('YYYY-MM-DD')} ${dayjs(
        values.startTime.target.value
      ).format('HH:mm')}`,
      end_date: `${dayjs(eDate).format('YYYY-MM-DD')} ${dayjs(
        values.endTime.target.value
      ).format('HH:mm')}`,
      location: values.location,
      recurrence: values.recurrence,
      description: values.description,
      group_id: values.group?.value || null,
    };
    if (isEdit) {
      payload.id = eventData.event_id;
      const res = await updateArticleEvent(payload);
      if (res?.success) {
        toast.success('Event updated successfully');
        fetchEventRelatedTasks();
        return true;
      } else {
        toast.error('Failed to update event');
        return false;
      }
    } else {
      const res = await createArticleEvent(payload);
      if (res?.success) {
        toast.success('Event created successfully');
        fetchEventRelatedTasks();
        return true;
      } else {
        toast.error('Failed to create event');
        return false;
      }
    }
  };

  const handleDeleteRelatedTask = async (id) => {
    if (!id) return;
    setDeleteLoading(true);
    const res = await deleteTask({ id: itemId });
    if (res?.success) {
      toast.success('Event related task deleted successfully');
      fetchEventRelatedTasks();
    } else {
      toast.error('Failed to delete event task');
    }
    setIsDeleteModalOpen(false);
    setDeleteLoading(false);
  };

  const handleAddEditRelatedTask = async (values) => {
    let sDate = null;
    let eDate = null;
    if (values.startDate?.target) {
      sDate = values.startDate.target.value;
    } else {
      sDate = values.startDate;
    }
    if (values.endDate?.target) {
      eDate = values.endDate.target.value;
    } else {
      eDate = values.endDate;
    }
    const payload = {
      name: values.name,
      channel_id: values.publication.value,
      section_id: values.section.value,
      start_date: `${dayjs(sDate).format('YYYY-MM-DD')} ${dayjs(
        values.startTime.target.value
      ).format('HH:mm')}:00`,
      end_date: `${dayjs(eDate).format('YYYY-MM-DD')} ${dayjs(
        values.endTime.target.value
      ).format('HH:mm')}:00`,
      place: values.location,
      recurrence: values.recurrence,
      event_id: eventData.event_id,
      assigned_to: values.assignedTo?.value || null,
      status: values.status?.value || null,
      group: values.group?.value || null,
      description: values.description,
    };
    if (isEdit) {
      payload.id = itemId;
      const res = await updateTask(payload);
      if (res?.success) {
        toast.success('Event updated successfully');
        fetchEventRelatedTasks();
        return true;
      } else {
        toast.error('Failed to update event');
        return false;
      }
    } else {
      const res = await createTask(payload);
      if (res?.success) {
        toast.success('Event created successfully');
        fetchEventRelatedTasks();
        return true;
      } else {
        toast.error('Failed to create event');
        return false;
      }
    }
  };

  const fetchEventImages = async () => {
    setLoading(true);
    const response = await getEventMedia({
      event_id: event_id,
    });
    if (response?.success) {
      setImages(response?.data);
    } else {
      toast.error('Failed to fetch event images');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchEventImages();
  }, []);

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="80vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Box id="headerHeight">
        {isHeader && (
          <Header title="Events" breadcrumbs={breadcrumbs}>
            <TaskAndEventBtn
              setAddTaskPopup={setAddTaskPopup}
              setAddEventPopup={setAddEventPopup}
            />
          </Header>
        )}
      </Box>
      <Container
        sx={{ padding: '0 !important', height: '100%' }}
        maxWidth="100%"
      >
        <EventDetailsCard
          eventData={eventData}
          onEdit={() => {
            setIsEdit(true);
            setAddEventPopup(true);
          }}
          onViewLogs={() => setEventLogsPopup(true)}
        />

        {/* Related Tasks Section */}
        <DataTableSection
          title="Related Tasks"
          data={tableData}
          columns={tasksTableColumns}
          actionButton={{
            icon: <CircleCheckBig size={16} />,
            label: 'Add Task',
            onClick: () => setAddTaskPopup(true),
          }}
          emptyMessage="No tasks available. Add a new task to get started."
          hasAction={true}
          onEdit={(item) => {
            setIsEdit(true);
            setItemId(item.at_id);
            setAddTaskPopup(true);
          }}
          onDelete={(item) => {
            handleDelete(item.at_id);
          }}
        />

        {/* Related Articles Section */}
        <DataTableSection
          title="Related Articles"
          data={tableDataArticle}
          columns={articlesTableColumns}
          actionButton={{
            icon: <Plus size={16} />,
            label: 'New Story',
            onClick: () => setCreateStoryModalOpen(true),
          }}
          emptyMessage="No articles available. Create a new story to get started."
        />

        {/* Event Images Section */}
        <EventImagesSection
          images={images}
          loading={loading}
          eventID={event_id}
          onUpload={() => dispatch(openPopup('Upload'))}
        />
      </Container>

      {/* Event logs popup */}
      {eventLogsPopup && (
        <EventLogsPopup
          open={EventLogsPopup}
          handleClose={() => setEventLogsPopup(false)}
          eventId={event_id}
        />
      )}

      {/* Add Task popup */}
      {addTaskPopup && (
        <AddTaskPopup
          open={addTaskPopup}
          handleClose={() => {
            setIsEdit(false);
            setAddTaskPopup(false);
          }}
          onSubmit={handleAddEditRelatedTask}
          isEdit={isEdit}
          // eventData={eventData}
          id={itemId}
        />
      )}

      {isDeleteModalOpen && (
        <ConfirmationModal
          open={isDeleteModalOpen}
          handleClose={handleCloseDeleteModal}
          title="Confirm Deletion"
          message={`Are you sure you want to delete related task with ID: ${itemId}?`}
          confirmFunc={handleDeleteRelatedTask}
          confirmText="Delete"
          loading={deleteLoading}
          disabled={deleteLoading}
        />
      )}

      {/* Add Event popup */}
      {addEventPopup && (
        <AddEventsPopup
          open={addEventPopup}
          handleClose={() => {
            setIsEdit(false);
            setAddEventPopup(false);
          }}
          isEdit={isEdit}
          eventData={eventData}
          onSubmit={handleAddEditEvent}
        />
      )}

      {/* Add Upload image popup */}
      {openPopUp?.includes('Upload') && (
        <FileUploadMetadataModal
          openPopup={(popup) => popup === 'Upload' && isUploadModalOpen}
          closePopup={() => dispatch(closePopup('Upload'))}
          openedPopup={openedPopup}
          // fetchEventImages
          onFileUpload={() => fetchEventImages()}
          title="Upload Event Media"
          validateFile={(file) => {
            const allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
            const fileExtension = file.name.split('.').pop();
            if (!allowedExtensions.includes(fileExtension)) {
              return ['Only jpg, jpeg, png, gif, webp files are allowed'];
            }
            return null;
          }}
          apiEndpoints={{
            upload: endPoints.event.uploadEventImage,
            // fetch: endPoints.media.eventPendingMedia,
            // delete: endPoints.media.deletePendingMedia,
            // save: endPoints.media.saveMedia,
            // relatedMedia: endPoints.events.eventRelatedMedia,
          }}
          uploadLabel="Select an image to upload"
          acceptedFileTypes={['image/*']}
          isMultiple={false}
          entityType="event_id"
          entityId={event_id}
          singleFileFieldName="image"
          enableMetadataEdit={false}
          enableFileDelete={false}
          isSaveButton={false}
          showFileCount={false}
          CloseAfterUpload={true}
        />
      )}

      {/* new story modal */}
      {createStoryModalOpen && (
        <CreateStoryModal
          open={createStoryModalOpen}
          handleClose={() => {
            setCreateStoryModalOpen(false);
            setFormValues({
              channel_id: '',
              section_id: '',
              subsection_id: '',
              content_type_id: {
                label: 'Story',
                value: 1,
              },
            });
          }}
          title="Article Story"
          onSubmit={createStory}
          onCancel={onCancel}
          formValues={formValues}
          setFormValues={setFormValues}
          loading={createStoryLoading}
          isStory={false}
        />
      )}
    </>
  );
};

EventsDetailsNew.propTypes = {
  isHeader: PropTypes.bool,
  showTopbar: PropTypes.bool,
  searchDrawer: PropTypes.bool,
  eventData: PropTypes.object,
  tableData: PropTypes.array,
  tableDataArticle: PropTypes.array,
  event_id: PropTypes.string,
  eventLogsPopup: PropTypes.bool,
  addTaskPopup: PropTypes.bool,
  addEventPopup: PropTypes.bool,
};

export default EventsDetailsNew;

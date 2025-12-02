import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

import {
  addNotifcationsChannel,
  deleteNotificationChannel,
  notificationsChannels,
  getNotificationData,
  updateChannel,
} from '../../../api/admin';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomInput } from '../../ui';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Notification Channels', to: PATHS.NOTIFICATIONS_CHANNELS },
];

const NotificationChannels = () => {
  const [loading, setLoading] = useState(false);
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [notificationChannels, setNotificationChannels] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [formLoading, setFormLoading] = useState(false);
  const [channelId, setChannelId] = useState('');
  const [section, setSection] = useState('');
  const fetchNotificationChannels = async (page = 1) => {
    setLoading(true);
    try {
      const response = await notificationsChannels(
        { page, per_page: 10 },
        true
      );
      if (response?.success) {
        setNotificationChannels(response.data);
        setCurrentPage(response.pagination.current_page);
        setTotalPages(response.pagination.total_pages);
      } else {
        console.error(
          'Failed to fetch notification channels:',
          response.message
        );
      }
    } catch (err) {
      console.error('Error fetching notification channels:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotificationChannels(currentPage);
  }, [currentPage]);

  const handlePageChange = (event, newPage) => {
    if (newPage !== currentPage) {
      setCurrentPage(newPage); // triggers useEffect to re-fetch
    }
  };

  const columns = [
    {
      label: 'Channel ID',
      key: 'cn_id',
      type: 'text',
      render: (value) => value?.cn_id || 'N/A',
    },

    {
      label: 'Channel Name',
      key: 'cn_name',
      type: 'text',
      render: (value) => value?.cn_name || 'N/A',
    },
  ];

  const handleDelete = (item) => {
    setDeleteItem(item.cn_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    setLoading(true);
    try {
      const response = await deleteNotificationChannel({ id: deleteItem });
      if (response?.success) {
        toast.success('Notification Channel deleted successfully');
        setIsDeleteModalOpen(false);
        setDeleteItem(null);
        await fetchNotificationChannels(currentPage); // refresh the table
      } else {
        console.error('Delete failed:', response.message);
        toast.error(`Delete failed: ${response.message}`);
      }
    } catch (error) {
      console.error('Error deleting channel:', error);
      toast.error(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!section) {
      toast.error('Section is required');
      return;
    }

    setLoading(true);

    const payload = {
      id: channelId,
      name: section,
    };

    try {
      const response = isEdit
        ? await updateChannel(payload) // ✅ use PUT API
        : await addNotifcationsChannel({ name: section }); // ✅ use POST API

      if (response?.success) {
        toast.success(
          isEdit
            ? 'Notification Channel updated successfully'
            : 'Notification Channel added successfully'
        );
        setAddEditModalOpen(false);
        resetFormState();
        await fetchNotificationChannels(currentPage);
      } else {
        toast.error(`Error: ${response.message}`);
      }
    } catch (err) {
      console.error(err);
      toast.error(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (id) => {
    setIsEdit(true);
    setFormLoading(true);
    setAddEditModalOpen(true);

    try {
      const response = await getNotificationData({ id });

      if (response?.success) {
        setChannelId(response.data.cn_id);
        setSection(response.data.cn_name);
      } else {
        toast.error(`Failed to fetch notification data: ${response.message}`);
      }
    } catch (error) {
      toast.error(`Error fetching data: ${error.message}`);
    } finally {
      setFormLoading(false);
    }
  };

  const resetFormState = () => {
    setIsEdit(false);
    setChannelId('');
    setSection('');
    setFormLoading(false);
  };

  if (loading) {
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
      <Header
        title="Notification Channels"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setIsEdit(false);
            setAddEditModalOpen(true);
          }}
        >
          Add New
        </CustomButton>
      </Header>

      <TableComponent
        columns={columns}
        data={notificationChannels}
        hasAction={true}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        onEdit={(item) => handleEdit(item.cn_id)}
        // onEdit={() => {
        //   setIsEdit(true);
        //   setAddEditModalOpen(true);
        // }}
        onDelete={handleDelete}
      />
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete notification channel with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <ReusableModal
        bottomPadding={true}
        open={addEditModalOpen}
        handleClose={() => setAddEditModalOpen(false)}
        title={`${isEdit ? 'Edit' : 'Add New'} Notification Channel`}
      >
        <Box className="formPad noPad">
          {formLoading ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height="300px"
            >
              <CircularProgress />
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box
                sx={{
                  display: 'flex',
                  marginTop: '0 -6px 0 ',
                  width: '100%',
                  flexWrap: 'wrap',
                }}
              >
                {isEdit && (
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomInput
                      label="Channel ID"
                      id="Id"
                      name="id"
                      required={true}
                      disabled={true}
                      value={channelId}
                    />
                  </Box>
                )}

                <Box sx={{ width: isEdit ? '50%' : '100%', padding: '0 6px' }}>
                  <CustomInput
                    label="Section"
                    id="section"
                    name="section"
                    required={true}
                    value={section}
                    onChange={(e) => setSection(e.target.value)}
                  />
                </Box>
              </Box>
              <Box
                className="formActions"
                sx={{
                  position: 'sticky',
                  bottom: 0,
                  backgroundColor: '#fff',
                  padding: '5px 0px 24px  0px',
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '10px',
                  width: '100%',
                }}
              >
                <CustomButton
                  variant="contained"
                  color="primary"
                  size="medium"
                  type="submit"
                  onClick={handleSave}

                  // onClick={saveCommon}
                >
                  Save
                </CustomButton>
              </Box>
            </Box>
          )}
        </Box>
      </ReusableModal>
    </>
  );
};

export default NotificationChannels;

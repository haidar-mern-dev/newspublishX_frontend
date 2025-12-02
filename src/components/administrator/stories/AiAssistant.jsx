import { Box, CircularProgress } from '@mui/material';
import { useFormik } from 'formik';
import { Plus } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'sonner';
import * as Yup from 'yup';

import {
  getAiAssistantData,
  saveAiAssistant,
  updateAiAssistant,
  getAiFullData,
  AiAssistantDelete,
} from '../../../api/admin';
import { endPoints } from '../../../api/endpoints';
import { getApiCallSafe } from '../../../api/methods';
import { PATHS } from '../../../routes/routePaths';
import { setDropdownChannelsList } from '../../../store/actions/dropdownActions';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomInput, CustomSelect } from '../../ui';


const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Ai Assistant', to: PATHS.AI_ASSISTANT_ACTIONS },
];

const AiAssistant = () => {

  const dispatch = useDispatch();
  const { channels = [] } = useSelector((state) => state.dropdown.dropdownData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [saveLoading, setSaveLoading] = useState(false);
  const [aiActions, setAiActions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [channelId, setChannelId] = useState('');

  const columns = [
    {
      label: 'Action ID',
      key: 'id',
      type: 'text',
      render: (value) => value?.id || 'N/A',
    },
    {
      label: 'Title',
      key: 'title',
      type: 'text',
      render: (value) => value?.title || 'N/A',
    },
    {
      label: 'Prompt',
      key: 'prompt',
      type: 'text',
      render: (value) => value?.prompt || 'N/A',
    },
    {
      label: 'Channels',
      key: 'channels',
      type: 'text',
      render: (value) => value?.channels.map((channel) => channel.PUB_NAME).join(', ') || 'N/A',
    },
    {
      label: 'Order',
      key: 'order_index',
      type: 'text',
      render: (value) => value?.order_index,
    },

  ];

  const formik = useFormik({
    initialValues: {
      title: '',
      prompt: '',
      order: '',
      channel: [],
    },
    validationSchema: Yup.object({
      title: Yup.string().required('Title is required'),
      prompt: Yup.string().required('Prompt is required'),
      order: Yup.string().required('Order is required'),
      channel: Yup.array().min(1, 'At least one channel is required'),
    }),
    onSubmit: async (values) => {
      setSaveLoading(true);

      try {
        let payload = {
          action: values.title,
          prompt: values.prompt,
          order: values.order,
          channel_ids: values.channel.map(ch => ch.value),
        };

        if (isEdit) {
          payload = { ...payload, id: editId };
        }
        let response;

        if (isEdit) {
          response = await updateAiAssistant(payload);
        } else {
          response = await saveAiAssistant(payload);
        }

        if (response?.success) {
          toast.success(
            `AI Action ${isEdit ? 'updated' : 'created'} successfully!`
          );
          fetchAiActions();
          setIsModalOpen(false);
          formik.resetForm();
        } else {
          toast.error(response?.message || 'Something went wrong');
        }
      } catch (error) {
        console.error('Error saving/updating AI action:', error);
        toast.error('Failed to save AI Action');
      } finally {
        setSaveLoading(false);
      }
    },
  });

  const fetchAiActions = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getAiAssistantData(
        { page, per_page: 20, channel_id: channelId ? channelId.value : null },
        true
      );

      if (response?.success) {
        setAiActions(response.data || []);
        setPage(response.pagination.current_page);
        // setTotalPages(response.pagination.total_pages);
      } else {
        console.error('Failed to fetch AI Actions:', response.message);
      }
    } catch (error) {
      console.error('Error fetching AI Actions:', error);
    } finally {
      setLoading(false);
    }
  }, [page, channelId]);

  useEffect(() => {
    fetchAiActions();
  }, [fetchAiActions]);

  const handleEdit = async (item) => {
    setIsEdit(true);
    setIsModalOpen(true);
    setEditId(item.id); // ✅ Save the id

    setEditLoading(true);

    try {
      const response = await getAiFullData({ id: item.id });

      if (response?.success && response?.data) {
        const aiData = response.data;

        formik.setValues({
          title: aiData.title || '',
          prompt: aiData.prompt || '',
          order: aiData.order_index || '',
          channel: aiData.channels?.map(ch => ({ value: ch.PUB_ID, label: ch.PUB_NAME })) || [],
        });
      } else {
        console.error('Failed to fetch AI full data:', response.message);
        toast.error('Failed to load AI Action details.');
      }
    } catch (error) {
      console.error('Error fetching AI full data:', error);
      toast.error('Error loading AI Action details.');
    } finally {
      setEditLoading(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleDelete = (item) => {
    setDeleteItem(item.id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;
    setDeleteLoading(true);
    try {
      const response = await AiAssistantDelete({ id: deleteItem }); // ✅ use API properly

      if (response?.success) {
        toast.success('AI Action deleted successfully!');
        setIsDeleteModalOpen(false);
        setDeleteItem(null);
        fetchAiActions(); // ✅ refresh table
      } else {
        toast.error(response?.message || 'Failed to delete AI Action');
      }
    } catch (error) {
      console.error('Error deleting AI Action:', error);
      toast.error('Failed to delete AI Action');
    } finally {
      setDeleteLoading(false);
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
  };

  const fetchChannel = async () => {
    const res = await getApiCallSafe(endPoints.storiesPrepare.publications);
    if (res?.success) {
      dispatch(setDropdownChannelsList(res?.data));
    } else {
      toast.error('Something went wrong while fetching channels');
    }
  }

  useEffect(() => {
    if (channels?.length === 0) {
      fetchChannel();
    }
  }, []);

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
        title="Ai Assistant"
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
            setIsModalOpen(true);
            formik.resetForm();
          }}
        >
          Add New
        </CustomButton>
      </Header>
      <Box sx={{ width: '250px', mb: 4 }}>
        <CustomSelect
          // label="Select Channel"
          name="channel_id"
          value={channelId}
          onChange={(e) => setChannelId(e.target.value)}
          options={channels?.map((channel) => ({ value: channel.PUB_ID, label: channel.PUB_NAME }))}
        />
      </Box>
      <Box>
        {loading ? <div
          className="loader-container"
          style={{ textAlign: 'center', padding: '20px' }}
        >
          <CircularProgress />
        </div> :
          <section className="privileges-box">
            <TableComponent
              columns={columns}
              data={aiActions}
              hasAction={true}
              hasCheckbox={false}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </section>
        }

      </Box>
      {isDeleteModalOpen &&
        <ConfirmationModal
          open={isDeleteModalOpen}
          handleClose={handleCloseDeleteModal}
          title="Confirm Deletion"
          message={`Are you sure you want to delete Prompt with ID: ${deleteItem}?`}
          confirmFunc={handleConfirmDelete}
          confirmText="Delete"
          loading={deleteLoading}
          disabled={deleteLoading}
        />
      }
      {isModalOpen &&
        <ReusableModal
          open={isModalOpen}
          title={isEdit ? 'Edit Prompt' : 'Add Prompt'}
          handleClose={handleCloseModal}
        >
          {editLoading ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height="200px" // Smaller height inside popup
            >
              <CircularProgress />
            </Box>
          ) : (
            <Box>
              <Box
                sx={{
                  display: 'flex',
                  marginTop: '0 -6px 0 ',
                  width: '100%',
                  flexWrap: 'wrap',
                }}
              >
                <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
                  <CustomInput
                    id="title"
                    label="Title"
                    name="title"
                    required={true}
                    value={formik.values.title}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.title && formik.errors.title}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
                  <CustomInput
                    id="order"
                    label="Order"
                    name="order"
                    type="number"
                    value={formik.values.order}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.order && formik.errors.order}
                    required={true}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
                  <CustomSelect
                    id="channel"
                    label="Channels"
                    name="channel"
                    value={formik.values.channel}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.channel && formik.errors.channel}
                    required={true}
                    isMultiple={true}
                    options={channels?.map((channel) => ({ value: channel.PUB_ID, label: channel.PUB_NAME }))}
                  />
                </Box>
                <Box sx={{ width: '100%', padding: '0 6px 16px' }}>
                  <CustomInput
                    id="prompt"
                    label="Prompt"
                    name="prompt"
                    value={formik.values.prompt}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.prompt && formik.errors.prompt}
                    required={true}
                  />
                </Box>

              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
                <CustomButton
                  variant="contained"
                  color="primary"
                  size="medium"
                  onClick={formik.handleSubmit}
                  disabled={saveLoading}
                  loading={saveLoading}
                >
                  {saveLoading
                    ? isEdit
                      ? 'Updating...'
                      : 'Saving...'
                    : isEdit
                      ? 'Update'
                      : 'Save'}
                </CustomButton>
              </Box>
            </Box>
          )}
        </ReusableModal>
      }
    </>
  );
};

export default AiAssistant;

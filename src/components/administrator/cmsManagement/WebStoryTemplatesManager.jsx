import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

import { endPoints } from '../../../api/endpoints';
import { deleteApiCall, getApiCall, postApiCall, putApiCall } from '../../../api/methods';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomFileUpload, CustomInput, CustomSelect } from '../../ui';


const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Web Story Templates Manager', to: PATHS.IMAGE_BUILDER_STYLES },
];

const initialFormData = {
  id: '',
  template: '',
  channel: '',
  size: '',
  file: '',
};

const data = [
  {
    id: 1,
    template: 'Template 1',
    channel: 'Email'
  },
  {
    id: 2,
    template: 'Template 2',
    channel: 'SMS'
  },
  {
    id: 3,
    template: 'Template 3',
    channel: 'Email'
  },
  {
    id: 4,
    template: 'Template 4',
    channel: ''
  },
  {
    id: 5,
    template: '',
    channel: 'Push Notification'
  }
];
// Web Story Templates Manager
const WebStoryTemplatesManager = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState(data);
  const [formData, setFormData] = useState(initialFormData);
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [pagination, setPagination] = useState([]);

  const columns = [
    {
      label: 'ID',
      key: 'id',
      render: (value) => value?.id,
    },
    {
      label: 'Template',
      key: 'template',
      type: 'text',
      render: (value) => value?.template || 'N/A',
    },
    {
      label: 'Channel',
      key: 'channel',
      render: (value) => value?.channel || 'N/A',
    },
  ];

  const refetchData = async () => {
    setLoading(true);
    try {
      const { data, pagination } = await getApiCall(
        endPoints.admin.getMediaDropboxCategory,
        params,
        true
      );
      setTableData(data);
      setPagination(pagination);
    } catch (error) {
      console.error('Error fetching table data: API response failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setFormData({
      id: item.id || '',
      name: item.img_types_name || '',
    });
    setIsEdit(true);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setFormData(initialFormData);
    setIsModalOpen(false);
  };

  const handleDelete = (item) => {
    setDeleteItem(item.img_types_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    const payload = {
      id: deleteItem,
    };

    try {
      await deleteApiCall(
        endPoints.admin.deleteMediaDropboxCategory,
        payload
      );
      refetchData();
      toast.success(`Web Story Templates Manager deleted successfully`);
    } catch (error) {
      console.error('Error deleting data:', error);
      toast.error(`Unable to delete Web Story Templates Manager`);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!isEdit) {
        const newPayload = { name: formData.name };
        await postApiCall(endPoints.admin.addMediaDropboxCategory, newPayload)
        setParams({
          per_page: 10,
          page: 1,
        })
        toast.success(`Added new Ad Page`);
      } else {
        await putApiCall(endPoints.admin.updateMediaDropboxCategory, formData)
        refetchData();
        toast.success(`Update Ad Page`);
      }
      setIsModalOpen(false);
      setFormData(initialFormData);
    } catch (error) {
      toast.error(`Unable to Add/Edit Ad Page`);
      console.log(error);
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // useEffect(() => {
  //   refetchData();
  // }, [params]);

  return (
    <>
      <Header title="Web Story Templates Manager" breadcrumbs={breadCrumbs}>
        <CustomButton
          variant="contained"
          color="primary"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setFormData(initialFormData);
            setIsEdit(false);
            setIsModalOpen(true);
          }}
        >
          Add New
        </CustomButton>
      </Header>
      {loading ? <div
        className="loader-container"
        style={{ textAlign: 'center', padding: '20px' }}
      >
        <CircularProgress />
      </div> : <TableComponent
        columns={columns}
        data={tableData}
        hasAction={true}
        hasCheckbox={false}
        onEdit={handleEdit}
        onDelete={handleDelete}
        hasPagination={true}
        currentPage={params.page}
        totalPages={pagination?.total_pages}
        onPageChange={(event, page) => {
          event.preventDefault();
          setParams({ ...params, page });
        }}
        itemsPerPage={pagination?.per_page}
        totalItems={pagination?.total_items}
      />}
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Web Story Templates Manager with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <ReusableModal
        open={isModalOpen}
        title={isEdit ? 'Edit Web Story Templates Manager' : 'Add New Web Story Templates Manager'}
        handleClose={handleCloseModal}
      >
        <Box
          sx={{
            display: 'flex',
            marginTop: '0 -6px 0 ',
            width: '100%',
            flexWrap: 'wrap',
          }}
        >
          {isEdit && <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="id"
              label="ID"
              name="id"
              value={formData.id}
              disabled={true}
            />
          </Box>}
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="template"
              label="Template"
              name="template"
              value={formData.name}
              onChange={handleInputChange}
              required={true}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomSelect
              id="channel"
              label="Channel"
              name="channel"
              value={formData.channel}
              options={[{ value: 'Root', label: 'channel' }]}
              onChange={handleInputChange}
              required={true}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomSelect
              id="size"
              label="Size"
              name="size"
              value={formData.size}
              options={[{ value: 'Root', label: 'size' }]}
              onChange={handleInputChange}
              required={true}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomFileUpload
              label="Select an image"
              subLabel="or drag and drop it here"
              setFiles={() => { }}
              files={[]}
              id="upload_media"
            />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }} >
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            onClick={handleSave}
          >
            Save
          </CustomButton>
        </Box>
      </ReusableModal>
    </>
  );
};

export default WebStoryTemplatesManager;

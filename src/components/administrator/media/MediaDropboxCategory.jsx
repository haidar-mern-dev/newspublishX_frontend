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
import { CustomButton, CustomCheckbox, CustomInput, CustomSelect } from '../../ui';


const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Media Dropbox Category', to: PATHS.IMAGE_DROPBOX_CATEGORY },
];

const initialFormData = {
  id: '',
  name: '',
  secondaryName: '',
  type: '',
  parent: '',
  order: '',
  default: '',
};

const data = [
  {
    id: 1,
    Name: 'John Doe',
    secondaryName: 'Doe Jr.',
    type: 'Admin',
    parent: 'Root',
    order: 1,
    default: 'Yes'
  },
  {
    id: 2,
    Name: 'Jane Doe',
    secondaryName: '',
    type: 'User',
    parent: 'John Doe',
    order: 2,
    default: 'No'
  },
  {
    id: 3,
    Name: 'Bob Smith',
    secondaryName: 'Smith Sr.',
    type: 'Moderator',
    parent: 'Root',
    order: 3,
    default: 'No'
  },
  {
    id: 4,
    Name: 'Alice Johnson',
    secondaryName: '',
    type: 'User',
    parent: 'Bob Smith',
    order: 4,
    default: 'Yes'
  },
  {
    id: 5,
    Name: 'Mike Brown',
    secondaryName: 'Brown Jr.',
    type: 'Admin',
    parent: 'Root',
    order: 5,
    default: 'No'
  }
];

const MediaDropboxCategory = () => {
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
      label: 'Name',
      key: 'name',
      type: 'text',
      render: (value) => value?.name || 'N/A',
    },
    {
      label: 'Secondary Name',
      key: 'secondaryName',
      render: (value) => value?.secondaryName || 'N/A',
    },
    {
      label: 'Type',
      key: 'type',
      type: 'text',
      render: (value) => value?.type || 'N/A',
    },
    {
      label: 'Parent',
      key: 'parent',
      type: 'text',
      render: (value) => value?.parent || 'N/A',
    }, {
      label: 'Order',
      key: 'order',
      type: 'text',
      render: (value) => value?.order,
    }, {
      label: '(Default)',
      key: 'default',
      type: 'text',
      render: (value) => value?.default || 'N/A',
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
      toast.success(`Media Dropbox Category deleted successfully`);
    } catch (error) {
      console.error('Error deleting data:', error);
      toast.error(`Unable to delete Media Dropbox Category`);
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
      <Header title="Media C.M.S Category" breadcrumbs={breadCrumbs}>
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
        message={`Are you sure you want to delete Media Dropbox Category with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <ReusableModal
        open={isModalOpen}
        title={isEdit ? 'Edit Media Dropbox Category' : 'Add New Media Dropbox Category'}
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
              id="name"
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required={true}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="secondaryName"
              label="Secondary Name"
              name="secondaryName"
              value={formData.secondaryName}
              onChange={handleInputChange}
              required={true}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomSelect
              id="type"
              label="Type"
              name="type"
              value={formData.type}
              options={[{ value: 'Root', label: 'Root' }]}
              onChange={handleInputChange}
              required={true}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomSelect
              id="parent"
              label="Parent"
              name="parent"
              value={formData.parent}
              options={[{ value: 'Root', label: 'Root' }]}
              onChange={handleInputChange}
              required={true}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="order"
              label="Order"
              name="order"
              value={formData.order}
              onChange={handleInputChange}
              required={true}
              type='number'
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px', mt: isEdit ? 0 : 6 }}>
            <CustomCheckbox
              id="default"
              label="(Default)"
              name="default"
              value={formData.default}
              onChange={handleInputChange}
              required={true}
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

export default MediaDropboxCategory;

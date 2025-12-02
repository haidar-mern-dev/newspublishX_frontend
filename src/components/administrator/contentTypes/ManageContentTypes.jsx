import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
  deleteContentType,
  getContentTypes,
} from '../../../api/manageContentType';
import { useError } from '../../../contexts/ErrorContext';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Manage Content Types', to: PATHS.MANAGE_CONTENT_TYPES },
];

const ManageContentTypes = () => {
  const navigate = useNavigate();
  const { handleApiError } = useError();
  const [contentTypes, setContentTypes] = useState([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const columns = [
    {
      label: 'ID',
      key: 'ct_id',
      render: (value) => value?.ct_id || 'N/A',
    },
    {
      label: 'Name',
      key: 'ct_name',
      render: (value) => value?.ct_name || 'N/A',
    },
    {
      label: 'secondary name',
      key: 'ct_secondary_name',
      type: 'text',
      render: (value) => value?.ct_secondary_name || 'N/A',
    },
  ];

  const handleEdit = (item) => {
    navigate(`${PATHS.MANAGE_CONTENT_TYPES_ADD_EDIT.replace('/:id?', '')}/${item?.ct_id}`);
  };

  const fetchContentTypes = async () => {
    const response = await getContentTypes({}, handleApiError);
    if (response?.success) {
      setContentTypes(response?.data);
    }
  };

  useEffect(() => {
    fetchContentTypes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = (item) => {
    setDeleteItem(item);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    try {
      const response = await deleteContentType(
        { id: deleteItem?.ct_id },
        handleApiError
      );
      if (response?.success) {
        toast.warning(response?.message);
        fetchContentTypes();
      }
    } catch (error) {
      console.error('Error deleting content type:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
  };

  return (
    <>
      <Header
        title="Manage Content Types"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
            navigate(PATHS.MANAGE_CONTENT_TYPES_ADD_EDIT.replace('/:id?', ''));
          }}
        >
          Add New
        </CustomButton>
      </Header>
      <TableComponent
        columns={columns}
        data={contentTypes}
        hasAction={true}
        hasCheckbox={false}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isDelete={true}
      />
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Content Type: ${
          deleteItem?.ct_secondary_name || deleteItem?.ct_id
        }?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default ManageContentTypes;

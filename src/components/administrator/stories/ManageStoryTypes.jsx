import CircularProgress from '@mui/material/CircularProgress';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { deleteArticleType, getArticleTypes } from '../../../api/admin';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';
import AddEditModal from './manage-story-type/AddEditModal';

const breadcrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Manage Story Types', to: PATHS.MANAGE_STORY_FLAGS },
];

const columns = [
  {
    label: 'Story Types',
    key: 'ap_at_name',
    type: 'text',
    render: (value) => value.ap_at_name,
  },
];

const initialFormData = {
  name: '',
};

const ManageStoryTypes = () => {
  const [tableData, setTableData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [pagination, setPagination] = useState([]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getArticleTypes(
        params,
        true
      );
      if (response?.success) {
        setTableData(response.data || []);
        setPagination(response.pagination);
      } else {
        console.error('Failed to fetch manage story types:', response.message);
      }
    } catch (error) {
      console.error('Error fetching manage story types:', error);
      toast.error('Error fetching manage story types');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      id: item.ap_at_id || '',
      name: item.ap_at_name || '',
    }));

    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDelete = (item) => {
    setDeleteItem(item.ap_at_id);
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
      const response = await deleteArticleType(deleteItem);
      if (response?.success) {
        toast.success('Story Type deleted successfully');
        handleCloseDeleteModal();
        fetchData();
      } else {
        handleCloseDeleteModal();
        console.error('Failed to delete story type:', response.message);
      }
    } catch (error) {
      console.error('Error deleting story type:', error);
      toast.error('Error deleting story type');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = () => {
    setFormData(initialFormData);
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
  };

  useEffect(() => {
    fetchData();
  }, [params]);

  return (
    <>
      <Header title="Manage Story Types" breadcrumbs={breadcrumbs}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={handleOpenModal}
        >
          Add New
        </CustomButton>
      </Header>
      <section className="privileges-box">
        {loading ? (
          <div
            className="loader-container"
            style={{ textAlign: 'center', padding: '20px' }}
          >
            <CircularProgress />
          </div>
        ) : (
          <TableComponent
            columns={columns}
            data={tableData}
            hasAction={true}
            onEdit={handleEdit}
            onDelete={handleDelete}
            hasCheckbox={false}
            hasPagination={true}
            currentPage={params.page}
            totalPages={pagination?.total_pages}
            onPageChange={(event, page) => {
              event.preventDefault();
              setParams({ ...params, page });
            }}
            itemsPerPage={pagination?.per_page}
            totalItems={pagination?.total_items}
          />
        )}
      </section>
      <AddEditModal
        isModalOpen={isModalOpen}
        setIsModalOpen={handleCloseModal}
        isEdit={isEditing}
        editData={isEditing ? formData : null}
        fetchData={fetchData}
      />
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Manage Story Flag with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default ManageStoryTypes;

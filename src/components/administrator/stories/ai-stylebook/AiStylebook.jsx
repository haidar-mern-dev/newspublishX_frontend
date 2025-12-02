import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { deleteAiStylebook, getAiStylebooks } from '../../../../api/admin';
import { PATHS } from '../../../../routes/routePaths';
import Header from '../../../common/Header';
import TableComponent from '../../../common/TableComponent';
import ConfirmationModal from '../../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../../ui';
import { columns } from './TableColumn';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Ai Stylebook', to: PATHS.AI_STYLEBOOK },
];

const AiStylebook = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { shouldRefresh } = location.state || { shouldRefresh: false };
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchAiStylebook = async () => {

    setLoading(true);
    try {
      const response = await getAiStylebooks(
        { page, per_page: 20 },
        true
      );

      if (response?.success) {
        setData(response.data || []);
        setPage(response.pagination.current_page);
        setTotalPages(response.pagination.total_pages);
      } else {
        console.error('Failed to fetch AI stylebook:', response.message);
      }
    } catch (error) {
      console.error('Error fetching AI stylebook:', error);
      toast.error('Error fetching AI stylebook');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAiStylebook();
  }, [page, shouldRefresh]);

  const handleEdit = (item) => {

    navigate(PATHS.AI_STYLEBOOK_ADD_EDIT, {
      state: {
        editData: item,
        isEdit: true,
      }
    });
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
      const response = await deleteAiStylebook(deleteItem);
      if (response?.success) {
        toast.success('AI Stylebook deleted successfully!');
        setIsDeleteModalOpen(false);
        setDeleteItem(null);
        fetchAiStylebook();
      } else {
        toast.error(response?.message || 'Failed to delete AI Stylebook');
      }
    } catch (error) {
      console.error('Error deleting AI Stylebook:', error);
      toast.error('Failed to delete AI Stylebook');
    } finally {
      setDeleteLoading(false);
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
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
        title="Ai Stylebook"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <CustomButton
          variant="contained"
          color="primary"
          startIcon={<Plus size={16} />}
          onClick={() => {
            navigate(PATHS.AI_STYLEBOOK_ADD_EDIT);
          }}
        >
          Add New
        </CustomButton>
      </Header>
      <section className="privileges-box">
        <TableComponent
          columns={columns}
          data={data}
          hasAction={true}
          hasCheckbox={false}
          onEdit={handleEdit}
          onDelete={handleDelete}
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(e, value) => setPage(value)}
        />
      </section>
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Ai Stylebook with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        loading={deleteLoading}
        disabled={deleteLoading}
      />
    </>
  );
};

export default AiStylebook;

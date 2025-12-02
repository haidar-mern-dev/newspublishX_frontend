import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { getCropManager, deleteCropManager } from '../../../../api/admin';
import { PATHS } from '../../../../routes/routePaths';
import Header from '../../../common/Header';
import TableComponent from '../../../common/TableComponent';
import ConfirmationModal from '../../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../../ui';
import AddEditCropModal from './AddEditCropModal';
import { cropColumns } from './TableColumn';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Channel Management ', to: PATHS.CHANNEL_MANAGER },
  { label: 'Crop Manager', to: PATHS.CROP_MANAGER },
];

const CropManager = () => {
  const { id } = useParams();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [data, setData] = useState([]);
  const [editData, setEditData] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const fetchCropManager = async () => {

    setLoading(true);
    const response = await getCropManager({ page, per_page: perPage });
    if (response?.success) {
      setData(response.data || []);
      setPage(response.pagination.current_page);
      setTotalPages(response.pagination.total_pages);
    } else {
      toast.error('Error fetching Crop Manager');
    }
    setLoading(false);
  };

  const handleEdit = (item) => {
    setEditData(item);
    setIsEdit(true);
    setIsModalOpen(true);
  };

  const handleDelete = (item) => {
    setDeleteItem(item.ics_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;
    setDeleteLoading(true);
    const response = await deleteCropManager({ id: deleteItem });
    if (response?.success) {
      toast.success('Crop manager deleted successfully!');
      fetchCropManager();
    } else {
      toast.error('Failed to delete Crop Manager');
    }
    setDeleteItem(null);
    setIsDeleteModalOpen(false);
  };

  useEffect(() => {
    fetchCropManager();
  }, [page]);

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
        title="Crop Manager"
        breadcrumbs={breadCrumbs}
      >
        <CustomButton
          variant="contained"
          color="primary"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setIsModalOpen(true);
          }}
        >
          Add New
        </CustomButton>
      </Header>
      <section className="privileges-box">
        <TableComponent
          columns={cropColumns}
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
        message={`Are you sure you want to delete Crop Manager with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        loading={deleteLoading}
        disabled={deleteLoading}
      />
      {isModalOpen && (
        <AddEditCropModal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          isEdit={isEdit}
          id={id}
          fetchCropManager={fetchCropManager}
          editData={editData}
        />
      )}
    </>
  );
};

export default CropManager;

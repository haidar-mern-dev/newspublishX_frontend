import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomSearchBar, CustomSelect } from '../../ui';
import AddEditModalSeoTags from './meta-modals/AddEditModalSeoTags';
import { columnsSeo, dataSeo } from './TableColumn';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Seo Tags Module', to: PATHS.AI_STYLEBOOK },
];

const SeoTagsModule = () => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleEdit = (item) => {
    setIsModalOpen(true);
    setIsEdit(true);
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
        title="Seo Tags Module"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <CustomButton
          variant="contained"
          color="primary"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setIsModalOpen(true);
            setIsEdit(false);
          }}
        >
          SEO Tags Module Tag
        </CustomButton>
      </Header>
      <Box sx={{ display: 'flex', gap: 6 }}>
        <Box sx={{ mb: 3, maxWidth: '250px', minWidth: '250px' }}>
          <CustomSelect
            label="Action"
            options={[
              { label: '', value: 'channel1' },
              { label: 'Channel2', value: 'channel2' },
              { label: 'Channel3', value: 'channel3' },
            ]}
          />
        </Box>
        <Box sx={{ mb: 3, mt: 7, maxWidth: '250px' }}>
          <CustomSearchBar size='medium' placeholder="Search" />
        </Box>

      </Box>
      <section className="privileges-box">
        <TableComponent
          columns={columnsSeo}
          data={dataSeo}
          hasAction={true}
          hasCheckbox={false}
          onEdit={handleEdit}
          onDelete={handleDelete}
        // currentPage={page}
        // totalPages={totalPages}
        // onPageChange={(e, value) => setPage(value)}
        />
      </section>
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to meta seo management with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        loading={deleteLoading}
        disabled={deleteLoading}
      />
      <AddEditModalSeoTags isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} isEdit={isEdit} />
    </>
  );
};

export default SeoTagsModule;

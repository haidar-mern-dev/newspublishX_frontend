import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useState } from 'react';


import { useAdCategories } from '../../../hooks/useAdManagement';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomCheckbox, CustomInput } from '../../ui';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Ads Management', to: PATHS.AD_CATEGORIES },
];

const initialFormData = {
  id: '',
  name: '',
  translation: '',
  order: '',
  locked: 0,
};

const AdCategories = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [formData, setFormData] = useState(initialFormData);
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });

  // Use the custom hook for ad categories
  const {
    data: tableData,
    pagination,
    loading,
    createAdCategory,
    updateAdCategory,
    removeAdCategory,
  } = useAdCategories(params);

  const columns = [
    {
      label: 'Category Name',
      key: 'ac_name',
      type: 'text',
      render: (value) => value?.ac_name || 'N/A',
    },
    {
      label: 'Secondary Language Translation',
      key: 'ac_translation',
      type: 'text',
      render: (value) => value?.ac_translation || 'N/A',
    },
    {
      label: 'Order',
      key: 'ac_order',
      type: 'number',
      render: (value) => value?.ac_order || 'N/A',
    },
    {
      label: 'Locked',
      key: 'locked',
      render: (value) => value?.ac_locked ? 'Yes' : 'No',
    },
  ];

  // The custom hook handles data fetching automatically
  // No need for manual refetchData function

  const handleEdit = (item) => {
    setFormData({
      id: item.ac_id || '',
      name: item.ac_name || '',
      translation: item.ac_translation || 0,
      order: item.ac_order || '',
      locked: item.ac_order || '',
    });
    setIsEdit(true);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleDelete = (item) => {
    setDeleteItem(item.ac_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    try {
      await removeAdCategory(deleteItem);
    } catch (error) {
      console.error('Error deleting data:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    e.target.checked
    setFormData({
      ...formData,
      [name]: name === 'locked' ? e.target.checked : value,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (!isEdit) {
        await createAdCategory(formData);
        setParams({
          per_page: 10,
          page: 1,
        });
      } else {
        await updateAdCategory(formData);
      }
      setIsModalOpen(false);
      setFormData(initialFormData);
    } catch (error) {
      console.log(error);
    }
  };

  // The custom hook handles data fetching automatically when params change

  return (
    <>
      <Header
        title="Ads Categories"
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
            setFormData(initialFormData);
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
        message={`Are you sure you want to delete Ad Category with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <ReusableModal
        open={isModalOpen}
        title={isEdit ? 'Edit Ad Category' : 'Add Ad Category'}
        handleClose={handleCloseModal}
      >
        <form>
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
                id="name"
                label="Category Name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required={true}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
              <CustomInput
                id="translation"
                label="Secondary Language Translation"
                name="translation"
                value={formData.translation}
                onChange={handleInputChange}
                required={true}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
              <CustomInput
                id="order"
                label="Order"
                name="order"
                type='number'
                value={formData.type}
                onChange={handleInputChange}
                required={true}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '25px 6px 16px' }}>
              <CustomCheckbox
                label="Locked"
                name="locked"
                value={formData.locked}
                onChange={handleInputChange}
              // checked={}
              // onChange={(e) => setApplyOriginalSection(e.target.checked)}
              />
            </Box>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
            <CustomButton
              variant="contained"
              color="primary"
              size="medium"
              type="submit"
              onClick={handleSave}
            >
              Save
            </CustomButton>
          </Box>

        </form>
      </ReusableModal>
    </>
  );
};

export default AdCategories;

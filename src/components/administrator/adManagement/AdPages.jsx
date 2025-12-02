import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useState } from 'react';


import { useAdPages } from '../../../hooks/useAdManagement';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomInput } from '../../ui';


const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Ad Pages', to: PATHS.AD_PAGES },
];

const initialFormData = {
  id: '',
  name: '',
  translation: '',
  order: '',
};

const AdPages = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [formData, setFormData] = useState(initialFormData);
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });

  // Use the custom hook for ad pages
  const {
    data: tableData,
    pagination,
    loading,
    createAdPage,
    updateAdPage,
    removeAdPage,
  } = useAdPages(params);

  const columns = [
    {
      label: 'Ad Page Name',
      key: 'ap_name',
      type: 'text',
      render: (value) => value?.ap_name || 'N/A',
    },
    {
      label: 'Secondary Language Translation',
      key: 'ap_translation',
      type: 'text',
      render: (value) => value?.ap_translation || 'N/A',
    },
    {
      label: 'Order',
      key: 'ap_order',
      type: 'number',
      render: (value) => value?.ap_order,
    },
  ];

  // The custom hook handles data fetching automatically
  // No need for manual refetchData function

  const handleEdit = (item) => {
    setFormData({
      id: item.ap_id || '',
      name: item.ap_name || '',
      translation: item.ap_translation || 0,
      order: item.ap_order || '',
    });
    setIsEdit(true);
    setIsModalOpen(true);
  };


  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleDelete = (item) => {
    setDeleteItem(item.ap_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    try {
      await removeAdPage(deleteItem);
    } catch (error) {
      console.error('Error deleting data:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (!isEdit) {
        await createAdPage(formData);
        setParams({
          per_page: 10,
          page: 1,
        });
      } else {
        await updateAdPage(formData);
      }
      setIsModalOpen(false);
      setFormData(initialFormData);
    } catch (error) {
      console.log(error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // The custom hook handles data fetching automatically when params change

  return (
    <>
      <Header title="Ad Pages" breadcrumbs={breadCrumbs} isBackButton={false}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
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
        message={`Are you sure you want to delete Ad Type with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <ReusableModal
        open={isModalOpen}
        title={isEdit ? 'Edit Ad Type' : 'Add Ad Type'}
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
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="AdPageName"
              label="Ad Page Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required={true}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="secondaryLanguageTranslation"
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
              value={formData.order}
              onChange={handleInputChange}
              required={true}
            />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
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

export default AdPages;





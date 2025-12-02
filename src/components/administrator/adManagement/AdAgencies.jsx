import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useState } from 'react';

import { useAdAgencies } from '../../../hooks/useAdManagement';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomInput } from '../../ui';



const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Ads Agencies', to: PATHS.AD_AGENCIES },
];

const initialFormData = {
  id: '',
  name: '',
  discount: '',
  phone: '',
};

const AdAgencies = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [formData, setFormData] = useState(initialFormData);
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });

  // Use the custom hook for ad agencies
  const {
    data: tableData,
    pagination,
    loading,
    createAdAgency,
    updateAdAgency,
    removeAdAgency,
  } = useAdAgencies(params);

  const columns = [
    {
      label: 'Name',
      key: 'aa_name',
      type: 'text',
      render: (value) => value?.aa_name || 'N/A',
    },
    {
      label: 'Discount (%)',
      key: 'aa_discount',
      type: 'number',
      render: (value) => value?.aa_discount,
    },
    {
      label: 'Phone',
      key: 'aa_phone',
      type: 'text',
      render: (value) => value?.aa_phone || 'N/A',
    },
  ];

  // The custom hook handles data fetching automatically
  // No need for manual refetchData function

  const handleEdit = (item) => {
    setFormData({
      id: item.aa_id || '',
      name: item.aa_name || '',
      discount: item.aa_discount || 0,
      phone: item.aa_phone || '',
    });
    setIsEdit(true);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleDelete = (item) => {
    setDeleteItem(item.aa_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    try {
      await removeAdAgency(deleteItem);
    } catch (error) {
      console.error('Error deleting data:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSave = async () => {
    try {
      if (!isEdit) {
        await createAdAgency(formData);
        setParams({
          per_page: 10,
          page: 1,
        });
      } else {
        await updateAdAgency(formData);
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
        title="Ads Agencies"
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
      </div> : <section className="privileges-box">
        <TableComponent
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
        />
      </section>}

      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Ad Agency with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <ReusableModal
        open={isModalOpen}
        title={isEdit ? 'Edit Ad Agency' : 'Add Ad Agency'}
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
                label="Name"
                name="name"
                required={true}
                value={formData.name}
                onChange={handleInputChange}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
              <CustomInput
                id="discount"
                label="Discount (%)"
                name="discount"
                type="number"
                required={true}
                value={formData.discount}
                onChange={handleInputChange}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
              <CustomInput
                id="phone"
                label="Phone"
                name="phone"
                inputProps={{
                  minLength: 10,
                  maxLength: 10,
                }}
                required={true}
                value={formData.phone}
                onChange={handleInputChange}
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

export default AdAgencies;

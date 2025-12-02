import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { getAdRepresentatives, addAdRepresentative, editAdRepresentative, deleteAdRepresentative } from '../../../api/admin';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomInput } from '../../ui';


const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Ad Representative', to: PATHS.AD_REPRESENTATIVES },
];

const initialFormData = {
  id: '',
  name: '',
  phone: '',
  discount: undefined,
};

const AdRepresentative = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tableData, setTableData] = useState([]);
  const [formData, setFormData] = useState(initialFormData);
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [pagination, setPagination] = useState([]);

  const columns = [
    {
      label: 'Name',
      key: 'ar_representative_name',
      type: 'text',
      render: (value) => value?.ar_representative_name || 'N/A',
    },
    {
      label: 'Discount (%)',
      key: 'ar_discount',
      type: 'number',
      render: (value) => value?.ar_discount,
    },
    {
      label: 'Phone',
      key: 'ar_representative_phone',
      type: 'text',
      render: (value) => value?.ar_representative_phone || 'N/A',
    },
  ];

  const refetchData = async () => {
    setLoading(true);
    try {
      const response = await getAdRepresentatives(params);
      if (response.success) {
        setTableData(response.data);
        setPagination(response.pagination);
      }
    } catch (error) {
      console.error('Error fetching table data: API response failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setFormData({
      id: item.ar_id || '',
      name: item.ar_representative_name || '',
      discount: item.ar_discount || 0,
      phone: item.ar_representative_phone || '',
    });
    setIsEdit(true);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleDelete = (item) => {
    setDeleteItem(item.ar_id);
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
      const response = await deleteAdRepresentative(payload);
      if (response.success) {
        refetchData();
        toast.success('AD Representative deleted successfully');
      }
    } catch (error) {
      console.error('Error deleting data:', error);
      toast.error('Unable to delete AD Representative');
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

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (!isEdit) {
        const response = await addAdRepresentative(formData);
        if (response.success) {
          setParams({
            per_page: 10,
            page: 1,
          });
        }
      } else {
        const response = await editAdRepresentative(formData);
        if (response.success) {
          refetchData();
        }
      }
      setIsModalOpen(false);
    } catch (error) {
      toast.error("Unable to Add/Edit Ad Representative");
      console.log(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    refetchData();
  }, [params]);

  return (
    <>
      <Header
        title="Ad Representative"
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
        message={`Are you sure you want to delete Ad Representative with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
      />
      <ReusableModal
        open={isModalOpen}
        title={isEdit ? 'Edit Ad Representative' : 'Add Ad Representative'}
        handleClose={handleCloseModal}
      >
        <form onSubmit={handleSave}>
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
                  maxLength: 15,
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
              disabled={loading}
            >
              Save
            </CustomButton>
          </Box>
        </form>
      </ReusableModal>
    </>
  );
};

export default AdRepresentative;

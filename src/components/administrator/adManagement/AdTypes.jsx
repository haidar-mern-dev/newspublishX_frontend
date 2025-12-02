import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { getAdTypes, addAdType, editAdType, deleteAdType } from '../../../api/admin';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomInput } from '../../ui';


const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Ad Types', to: PATHS.CLIENT },
];

const initialFormData = {
  id: '',
  name: '',
  translation: '',
  order: '',
};

const AdTypes = () => {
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
      label: 'Ad Type Name',
      key: 'at_name',
      type: 'text',
      render: (value) => value?.at_name || 'N/A',
    },
    {
      label: 'Secondary Language Translation',
      key: 'at_translation',
      type: 'text',
      render: (value) => value?.at_translation || 'N/A',
    },
    {
      label: 'Order',
      key: 'at_order',
      type: 'number',
      render: (value) => value?.at_order,
    },
  ];

  const refetchData = async () => {
    setLoading(true);
    try {
      const response = await getAdTypes(params);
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
      id: item.at_id || '',
      name: item.at_name || '',
      translation: item.at_translation || 0,
      order: item.at_order || '',
    });
    setIsEdit(true);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleDelete = (item) => {
    setDeleteItem(item.at_id);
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
      const response = await deleteAdType(payload);
      if (response.success) {
        refetchData();
      }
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

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!isEdit) {
        const response = await addAdType(formData);
        if (response.success) {
          setParams({
            per_page: 10,
            page: 1,
          });
        }
      } else {
        const response = await editAdType(formData);
        if (response.success) {
          refetchData();
        }
      }
      setIsModalOpen(false);
    } catch (error) {
      toast.error(`Unable to Add/Edit Ad type`);
      console.log(error);
    }
    setLoading(false);
  };
  
  useEffect(() => {
    refetchData();
  }, [params]);

  return (
    <>
      <Header title="Ad Types" breadcrumbs={breadCrumbs} isBackButton={false}>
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
        message={`Are you sure you want to delete Ad Type with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
      />
      <ReusableModal
        open={isModalOpen}
        title={isEdit ? 'Edit Ad Type' : 'Add Ad Type'}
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
                label="Ad Type Name"
                name="name"
                required={true}
                value={formData.name}
                onChange={handleInputChange}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
              <CustomInput
                id="translation"
                label="Secondary Language Translation"
                name="translation"
                required={true}
                value={formData.translation}
                onChange={handleInputChange}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
              <CustomInput
                id="order"
                label="Order"
                name="order"
                type='number'
                required={true}
                value={formData.order}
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

export default AdTypes;

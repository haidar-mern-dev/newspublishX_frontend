import { Box } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  fetchAuthorOrganizationalUnits,
  addAuthorOrganizationalUnit,
  updateAuthorOrganizationalUnit,
  deleteAuthorOrganizationalUnit,
} from '../../../api/authorOrganizationalUnits';
import { useError } from '../../../contexts/ErrorContext';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomInput } from '../../ui';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Author Organizational Units', to: PATHS.AD_HOST },
];

const AuthorOrganizationalUnits = () => {
  // Error handling and success notification hooks
  const { handleApiError, showError, showSuccess } = useError();
  
  // State management for organizational units CRUD operations
  const [organizationalUnits, setOrganizationalUnits] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    secondaryName: '',
  });
  const [isEdit, setIsEdit] = useState(false);
  
  // Pagination configuration
  const per_page = 10;

  // Table column definitions for organizational units display
  const columns = [
    { label: 'Name', key: 'ou_name', render: (value) => value?.ou_name || 'N/A' },
    { label: 'Secondary Name', key: 'ou_info', type: 'text', render: (value) => value?.ou_info || 'N/A' },
  ];

  const fetchOrganizationalUnits = async () => {
    setIsLoading(true);
    const response = await fetchAuthorOrganizationalUnits({ page, per_page }, handleApiError);
    if (response?.success) {
      setOrganizationalUnits(response?.data);
      setTotalPages(response?.pagination?.total_pages);
    } else {
      showError('Error fetching organizational units');
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchOrganizationalUnits();
  }, [page]);

  const handleAddNewUnit = async () => {
    const payload = { name: formData.name, info: formData.secondaryName };
    const response = await addAuthorOrganizationalUnit(payload, handleApiError);
    if (response?.success) {
      showSuccess('Author Organizational Unit added successfully');
      setIsModalOpen(false);
      setFormData({ name: '', secondaryName: '' });
      fetchOrganizationalUnits();
    } else {
      showError('Error adding new unit');
    }
  };

  const handleEdit = (item) => {
    setIsEdit(true);
    setIsModalOpen(true);
    setFormData({ name: item?.ou_name, secondaryName: item?.ou_info });
    setSearchParams({ id: item?.ou_id });
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSearchParams({});
  };

  const handleDelete = (item) => {
    setIsDeleteModalOpen(true);
    setDeleteItem(item);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;
    const response = await deleteAuthorOrganizationalUnit(deleteItem?.ou_id, handleApiError);
    if (response?.success) {
      showSuccess('Author Organizational Unit deleted successfully');
      fetchOrganizationalUnits();
    } else {
      showError('Failed to delete Author Organizational Unit');
    }
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handlePageChange = (e, value) => {
    setPage(value);
  };

  const handleUpdateUnit = async () => {
    const response = await updateAuthorOrganizationalUnit({ id: searchParams.get('id'), name: formData.name, info: formData.secondaryName }, handleApiError);
    
    if (response?.success) {
      showSuccess('Unit updated successfully');
      setIsModalOpen(false);
      setFormData({ name: '', secondaryName: '' });
      fetchOrganizationalUnits();
    } else {
      showError('Error updating unit');
    }
    setSearchParams({});
  };

  return (
    <>
      <Header title="Author Organizational Units" breadcrumbs={breadCrumbs} isBackButton={false}>
        <CustomButton variant="contained" color="primary" size="large" startIcon={<Plus size={16} />} onClick={() => { setIsEdit(false); setIsModalOpen(true); }}>Add New</CustomButton>
      </Header>
      <TableComponent
        columns={columns}
        data={organizationalUnits}
        hasAction={true}
        hasCheckbox={false}
        onEdit={handleEdit}
        onDelete={handleDelete}
        totalPages={totalPages}
        currentPage={page}
        onPageChange={handlePageChange}
        loading={isLoading}
      />

      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Author Organizational Unit with Name: ${deleteItem?.ou_name}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <ReusableModal bottomPadding={true} open={isModalOpen} title={isEdit ? 'Edit Author Organizational Unit' : 'Add New Author Organizational Unit'} handleClose={handleCloseModal}>
        <Box sx={{ display: 'flex', marginTop: '0 -6px 0 ', width: '100%', flexWrap: 'wrap' }}>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput maxLength={255} id="name" label="Name" name="name" required={true} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput maxLength={255} id="secondaryName" label="Secondary Name" name="secondaryName" required={true} value={formData.secondaryName} onChange={(e) => setFormData({ ...formData, secondaryName: e.target.value })} />
          </Box>
        </Box>
        <Box sx={{ position: 'sticky', bottom: 0, backgroundColor: '#fff', padding: '5px 0px 24px  0px', display: 'flex', justifyContent: 'flex-end', gap: '10px', width: '100%' }}>
          <CustomButton variant="contained" color="primary" size="medium" disabled={formData.name === '' || formData.secondaryName === ''} onClick={isEdit ? handleUpdateUnit : handleAddNewUnit}>Save</CustomButton>
        </Box>
      </ReusableModal>
    </>
  );
};

export default AuthorOrganizationalUnits;

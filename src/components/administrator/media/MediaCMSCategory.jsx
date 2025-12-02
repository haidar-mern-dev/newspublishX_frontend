import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { fetchMediaCmsCategory, addMediaCmsCategory, updateMediaCmsCategory, deleteMediaCmsCategory } from '../../../api/mediaCmsCategory';
import { useError } from '../../../contexts/ErrorContext';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomInput } from '../../ui';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Media CMS Category', to: PATHS.IMAGE_CMS_CATEGORY },
];

const initialFormData = { id: '', name: '', };

const MediaCMSCategory = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(true);
  const [tableData, setTableData] = useState([]);
  const [formData, setFormData] = useState(initialFormData);
  const [params, setParams] = useState({ per_page: 10, page: 1, });
  const [pagination, setPagination] = useState([]);
  const { handleApiError, showError, showSuccess } = useError();

  const columns = [
    { label: 'Image Type ID', key: 'img_types_id', render: (value) => value?.img_types_id },
    { label: 'Image Type Name', key: 'img_types_name', type: 'text', render: (value) => value?.img_types_name || 'N/A' },
  ];

  const refetchData = async () => {
    setLoading(true);
    const res = await fetchMediaCmsCategory(params, handleApiError);
    if (res?.success) { setTableData(res.data); setPagination(res.pagination); }
    setLoading(false);
  };

  const handleEdit = (item) => { setFormData({ id: item.img_types_id || '', name: item.img_types_name || '', }); setIsEdit(true); setIsModalOpen(true); };
  const handleCloseModal = () => { setFormData(initialFormData); setIsModalOpen(false); };
  const handleDelete = (item) => { setDeleteItem(item.img_types_id); setIsDeleteModalOpen(true); };
  const handleCloseDeleteModal = () => { setIsDeleteModalOpen(false); setDeleteItem(null); };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;
    const response = await deleteMediaCmsCategory(deleteItem, handleApiError);
    if (response?.success) { refetchData(); showSuccess('Media CMS Category deleted successfully'); }
    else { showError('Unable to delete Media CMS Category'); }
    setIsDeleteModalOpen(false); setDeleteItem(null);
  };

  const handleSave = async (e) => {
    e.preventDefault(); setLoading(true);
    if (!isEdit) {
      const newPayload = { name: formData.name };
      const res = await addMediaCmsCategory(newPayload, handleApiError);
      if (res?.success) { setParams({ per_page: 10, page: 1 }); showSuccess('Added new Ad Page'); }
      else { showError('Unable to Add Ad Page'); }
    } else {
      const res = await updateMediaCmsCategory(formData, handleApiError);
      if (res?.success) { refetchData(); showSuccess('Update Ad Page'); }
      else { showError('Unable to Edit Ad Page'); }
    }
    setIsModalOpen(false); setFormData(initialFormData); setLoading(false);
  };

  const handleInputChange = (e) => { const { name, value } = e.target; setFormData({ ...formData, [name]: value }); };

  useEffect(() => { refetchData(); }, [params]);

  return (
    <>
      <Header title="Media C.M.S Category" breadcrumbs={breadCrumbs}>
        <CustomButton variant="contained" color="primary" startIcon={<Plus size={16} />} onClick={() => { setFormData(initialFormData); setIsEdit(false); setIsModalOpen(true); }}>Add New</CustomButton>
      </Header>
      {loading ? (
        <div className="loader-container" style={{ textAlign: 'center', padding: '20px' }}><CircularProgress /></div>
      ) : (
        <TableComponent columns={columns} data={tableData} hasAction={true} hasCheckbox={false} onEdit={handleEdit} onDelete={handleDelete} hasPagination={true} currentPage={params.page} totalPages={pagination?.total_pages} onPageChange={(event, page) => { event.preventDefault(); setParams({ ...params, page }); }} itemsPerPage={pagination?.per_page} totalItems={pagination?.total_items} />
      )}
      <ConfirmationModal open={isDeleteModalOpen} handleClose={handleCloseDeleteModal} title="Confirm Deletion" message={`Are you sure you want to delete Media CMS Category with ID: ${deleteItem}?`} confirmFunc={handleConfirmDelete} confirmText="Delete" isDeleteModal={true} />
      <ReusableModal open={isModalOpen} title={isEdit ? 'Edit Media CMS Category' : 'Add New Media CMS Category'} handleClose={handleCloseModal}>
        <Box sx={{ display: 'flex', marginTop: '0 -6px 0 ', width: '100%', flexWrap: 'wrap' }}>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}><CustomInput id="id" label="Image Type ID" name="id" value={formData.id} disabled={true} /></Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}><CustomInput id="name" label="Image Type Name" name="name" value={formData.name} onChange={handleInputChange} required={true} /></Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
          <CustomButton variant="contained" color="primary" size="medium" onClick={handleSave}>Save</CustomButton>
        </Box>
      </ReusableModal>
    </>
  );
};

export default MediaCMSCategory;

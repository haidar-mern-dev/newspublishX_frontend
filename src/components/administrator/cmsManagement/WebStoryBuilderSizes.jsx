import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { fetchMediaDropboxCategory, addMediaDropboxCategory, updateMediaDropboxCategory, deleteMediaDropboxCategory } from '../../../api/mediaDropboxCategory';
import { useError } from '../../../contexts/ErrorContext';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomInput } from '../../ui';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Web Story Builder Sizes', to: PATHS.IMAGE_BUILDER_STYLES },
];

const initialFormData = { id: '', template: '', channel: '', size: '', file: '', };

const data = [ /* demo rows omitted for brevity */ ];

const WebStoryBuilderSizes = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState(data);
  const [formData, setFormData] = useState(initialFormData);
  const [params, setParams] = useState({ per_page: 10, page: 1, });
  const [pagination, setPagination] = useState([]);
  const { handleApiError, showError, showSuccess } = useError();

  const columns = [
    { label: 'ID', key: 'id', render: (value) => value?.id },
    { label: 'Label', key: 'Label', type: 'text', render: (value) => value?.Label || 'N/A' },
    { label: 'Font Family', key: 'FontFamily', render: (value) => value?.FontFamily || 'N/A' },
    { label: 'Font Weight', key: 'fontweight', render: (value) => value?.fontweight || 'N/A' },
    { label: 'Font Style', key: 'fontstyle', render: (value) => value?.fontstyle || 'N/A' },
    { label: 'Font Size', key: 'FontSize', render: (value) => value?.FontSize || 'N/A' },
    { label: 'Text Align', key: 'textAlign', render: (value) => value?.textAlign || 'N/A' },
    { label: 'Fill', key: 'fill', render: (value) => value?.fill || 'N/A' },
    { label: 'Background Color', key: 'backgroundColor', render: (value) => value?.backgroundColor || 'N/A' },
  ];

  const refetchData = async () => {
    setLoading(true);
    const res = await fetchMediaDropboxCategory(params, handleApiError);
    if (res?.success) { setTableData(res.data); setPagination(res.pagination); }
    setLoading(false);
  };

  const handleEdit = (item) => { setFormData({ id: item.id || '', name: item.img_types_name || '', }); setIsEdit(true); setIsModalOpen(true); };
  const handleCloseModal = () => { setFormData(initialFormData); setIsModalOpen(false); };
  const handleDelete = (item) => { setDeleteItem(item.img_types_id); setIsDeleteModalOpen(true); };
  const handleCloseDeleteModal = () => { setIsDeleteModalOpen(false); setDeleteItem(null); };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;
    const response = await deleteMediaDropboxCategory(deleteItem, handleApiError);
    if (response?.success) { showSuccess('Web Story Builder Sizes deleted successfully'); refetchData(); } else { showError('Unable to delete Web Story Builder Sizes'); }
    setIsDeleteModalOpen(false); setDeleteItem(null);
  };

  const handleSave = async (e) => {
    e.preventDefault(); setLoading(true);
    if (!isEdit) {
      const newPayload = { name: formData.name };
      const res = await addMediaDropboxCategory(newPayload, handleApiError);
      if (res?.success) { setParams({ per_page: 10, page: 1 }); showSuccess('Added new Ad Page'); }
      else { showError('Unable to Add Ad Page'); }
    } else {
      const res = await updateMediaDropboxCategory(formData, handleApiError);
      if (res?.success) { refetchData(); showSuccess('Update Ad Page'); }
      else { showError('Unable to Edit Ad Page'); }
    }
    setIsModalOpen(false); setFormData(initialFormData); setLoading(false);
  };

  const handleInputChange = (e) => { const { name, value } = e.target; setFormData({ ...formData, [name]: value }); };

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
      <ConfirmationModal open={isDeleteModalOpen} handleClose={handleCloseDeleteModal} title="Confirm Deletion" message={`Are you sure you want to delete Web Story Builder Sizes with ID: ${deleteItem}?`} confirmFunc={handleConfirmDelete} confirmText="Delete" isDeleteModal={true} />
      <ReusableModal open={isModalOpen} title={isEdit ? 'Edit Web Story Builder Sizes' : 'Add New Web Story Builder Sizes'} handleClose={handleCloseModal}>
        <Box sx={{ display: 'flex', marginTop: '0 -6px 0 ', width: '100%', flexWrap: 'wrap' }}>
          {isEdit && (<Box sx={{ width: '50%', padding: '0 6px 16px' }}><CustomInput id="id" label="ID" name="id" value={formData.id} disabled={true} /></Box>)}
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}><CustomInput id="label" label="Label" name="label" value={formData.label} onChange={handleInputChange} required={true} /></Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}><CustomInput id="FontFamily" label="Font Family" name="FontFamily" value={formData.label} onChange={handleInputChange} required={true} /></Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}><CustomInput id="fontWeight" label="Font Weight" name="fontWeight" value={formData.fontWeight} onChange={handleInputChange} required={true} /></Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}><CustomInput id="fontStyle" label="Font Style" name="fontStyle" value={formData.fontStyle} onChange={handleInputChange} required={true} /></Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}><CustomInput id="FontSize" label="Font Size" name="FontSize" value={formData.FontSize} onChange={handleInputChange} required={true} /></Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}><CustomInput id="textAlign" label="Text Align" name="textAlign" value={formData.textAlign} onChange={handleInputChange} required={true} /></Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}><CustomInput id="fill" label="Fill" name="fill" value={formData.fill} onChange={handleInputChange} required={true} /></Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}><CustomInput id="backgroundColor" label="Background Color" name="backgroundColor" value={formData.backgroundColor} onChange={handleInputChange} required={true} /></Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }} >
          <CustomButton variant="contained" color="primary" size="medium" onClick={handleSave}>Save</CustomButton>
        </Box>
      </ReusableModal>
    </>
  );
};

export default WebStoryBuilderSizes;

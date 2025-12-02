import {  CircularProgress } from '@mui/material';
import { useState } from 'react';
import { fetchMediaDropboxCategory, deleteMediaDropboxCategory } from '../../../api/mediaDropboxCategory';
import { useError } from '../../../contexts/ErrorContext';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Ciner Logs', to: PATHS.CINER_LOGS },
];

const data = [
  { id: 137372, datetime: '2023-10-02 16:04:39', command: 'upload_file', doc_name: 'invoice_oct.pdf', fontstyle: { command_request: 'upload_file', platform_info: 'SYSTEM=MAC;APPLICATION=QUARK', fetch_type: 'jpg', received_doc_name: 'inv_oct_2023.jpg', }, },
  { id: 248591, datetime: '2023-11-15 09:21:03', command: 'delete_file', doc_name: 'draft_v2.docx', fontstyle: { command_request: 'delete_file', platform_info: 'SYSTEM=WIN;APPLICATION=QUARK', fetch_type: 'docx', received_doc_name: 'draft_v2.docx', }, },
];

const CinerLogs = () => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState(data);
  const [params, setParams] = useState({ per_page: 10, page: 1, });
  const [pagination, setPagination] = useState([]);
  const { handleApiError, showError, showSuccess } = useError();

  const columns = [
    { label: 'ID', key: 'id', render: (value) => value?.id },
    { label: 'Date Time', key: 'datetime', type: 'text', render: (value) => value?.datetime || 'N/A' },
    { label: 'Command', key: 'command', render: (value) => value?.command || 'N/A' },
    { label: 'Doc Name', key: 'doc_name', render: (value) => value?.doc_name || 'N/A' },
    { label: 'Post Data', key: 'fontstyle', type: 'nested', },
  ];

  const refetchData = async () => {
    setLoading(true);
    const res = await fetchMediaDropboxCategory(params, handleApiError);
    if (res?.success) {
      setTableData(res.data);
      setPagination(res.pagination);
    }
    setLoading(false);
  };

  const handleDelete = (item) => { setDeleteItem(item.img_types_id); setIsDeleteModalOpen(true); };
  const handleCloseDeleteModal = () => { setIsDeleteModalOpen(false); setDeleteItem(null); };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;
    const response = await deleteMediaDropboxCategory(deleteItem, handleApiError);
    if (response?.success) {
      showSuccess('Ciner Logs deleted successfully');
      refetchData();
    } else {
      showError('Unable to delete Ciner Logs');
    }
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  return (
    <>
      <Header title="Ciner Logs" breadcrumbs={breadCrumbs} />
      {loading ? (
        <div className="loader-container" style={{ textAlign: 'center', padding: '20px' }}>
          <CircularProgress />
        </div>
      ) : (
        <TableComponent columns={columns} data={tableData} hasAction={true} hasCheckbox={false} isEdit={false} onDelete={handleDelete} hasPagination={true} currentPage={params.page} totalPages={pagination?.total_pages} onPageChange={(event, page) => { event.preventDefault(); setParams({ ...params, page }); }} itemsPerPage={pagination?.per_page} totalItems={pagination?.total_items} />
      )}
      <ConfirmationModal open={isDeleteModalOpen} handleClose={handleCloseDeleteModal} title="Confirm Deletion" message={`Are you sure you want to delete Ciner Logs with ID: ${deleteItem}?`} confirmFunc={handleConfirmDelete} confirmText="Delete" isDeleteModal={true} />
    </>
  );
};

export default CinerLogs;

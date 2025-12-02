import { Trash } from 'lucide-react';
import { useEffect, useState, useMemo } from 'react';
import { toast } from 'sonner';
import { endPoints } from '../../api/endpoints';
import { deleteApiCall, getApiCall } from '../../api/methods';
import { PATHS } from '../../routes/routePaths';
import { toggleItem } from '../../utils/tableUtils';
import Header from '../common/Header';
import TableComponent from '../common/TableComponent';
import ConfirmationModal from '../popups/Common/ConfirmationModal';
import { CustomButton } from '../ui';
import { columns } from './columns/emailErrorColumns';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Email Error Logs', to: PATHS.EmailErrorLogs },
];

const EmailErrorLogs = () => {
  const [params, setParams] = useState({
    per_page: 50,
    page: 1,
  });
  const [logsTableData, setLogsTableData] = useState([]);
  const [pagination, setPagination] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [isBulkDelete, setIsBulkDelete] = useState(false);

  const fetchData = async (params) => {
    setLoading(true);
    try {
      const res = await getApiCall(
        endPoints.admin.getEmailErrorLogs,
        params,
        true
      );
      setLogsTableData(res?.data);
      setPagination(res?.pagination);
    } catch (error) {
      console.log('something went wrong', error);
    }
    setLoading(false);
  };

  const deleteData = async () => {
    const idsToDelete = isBulkDelete ? selectedItems : [deleteItem];
    if (!idsToDelete || idsToDelete.length === 0) return;

    setLoading(true);
    try {
      const res = await deleteApiCall(endPoints.admin.deleteEmailErrorLogs, {
        eel_ids: idsToDelete,
      });
      if (res?.success) {
        setIsDeleteModalOpen(false);
        setDeleteItem(null);
        setIsBulkDelete(false);
        setSelectedItems([]);
        await fetchData(params);
        toast.success(
          isBulkDelete
            ? `${idsToDelete.length} email log(s) deleted successfully`
            : 'Email log deleted successfully'
        );
      } else {
        console.error('Error in response:', res.message);
        toast.error('Unable to delete email log');
      }
    } catch (error) {
      console.log('something went wrong while deleting email error log', error);
      toast.error('Failed to delete email log(s)');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData(params);
  }, [params]);

  useEffect(() => {
    setSelectedItems([]);
  }, [logsTableData]);

  const allIds = useMemo(() => {
    return logsTableData.map((item) => item.eel_id);
  }, [logsTableData]);

  const handleCheckboxChange = (e, item) => {
    if (item?.eel_id === 'toggleAll') {
      toggleItem(e, 'toggleAll', selectedItems, setSelectedItems, allIds);
    } else {
      toggleItem(e, item.eel_id, selectedItems, setSelectedItems, allIds);
    }
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
    setIsBulkDelete(false);
  };

  const handleDelete = (item) => {
    const { eel_id } = item;
    setDeleteItem(eel_id);
    setIsBulkDelete(false);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteAll = () => {
    if (selectedItems.length === 0) {
      toast.error('Please select items to delete');
      return;
    }
    setIsBulkDelete(true);
    setIsDeleteModalOpen(true);
  };

  return (
    <>
      <Header
        title="Email Error Logs"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        {selectedItems.length > 1 && (
          <CustomButton
            variant="contained"
            color="error"
            size="large"
            startIcon={<Trash size={16} />}
            onClick={handleDeleteAll}
            disabled={loading}
          >
            Delete All ({selectedItems.length})
          </CustomButton>
        )}
      </Header>
      <section className="privileges-box">
        <TableComponent
          columns={columns}
          data={logsTableData}
          hasAction={true}
          hasCheckbox={true}
          hasPagination={true}
          currentPage={params.page}
          onEdit={() => {}}
          onDelete={handleDelete}
          onCheckboxChange={handleCheckboxChange}
          selectedItems={selectedItems}
          checkedIDtype="eel_id"
          totalPages={pagination?.total_pages}
          onPageChange={(event, page) => {
            event.preventDefault();
            setParams({ ...params, page });
          }}
          itemsPerPage={pagination?.per_page}
          totalItems={pagination?.total_items}
          isEdit={false}
        />
      </section>
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={
          isBulkDelete
            ? `Are you sure you want to delete ${selectedItems.length} selected email log(s)?`
            : `Are you sure you want to delete email log ID: ${deleteItem}?`
        }
        confirmFunc={deleteData}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default EmailErrorLogs;

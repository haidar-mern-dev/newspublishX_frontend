import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  fetchMaintenanceManagement,
  deleteMaintenanceManagement,
  runMaintenanceManagementAction,
  reorderMaintenanceManagement,
} from '../../../api/maintenanceManagement';
import { useError } from '../../../contexts/ErrorContext';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';
import AddMaintenanceManagementModal from './maintenanceManagementModal/AddMaintenanceManagementModal';
import ChangeProcessModal from './maintenanceManagementModal/ChangeProcessModal';

const breadCrumbs = [
  { label: "Settings", to: PATHS.ADMIN_PAGE },
  { label: "Maintenance Management", to: PATHS.MAINTENANCE_MANAGEMENT },
];

const MaintenanceManagement = () => {
  const { handleApiError, showSuccess, showError } = useError();
  const [addModal, setAddModal] = useState(false);
  const [processModal, setProcessModal] = useState(false);
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemId, setItemId] = useState(null);
  
  const columns = [
    {
      label: 'Details', key: 'sa_execution_time',
      render: (value) => value?.sa_execution_time || 'N/A'
    },
    {
      label: 'Process', key: 'sa_description',
      render: (value) => value?.sa_description || 'N/A'
    },
    {
      label: 'Date & time', key: 'sa_last_executed', type: 'text',
      render: (value) => value?.sa_last_executed || 'N/A'
    },
  ];

  const fetchMaintenanceManagementData = async () => {
    setLoading(true);
    const response = await fetchMaintenanceManagement(params, handleApiError);
    if (response?.success) {
      setTableData(response.data);
      setPagination(response.pagination);
    } else {
      showError('Failed to fetch maintenance management data');
    }
    setLoading(false);
  };

  const handleDelete = (item) => {
    setItemId(item.sa_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setItemId(null);
  };

  useEffect(() => {
    fetchMaintenanceManagementData();
  }, [params]);

  const handleConfirmDelete = async () => {
    if (!itemId) return;
    
    setLoading(true);
    const response = await deleteMaintenanceManagement(itemId, handleApiError);
    if (response?.success) {
      showSuccess('Maintenance Management action deleted successfully');
      fetchMaintenanceManagementData();
    } else {
      showError('Failed to delete Maintenance Management action');
    }
    setIsDeleteModalOpen(false);
    setItemId(null);
    setLoading(false);
  };

  const handleRunAction = async (id) => {
    setLoading(true);
    const response = await runMaintenanceManagementAction(id, handleApiError);
    if (response?.success) {
      showSuccess(`Maintenance Management action with id ${id} run successfully`);
    } else {
      showError("Failed to run Maintenance Management action");
    }
    fetchMaintenanceManagementData();
    setLoading(false);
  };
  
  const handleReOrder = async (newOrder) => {
    let firstOrderNumber = tableData[0].sa_order;
    const order = newOrder.map((item) => {
      return { id: item.sa_id, order: firstOrderNumber++ };
    });

    const response = await reorderMaintenanceManagement(order, handleApiError);
    if (response?.success) {
      showSuccess("Maintenance Management actions order updated successfully");
    } else {
      fetchMaintenanceManagementData();
      showError("Failed to update Maintenance Management actions order");
    }
  };

  return (
    <>
      <Header title="Maintenance Management" breadcrumbs={breadCrumbs} isBackButton={false} >
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setAddModal(true);
          }}
        >
          Add New
        </CustomButton>
      </Header>
      {loading ? (
        <Box
          sx={{
            position: 'absolute',
            top: 10,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(255, 255, 255, 0.7)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 10,
          }}
        >
          <CircularProgress />
        </Box>
      ) :
        <TableComponent
          columns={columns}
          data={tableData}
          hasAction={true}
          hasCheckbox={false}
          onEdit={() => { }}
          onDelete={handleDelete}
          isEdit={false}
          hostInfo={true}
          isMoveable={true}
          hostInfoFunction={(item) => handleRunAction(item.sa_id)}
          isMaintenance={true}
          isMaintenanceValue={undefined}
          // ^ { value: 1, label: "Change Process" }
          isMaintenanceFunction={(value, item) => {
            setItemId(item.sa_id)
            setProcessModal(true)
          }}
          isMaintenanceList={[{ value: 1, label: "Change Process" }]}
          currentPage={params.page}
          totalPages={pagination?.total_pages}
          onPageChange={(event, page) => {
            event.preventDefault();
            setParams({ ...params, page });
          }}
          itemsPerPage={pagination?.per_page}
          totalItems={pagination?.total_items}
          onRowsReordered={handleReOrder}
        />
      }
      {isDeleteModalOpen &&
        <ConfirmationModal
          open={isDeleteModalOpen}
          handleClose={handleCloseDeleteModal}
          title="Confirm Deletion"
          message={`Are you sure you want to delete Maintenance Management Action with ID: ${itemId}?`}
          confirmFunc={handleConfirmDelete}
          confirmText="Delete"
        />
      }
      {addModal &&
        <AddMaintenanceManagementModal
          isModalOpen={addModal}
          setIsModalOpen={setAddModal}
          fetchData={fetchMaintenanceManagement}
        />
      }
      {processModal &&
        <ChangeProcessModal
          isModalOpen={processModal}
          setIsModalOpen={setProcessModal}
          id={itemId}
        />
      }
    </>

  );
};

export default MaintenanceManagement


import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';

import { toast } from 'sonner';
import {
  fetchDashboardConfiguration,
  deleteDashboardConfiguration,
} from '../../../api/dashboardConfiguration';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';

import AddEditModal from './dashboardConfigurationModals/AddEditModal';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Dashboard Configuration', to: PATHS.API_CONFIGURATION },
];

const DashboardConfiguration = () => {
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemId, setItemId] = useState(null);
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [pagination, setPagination] = useState([]);

  const columns = [
    {
      label: 'Name',
      key: 'dm_name',
      type: 'text',
      render: (value) => value?.dm_name || 'N/A',
    },
    {
      label: 'Category',
      key: 'dm_category',
      type: 'text',
      render: (value) => value?.dm_category || 'N/A',
    },
    {
      label: 'Open',
      key: 'dm_open',
      type: 'text',
      render: (value) => value?.dm_open || 'N/A',
    },
  ];

  const handleDelete = (item) => {
    setItemId(item.dm_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setItemId(null);
  };

  const handleConfirmDelete = async () => {
    if (!itemId) return;
    setLoading(true);
    const res = await deleteDashboardConfiguration(itemId);
    if (res?.success) {
      toast.success('Configuration deleted successfully!');
      fetchData();
    } else {
      toast.error('Failed to delete configuration.');
    }
    setLoading(false);
    setIsDeleteModalOpen(false);
    setItemId(null);
  };

  const fetchData = async () => {
    setLoading(true);
    const response = await fetchDashboardConfiguration(params);
    if (response?.success) {
      setTableData(response?.data);
      setPagination(response?.pagination);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [params])

  return (
    <>
      <Header
        title="Dashboard Configuration"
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
            setItemId(null);
            setAddEditModalOpen(true);
          }}
        >
          Add New
        </CustomButton>
      </Header>
      {loading ?
        <Box
          sx={{
            position: 'absolute',
            top: 0,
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
        </Box> :
        <TableComponent
          columns={columns}
          data={tableData}
          hasAction={true}
          hasCheckbox={false}
          authorIsActiveFunction={() => { }}
          onEdit={(item) => {
            setItemId(item.dm_id);
            setIsEdit(true);
            setAddEditModalOpen(true);
          }}
          onDelete={handleDelete}
          currentPage={params.page}
          totalPages={pagination?.total_pages}
          onPageChange={(event, page) => {
            event.preventDefault();
            setParams({ ...params, page });
          }}
          itemsPerPage={pagination?.per_page}
          totalItems={pagination?.total_items}
        />
      }
      {isDeleteModalOpen &&
        <ConfirmationModal
          open={isDeleteModalOpen}
          handleClose={handleCloseDeleteModal}
          title="Confirm Deletion"
          message={`Are you sure you want to delete Dashboard Configuration with ID: ${itemId}?`}
          confirmFunc={handleConfirmDelete}
          confirmText="Delete"
          isDeleteModal={true}
        />
      }
      {addEditModalOpen &&
        <AddEditModal
          isEdit={isEdit}
          isModalOpen={addEditModalOpen}
          setIsModalOpen={setAddEditModalOpen}
          id={itemId}
          onSave={fetchData}
        />
      }
    </>
  );
};

export default DashboardConfiguration;

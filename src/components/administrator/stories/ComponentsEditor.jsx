

import CircularProgress from '@mui/material/CircularProgress';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { endPoints } from '../../../api/endpoints';
import {
  deleteApiCallSafe,
  getApiCallSafe,
} from '../../../api/methods';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';
import AddEditModal from './components-editor/AddEditModal';

const breadcrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Components Editor', to: PATHS.COMPONENTS_EDITOR },
];

const columns = [
  {
    label: 'Order',
    key: 'cec_order',
    type: 'number',
    render: (value) => value.cec_order,
  },
  {
    label: 'Name',
    key: 'cec_name',
    type: 'text',
    render: (value) => value.cec_name,
  },
  {
    label: 'Secondary Name',
    key: 'cec_secondary_name',
    type: 'text',
    render: (value) => value.cec_secondary_name,
  },
  {
    label: 'Component',
    key: 'cec_component',
    type: 'text',
    render: (value) => value.cec_component,
  },
  {
    label: 'Channel',
    key: 'cec_publication',
    type: 'text',
    render: (value) =>
      Array.isArray(value.cec_publication)
        ? value.cec_publication.map(item => item.PUB_NAME).join(', ')
        : '',
  },
];

const ComponentsEditor = () => {
  const [tableData, setTableData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [item, setItem] = useState(null);
  const [params, setParams] = useState({
    per_page: 50,
    page: 1,
  });
  const [pagination, setPagination] = useState([]);

  const refetchData = async () => {
    setLoading(true);
    const response = await getApiCallSafe(
      endPoints.admin.getComponentsEditor,
      params,
      true
    )
    if (response?.success) {
      setTableData(response?.data);
      setPagination(response?.pagination);
    } else {
      toast.error('Unable to fetch data');
    }
    setLoading(false);
  };

  const handleEdit = (itemID) => {
    setItem(itemID.cec_id);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDelete = (item) => {
    setItem(item.cec_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!item) return;

    const payload = {
      id: item,
    };

    const response = await deleteApiCallSafe(
      endPoints.admin.deleteComponentsEditor,
      payload
    );
    if (!response?.success) {
      toast.error('Unable to delete Components Editor');
      return;
    }
    refetchData();
    toast.success(`Components Editor deleted successfully`);
    setIsDeleteModalOpen(false);
    setItem(null);
  };

  const handleOpenModal = () => {
    setItem(null);
    setIsEditing(false);
    setIsModalOpen(true);
  };

  useEffect(() => {
    refetchData();
  }, [params]);

  return (
    <>
      <Header title="Components Editor" breadcrumbs={breadcrumbs}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={handleOpenModal}
        >
          Add New
        </CustomButton>
      </Header>
      {loading ? (
        <div
          className="loader-container"
          style={{ textAlign: 'center', padding: '20px' }}
        >
          <CircularProgress />
        </div>
      ) : (
        <TableComponent
          columns={columns}
          data={tableData}
          hasAction={true}
          onEdit={handleEdit}
          onDelete={handleDelete}
          hasCheckbox={false}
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
      )}
      {isModalOpen &&
        <AddEditModal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          isEdit={isEditing}
          id={item}
          fetchData={refetchData}
        />
      }

      {isDeleteModalOpen &&
        <ConfirmationModal
          open={isDeleteModalOpen}
          handleClose={handleCloseDeleteModal}
          title="Confirm Deletion"
          message={`Are you sure you want to delete Components Editor with ID: ${item}?`}
          confirmFunc={handleConfirmDelete}
          confirmText="Delete"
          isDeleteModal={true}
        />
      }
    </>
  );
};

export default ComponentsEditor;

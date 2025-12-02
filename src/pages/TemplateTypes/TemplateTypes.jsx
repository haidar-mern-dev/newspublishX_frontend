import { CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import Header from 'components/common/Header';

import { endPoints } from '../../api/endpoints';
import { deleteApiCall, getApiCall } from '../../api/methods';
import AddEditTemplateTypeModal from '../../components/adminPageManagement/AddEditTemplateTypeModal';
import TableComponent from '../../components/common/TableComponent';
import ConfirmationModal from '../../components/popups/Common/ConfirmationModal';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const breadCrumbs = [
  { label: 'Admin', to: PATHS.ADMIN_PAGE },
  { label: 'Template Types', to: PATHS.TEMPLATE_TYPES },
];

const TemplateTypes = () => {
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tableData, setTableData] = useState([]);
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [pagination, setPagination] = useState([]);
  const [editItem, setEditItem] = useState(null);

  const columnsArticle = [
    {
      label: 'Template Type Name',
      key: 'template_type_name',
      type: 'text',
    },
    {
      label: 'Secondary Language Translation',
      key: 'secondary_language',
      type: 'text',
    },
    {
      label: 'Order',
      key: 'tt_order',
      type: 'text',
    },
  ];

  const refetchData = async () => {
    setLoading(true);
    try {
      const { data, pagination } = await getApiCall(
        endPoints.admin.getTemplate,
        params,
        true
      );
      setTableData(data);
      setPagination(pagination);
    } catch (error) {
      console.error('Error fetching table data: API response failed:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refetchData();
  }, [params]);

  const handleDelete = (item) => {
    setDeleteItem(item.id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;
    try {
      await deleteApiCall(endPoints.admin.deleteTemplate, { id: deleteItem });
      await refetchData(params);
      toast.success(`Template deleted with ID: ${deleteItem} successfully`);
    } catch (error) {
      toast.error('Unable to delete Template, something went wrong');
      console.error('Error deleting data:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
  };

  return (
    <>
      <Header
        title="Template Types Management"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <UiComponents.CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setIsEdit(false);
            setEditItem(null);
            setAddEditModalOpen(true);
          }}
        >
          Add New
        </UiComponents.CustomButton>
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
          columns={columnsArticle}
          data={tableData}
          hasAction={true}
          hasCheckbox={false}
          onEdit={(item) => {
            setIsEdit(true);
            setEditItem(item);
            setAddEditModalOpen(true);
          }}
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
        />
      )}
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Template with ID: ${deleteItem}?`}
      />
      <AddEditTemplateTypeModal
        isModalOpen={addEditModalOpen}
        setIsModalOpen={setAddEditModalOpen}
        isEdit={isEdit}
        refetchData={refetchData}
        editItem={editItem}
        setEditItem={setEditItem}
      />
    </>
  );
};

export default TemplateTypes;

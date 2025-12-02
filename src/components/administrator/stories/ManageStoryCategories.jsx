import { CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { endPoints } from '../../../api/endpoints';
import { deleteApiCallSafe, getApiCallSafe } from '../../../api/methods';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';
import ManageStoryCategoriesDrawer from './manage-story-categories/ManageStoryCategoriesDrawer';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Manage Story Categories', to: PATHS.MANAGE_STORY_CATEGORIES },
];

const ManageStoryCategories = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemId, setItemId] = useState(null);
  const [isView, setIsView] = useState(false);
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [pagination, setPagination] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    {
      label: 'Name',
      key: 'ac_value',
      type: 'text',
      render: (value) => value?.ac_value || 'N/A',
    },
    {
      label: 'Secondary Language Translation',
      key: 'ac_info',
      type: 'text',
      render: (value) => value?.ac_info || 'N/A',
    },
    {
      label: 'Text',
      key: 'ac_type ',
      type: 'text',
      render: (value) => value?.ac_type.name || 'N/A',
    },
  ];

  const handleEdit = (item) => {
    setIsEdit(true);
    setIsView(false);
    setItemId(item.ac_id);
    setIsModalOpen(true);
  };

  const handleDelete = (item) => {
    setItemId(item.ac_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setItemId(null);
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getApiCallSafe(
        endPoints.admin.getStoryCategories,
        params,
        true
      );
      if (response?.success) {
        setTableData(response?.data);
        setPagination(response?.pagination);
      } else {
        toast.error('Unable to fetch data');
      }
    } catch (error) {
      console.error('Error fetching story categories:', error);
      toast.error('Unable to fetch data');
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchData();
  }, [params]);

  const handleConfirmDelete = async () => {
    if (!itemId) return;

    const response = await deleteApiCallSafe(
      endPoints.admin.deleteStoryCategories,
      { id: itemId }
    );

    if (response?.success) {
      toast.success('Story Category deleted successfully');
      fetchData();
    } else {
      toast.error('Failed to delete Story Category');
    }
    setIsDeleteModalOpen(false);
    setItemId(null);
  };

  console.log(loading, "3123");
  

  return (
    <>
      <Header title="Manage Story Categories" breadcrumbs={breadCrumbs} isBackButton={false}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setIsEdit(false);
            setIsView(false);
            setItemId(null);
            setIsModalOpen(true);
          }}
        >
          Add New
        </CustomButton>
      </Header>
      <section className="privileges-box">
        {loading ?
          <div
            className="loader-container"
            style={{ textAlign: 'center', padding: '20px' }}
          >
            <CircularProgress />
          </div>
          :
          <TableComponent
            columns={columns}
            data={tableData}
            hasAction={true}
            hasCheckbox={false}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isView={true}
            isViewFunction={(item) => {
              setIsView(true);
              setIsEdit(false);
              setItemId(item.ac_id);
              setIsModalOpen(true);
            }}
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
      </section>
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Ad Type with ID: ${itemId}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
      />
      <ManageStoryCategoriesDrawer
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        isEdit={isEdit}
        isView={isView}
        id={itemId}
        clearId={() => setItemId(null)}
        fetchData={fetchData}
      />
    </>
  );
};

export default ManageStoryCategories;

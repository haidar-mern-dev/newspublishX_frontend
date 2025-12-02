import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { endPoints } from '../../../api/endpoints';
import { deleteApiCallSafe, getApiCallSafe } from '../../../api/methods';
import { useError } from '../../../contexts/ErrorContext';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';
import AddModal from './newsPressRulesModal/AddModal';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'News Press Rules', to: PATHS.NEWS_PRESS_RULES },
];

const NewsPressRules = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [page, setPage] = useState(1);
  const [perPage] = useState(50);
  const [totalPages, setTotalPages] = useState(1);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const { handleApiError } = useError();

  const columns = [
    {
      label: 'Rule Name',
      key: 'np_rule_name',
      render: (value) => value?.np_rule_name || 'N/A',
    },
    {
      label: 'Rule Description',
      key: 'np_description',
      type: 'text',
      render: (value) => {
        return <span
          style={{
            display: 'inline-block',
            width: '400px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {value?.np_description || 'N/A'}
        </span>;
      }
    },
  ];

  const handleDelete = (item) => {
    setDeleteItem(item.np_rule_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;
    setIsDeleting(true);
    const response = await deleteApiCallSafe(
      endPoints.admin.deleteNewsPressRules,
      { id: deleteItem }
    );
    if (response.success) {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
      await fetchData();
      toast.success('News Press Rule deleted with id ' + deleteItem + ' successfully');
    } else {
      toast.error('Failed to delete News Press Rule');
    }
    setIsDeleting(false);
  };

  const fetchData = async () => {
    setLoading(true);
    const response = await getApiCallSafe(
      endPoints.admin.getNewsPressRules,
      { page, per_page: perPage },
      true,
      handleApiError
    );

    if (response.success) {
      setData(response.data);
      setPage(response.pagination.current_page);
      setTotalPages(response.pagination.total_pages);
    } else {
      toast.error('Error fetching News Press Rules');
      setData([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [page]);

  return (
    <>
      <Header title="News Press Rules" breadcrumbs={breadCrumbs} isBackButton={false}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setIsModalOpen(true);
          }}
        >
          Add New
        </CustomButton>
      </Header>
      <Box
        sx={{
          display: 'flex',
          marginTop: '0 -6px 0',
          marginBottom: '10px',
          width: '100%',
          flexWrap: 'wrap',
          background: 'white'
        }}
      >
      </Box>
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
      ) : (
        <TableComponent
          columns={columns}
          data={data}
          hasAction={true}
          hasCheckbox={false}
          onEdit={() => { }}
          isEdit={false}
          onDelete={handleDelete}
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(e, value) => setPage(value)}
        />
      )}
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete News Press Rules with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
        loading={isDeleting}
        disabled={isDeleting}
      />
      <AddModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} fetchData={fetchData} />
    </>
  );
};

export default NewsPressRules;

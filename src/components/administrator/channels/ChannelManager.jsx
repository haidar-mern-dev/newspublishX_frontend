import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner'
import {
  getChannelManager,
  deleteChannelManager,
  updateChannelManagerStatus
} from '../../../api/admin';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';
import AddModal from './channelManagerModal/AddModal';
import DuplicateModal from './channelManagerModal/DuplicateModal';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Channel Manager', to: PATHS.CHANNEL_MANAGER },
];

const ChannelManager = () => {
  const navigate = useNavigate();
  const [actionModalOpen, setActionModalOpen] = useState(false);
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemId, setItemId] = useState(null);
  const [params, setParams] = useState({
    per_page: 100,
    page: 1,
    // preset_id ??
  });
  const [pagination, setPagination] = useState([]);
  const [tableData, setTableData] = useState([]);

  const columns = [
    {
      label: 'Channel ID',
      key: 'PUB_ID',
      type: 'number',
      render: (value) => value?.PUB_ID,
    },
    {
      label: 'Channel',
      key: 'PUB_NAME',
      render: (value) => value?.PUB_NAME || 'N/A',
    },
    {
      label: 'Secondary Language Translation',
      key: 'PUB_INFO',
      type: 'text',
      render: (value) => value?.PUB_INFO || 'N/A',
    },
    {
      label: 'Language',
      key: 'language',
      type: 'text',
      render: (value) => value?.language?.lm_main_type || 'N/A',
    },
    {
      label: 'Channel Type',
      key: 'type',
      render: (value) => value?.type || 'N/A',
    },
  ];

  const handleDelete = (item) => {
    setItemId(item.PUB_ID);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setItemId(null);
  };

  const handleConfirmDelete = async () => {
    if (!itemId) return;

    const response = await deleteChannelManager({ id: itemId });
    if (response?.success) {
      toast.success('Channel Manager deleted successfully');
      fetchData();
    } else {
      toast.error('Failed to delete Channel Manager');
    }
    setIsDeleteModalOpen(false);
    setItemId(null);
  };

  const fetchData = async () => {
    const response = await getChannelManager(params);
    if (response?.success) {
      setTableData(response?.data);
      setPagination(response?.pagination);
    } else {
      toast.error('Unable to fetch data');
    }
  };

  useEffect(() => {
    fetchData();
  }, [params]); // eslint-disable-line react-hooks/exhaustive-deps

  const handlechangestatus = async (item) => {
    const response = await updateChannelManagerStatus({ id: item.PUB_ID, enable: item.pub_is_disabled ? 0 : 1 });
    if (response?.success) {
      toast.success('Channel status updated successfully');
      fetchData();
    } else {
      toast.error('Failed to update channel status');
    }
  };

  return (
    <>
      <Header title="Channel Manager" breadcrumbs={breadCrumbs} isBackButton={false} >
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setAddEditModalOpen(true);
          }}
        >
          Add New
        </CustomButton>
      </Header>
      <section className="privileges-box">
        <TableComponent
          columns={columns}
          data={tableData}
          hasAction={true}
          hasCheckbox={false}
          onEdit={(item) => {
            navigate(`/publication_manager/edit/${item.PUB_ID}`);
          }}
          onDelete={handleDelete}
          isCopy={true}
          isCopyFunction={(item) => {
            setItemId(item.PUB_ID);
            setActionModalOpen(true);
          }}
          isEnableDisable={true}
          isEnableDisableFunction={handlechangestatus}
          actionTooltips={{
            enableDisable: (item) => item?.pub_is_disabled ? 'Enable Channel' : 'Disable Channel'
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
      </section>
      {isDeleteModalOpen &&
        <ConfirmationModal
          open={isDeleteModalOpen}
          handleClose={handleCloseDeleteModal}
          title="Confirm Deletion"
          message={`Are you sure you want to delete Channel with ID: ${itemId}?`}
          confirmFunc={handleConfirmDelete}
          confirmText="Delete"
          isDeleteModal={true}
        />
      }
      {addEditModalOpen &&
        <AddModal
          isModalOpen={addEditModalOpen}
          setIsModalOpen={setAddEditModalOpen}
          fetchData={fetchData}
        />
      }

      {actionModalOpen &&
        <DuplicateModal
          id={itemId}
          isModalOpen={actionModalOpen}
          setIsModalOpen={setActionModalOpen}
          fetchData={fetchData}
        />
      }
    </>
  );
};

export default ChannelManager;

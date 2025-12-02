import { Box, CircularProgress } from '@mui/material';
import { Plus, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { endPoints } from '../../../api/endpoints';
import { deleteApiCall, getApiCall } from '../../../api/methods';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';
import AddEditGroupModal from './groupsModal/AddEditGroupModal';
import DisplayGroupModal from './groupsModal/DisplayGroupModal';
import EditGroupMemberModal from './groupsModal/EditGroupMemberModal';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Groups Management', to: PATHS.GROUP_MANAGEMENT },
];

const GroupsManagement = () => {
  // State management for groups management functionality
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [tableData, setTableData] = useState([]);
  const [pagination, setPagination] = useState([]);
  const [loading, setLoading] = useState(false);
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [isDisplayModal, setDisplayModal] = useState(false);
  const [groupId, setGroupId] = useState(null);
  const [isEditGroupMember, setIsEditGroupMember] = useState(false);

  // Table column definitions for groups display
  const columns = [
    {
      label: 'Group Name',
      key: 'gm_name',
      type: 'text',
      render: (value) => value?.gm_name || 'N/A',
    },
    {
      label: 'Group Info',
      key: 'gm_info',
      type: 'text',
      render: (value) => value?.gm_info || 'N/A',
    },
    {
      label: '',
      key: 'qwe',
      type: 'text',
      render: (value) => {
        return (
          <Users
            size={16}
            onClick={() => {
              setGroupId(value.gm_id);
              setDisplayModal(true);
            }}
          />
        );
      },
    },
  ];

  const handleEditGroupMember = (item) => {
    setGroupId(item?.gm_id);
    setIsEditGroupMember(true);
  };

  const handleDelete = (item) => {
    setDeleteItem(item.gm_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;
    try {
      await deleteApiCall(
        endPoints.admin.deleteGroup,
        { ids: [deleteItem] },
      );
      await fetchTableData(params);
      toast.success(`Group deleted with ID: ${deleteItem} successfully`);
    } catch (error) {
      toast.error('Unable to delete group, something went wrong');
      console.error('Error deleting data:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
  };

  const fetchTableData = async (params) => {
    try {
      setLoading(true);
      const res = await getApiCall(
        endPoints.admin.getGroupManagementList,
        params,
        true
      );
      setTableData(res?.data);
      setPagination(res?.pagination);
    } catch (error) {
      console.log('something went wrong', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTableData(params);
  }, [params]);

  return (
    <>
      <Header
        title="Groups Management"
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
            setEditItem(null);
            setAddEditModalOpen(true);
          }}
        >
          Add New
        </CustomButton>
      </Header>
      {loading ?
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="300px"
        >
          <CircularProgress />
        </Box>
        :
        <TableComponent
          columns={columns}
          data={tableData}
          hasAction={true}
          hasCheckbox={false}
          onEdit={(item) => {
            setEditItem(item);
            setIsEdit(true);
            setAddEditModalOpen(true);
          }}
          onDelete={handleDelete}
          groupAdd={true}
          groupAddFunction={handleEditGroupMember}
          totalPages={pagination?.total_pages}
          onPageChange={(event, page) => {
            event.preventDefault();
            setParams({ ...params, page });
          }}
          currentPage={params.page}
          itemsPerPage={pagination?.per_page}
          totalItems={pagination?.total_items}
        />
      }
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete group management with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <AddEditGroupModal
        isModalOpen={addEditModalOpen}
        setIsModalOpen={setAddEditModalOpen}
        isEdit={isEdit}
        fetchTableData={fetchTableData}
        editItem={editItem}
        setEditItem={setEditItem}
      />
      <DisplayGroupModal
        isModalOpen={isDisplayModal}
        setIsModalOpen={setDisplayModal}
        groupId={groupId}
      />
      <EditGroupMemberModal
        isModalOpen={isEditGroupMember}
        setIsModalOpen={setIsEditGroupMember}
        groupId={groupId}
        setGroupId={setGroupId}
      />
    </>
  );
};

export default GroupsManagement;

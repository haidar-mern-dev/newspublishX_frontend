import { CircularProgress } from '@mui/material';
import 'assets/scss/RoleManagement.scss';
import 'assets/scss/common/TableStyle.scss';
import { SquarePen } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deleteRole, getRolesData } from '../../api/admin';
import DuplicateModal from '../../components/administrator/roles/DuplicateModal';
import RoleFormModal from '../../components/administrator/roles/RoleFormModal';
import Header from '../../components/common/Header';
import TableComponent from '../../components/common/TableComponent';
import CustomButton from '../../components/form/Button';
import ConfirmationModal from '../../components/popups/Common/ConfirmationModal';
import { useError } from '../../contexts/ErrorContext';
import { PATHS } from '../../routes/routePaths';

const RoleManagement = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [roles, setRoles] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDuplicateModalOpen, setIsDuplicateModalOpen] = useState(false);
  const { handleApiError } = useError();
  const [selectedRole, setSelectedRole] = useState(null);
  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 100,
    total_items: 0,
    total_pages: 0,
  });
  const [deleteItem, setDeleteItem] = useState(null);

  const breadcrumbs = [
    { label: 'Administrator', to: PATHS.ADMIN },
    { label: 'Role Management', to: PATHS.ROLE_MANAGEMENT },
  ];
  const tableColumns = [
    { label: 'Name', key: 'Name', type: 'string' },
    { label: 'Description', key: 'Description', type: 'string' },
  ];

  const fetchRoles = useCallback(async () => {
    const params = {
      page: pagination.current_page,
      per_page: pagination.per_page,
    };

    setLoading(true);
    const response = await getRolesData(params, handleApiError);
    if (response?.success) {
      setRoles(response?.data);
      setPagination({
        current_page: response?.pagination?.current_page,
        per_page: response?.pagination?.per_page,
        total_items: response?.pagination?.total_items,
        total_pages: response?.pagination?.total_pages,
      });
    }
    setLoading(false);
  }, [pagination.current_page, pagination.per_page, handleApiError]);

  const handleEdit = (role) => {
    //Sending role data to selection management page
    navigate(PATHS.SELECTION_MANAGEMENT, {
      state: {
        roleId: role.RoleID,
        roleName: role.Name,
        roleDescription: role.Description,
      },
    });
  };

  const handleDelete = (item) => {
    // Don't allow deletion of Administration role
    if (item.RoleID === 1) {
      return;
    }
    setDeleteItem(item.RoleID);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;
    const payload = {
      id: deleteItem,
    };

    try {
      const response = await deleteRole(payload, handleApiError);

      if (response?.success) {
        setIsDeleteModalOpen(false);
        setDeleteItem(null);
        await fetchRoles();
      } else {
        console.error('Error in response:', response.message);
      }
    } catch (error) {
      console.error('Error deleting data:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRole(null);
  };

  useEffect(() => {
    fetchRoles();
  }, [pagination.current_page, fetchRoles]);

  const handlePageChange = (e, page) => {
    setPagination((prev) => ({ ...prev, current_page: page }));
  };

  const handleDuplicate = (item) => {
    setIsDuplicateModalOpen(true);
    setSelectedRole(item);
  };

  const handleCloseDuplicateModal = () => {
    setIsDuplicateModalOpen(false);
    setSelectedRole(null);
  };

  return (
    <>
      <Header title="Role management" breadcrumbs={breadcrumbs}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<SquarePen size={16} />}
          onClick={() => {
            setIsModalOpen(true);
          }}
        >
          Add Role
        </CustomButton>
      </Header>
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <CircularProgress />
        </div>
      ) : (
        <TableComponent
          columns={tableColumns}
          data={roles}
          onEdit={handleEdit}
          hasPagination={true}
          onDelete={handleDelete}
          currentPage={pagination.current_page}
          totalPages={pagination.total_pages}
          onPageChange={handlePageChange}
          isCopy={true}
          isCopyFunction={handleDuplicate}
          isDelete={(item) => item.RoleID !== 1}
        />
      )}
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Delete"
        message={`Are you sure you want to delete role with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <RoleFormModal
        open={isModalOpen}
        handleClose={handleCloseModal}
        onSuccess={fetchRoles}
        editData={selectedRole}
      />

      <DuplicateModal
        open={isDuplicateModalOpen}
        handleClose={handleCloseDuplicateModal}
        onSuccess={fetchRoles}
        editData={selectedRole}
      />
    </>
  );
};

export default RoleManagement;

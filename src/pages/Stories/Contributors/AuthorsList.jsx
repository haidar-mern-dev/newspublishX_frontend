import { Avatar } from '@mui/material';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../../../components/common/Header';
import TableComponent from '../../../components/common/TableComponent';
import ConfirmationModal from '../../../components/popups/Common/ConfirmationModal';
import { CustomButton } from '../../../components/ui';
import { PATHS } from '../../../routes/routePaths';

import AddEditModal from './AuthorListModal/AddEditModal';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Authors List', to: PATHS.AUTHORS_LIST },
];

const AuthorsList = () => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const navigate = useNavigate();

  const columns = [
    {
      label: '',
      key: 'authorImage',
      render: () => {
        return (
          <Avatar
            sx={{ width: 30, height: 30 }}
            alt="Author image"
            src="/static/images/avatar/1.jpg"
          />
        );
      },
    },
    {
      label: 'Author Name',
      key: 'name',
      type: 'text',
      render: (value) => value?.name || 'N/A',
    },
    {
      label: 'Author ID',
      key: 'id',
      type: 'text',
      render: (value) => value?.id || 'N/A',
    },

    {
      label: 'Type',
      key: 'type',
      render: (value) => value?.type || 'N/A',
    },
    {
      label: 'Initials',
      key: 'initials',
      render: (value) => value?.initials || 'N/A',
    },
  ];

  const data = [
    {
      id: 1,
      name: 'Preset 1',
    },
    {
      id: 2,
      name: 'Preset 2',
    },
    {
      id: 3,
      name: 'Preset 3',
    },
    {
      id: 4,
      name: 'Preset 4',
    },
    {
      id: 5,
      name: 'Preset 5',
    },
  ];

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    // const payload = {
    //   ns_id: deleteItem.ns_id,
    // };

    try {
      // const response = await deleteApiCall(
      //   endPoints.admin.deleteNewsBasket,
      //   payload
      // );

      // if (response?.success) {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
      // await refetchData();
      // } else {
      //   console.error('Error in response:', response.message);
      // }
    } catch (error) {
      console.error('Error deleting data:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
  };

  const handleEdit = (item) => {
    setIsEdit(true);
    navigate(PATHS.EDIT_AUTHOR);
    // setIsModalOpen(true);
  };

  const handleDelete = (item) => {
    setDeleteItem(item.id);
    setIsDeleteModalOpen(true);
  };

  return (
    <>
      <Header
        title="Author List"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <CustomButton
          variant="contained"
          color="primary"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setIsEdit(false);
            setIsModalOpen(true);
          }}
        >
          Add New
        </CustomButton>
      </Header>
      <TableComponent
        columns={columns}
        data={data}
        hasAction={true}
        hasCheckbox={false}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isView={true}
        isViewFunction={() => {
          navigate(PATHS.VIEW_AUTHOR);
        }}
      />
      <AddEditModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        isEdit={isEdit}
      />
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete  Authors List with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default AuthorsList;

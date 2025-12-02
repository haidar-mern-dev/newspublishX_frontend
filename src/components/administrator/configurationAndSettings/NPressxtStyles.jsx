import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Npressxt Styles', to: PATHS.NPRESSXT_STYLES },
];

const NPressxtStyles = () => {
  const navigate = useNavigate();

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);

  const columns = [
    {
      label: 'ID',
      key: 'id',
      type: 'text',
      render: (value) => value?.id || 'N/A',
    },
    {
      label: 'Preset Name',
      key: 'name',
      type: 'text',
      render: (value) => value?.name || 'N/A',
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
   navigate(PATHS.NPRESSXT_STYLES_ADD_EDIT.replaceAll(':id?', item.id));
  };

  const handleDelete = (item) => {
    setDeleteItem(item.id);
    setIsDeleteModalOpen(true);
  };

  return (
    <>
      <Header title="Manage NPressXT Styles" breadcrumbs={breadCrumbs} isBackButton={false} />

      <TableComponent
        columns={columns}
        data={data}
        hasAction={true}
        hasCheckbox={false}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Npressxt Styles with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default NPressxtStyles;

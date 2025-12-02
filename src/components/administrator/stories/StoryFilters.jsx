import { Box } from '@mui/material';
import {
  ArrowDownAZ,
  ArrowUpAZ,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import {
  CustomButton,
  CustomIconButton,
} from '../../ui';

import AddEditModal from './StoryFiltersModal/AddEditModal';

const StoryFilters = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [ascending, setAscending] = useState(false);

  // Move selected items back to Inactive List

  const breadCrumbs = [
    { label: 'Settings', to: PATHS.ADMIN_PAGE },
    { label: 'Story Filters', to: PATHS.FILTERS },
  ];

  const columns = [
    {
      label: 'Filter Name',
      key: 'name',
      render: (value) => value?.name || 'N/A',
    },
    {
      label: 'Privilege',
      key: 'privilege',
      render: (value) => value?.privilege || 'N/A',
    },
    {
      label: 'Type',
      key: 'type',
      render: (value) => value?.type || 'N/A',
    },

    {
      label: 'User',
      key: 'user',
      render: (value) => value?.user || 'N/A',
    },
  ];

  const dummyData = [
    {
      name: 'Server 1',
      domain: 'example.com',
      host: 'localhost',
      port: 8080,
    },
    {
      name: 'Server 2',
      domain: 'sub.example.com',
      host: '192.168.1.100',
      port: 8081,
    },
    {
      name: 'Server 3',
      domain: 'test.example.com',
      host: 'server3.example.com',
      port: 8082,
    },
    {
      name: 'Server 4',
      domain: 'dev.example.com',
      host: 'localhost',
      port: 8083,
    },
    {
      name: 'Server 5',
      domain: 'prod.example.com',
      host: 'server5.example.com',
      port: 8084,
    },
  ];

  const handleEdit = (item) => {
    setIsEdit(true);
    setIsModalOpen(true);
  };

  const handleDelete = (item) => {
    setDeleteItem(item.userName);
    setIsDeleteModalOpen(true);
  };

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


  return (
    <>
      <Header
        title="Publish Stories Status"
        breadcrumbs={breadCrumbs}
      >
        <Box sx={{ display: 'flex', gap: 2 }}>
          <CustomButton
            color="primary"
            type="submit"
            onClick={() => setIsModalOpen(true)}
          >
            Add
          </CustomButton>
          {ascending ? <CustomIconButton onClick={() => setAscending(!ascending)} sx={{ marginTop: '5px' }}>
            <ArrowUpAZ color='blue' />
          </CustomIconButton>
            :
            <CustomIconButton onClick={() => setAscending(!ascending)} sx={{ marginTop: '5px' }}>
              <ArrowDownAZ color='blue' />
            </CustomIconButton>
          }
        </Box>
      </Header>
      <TableComponent
        columns={columns}
        data={dummyData}
        hasAction={true}
        hasCheckbox={false}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isKey={true}
        isKeyFunction={() => { navigate(PATHS.MANAGE_FILTER_PRIVILEGES_STORIES) }}
      />
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Story filter with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <AddEditModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        isEdit={isEdit}
      />
    </>
  );
};

export default StoryFilters;

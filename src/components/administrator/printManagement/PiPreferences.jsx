import { Box } from '@mui/material';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomInput, CustomSelect } from '../../ui';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Pi Preferences', to: PATHS.PLUGINS_PREFERENCES },
];

const PiPreferences = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);

  const columns = [
    {
      label: 'Name',
      key: 'name',
      type: 'text',
      render: (value) => value?.name || 'N/A',
    },
    {
      label: 'Url',
      key: 'url',
      type: 'text',
      render: (value) => value?.url || 'N/A',
    },
    
  ];

  const dummyData = [
    {
      name: 'John Doe',
      url: 'https://www.example.com/johndoe'
    },
    {
      name: 'Jane Smith',
      url: 'https://www.example.com/janesmith'
    },
    {
      name: 'Bob Johnson',
      url: 'https://www.example.com/bobjohnson'
    },
    {
      name: 'Alice Brown',
      url: 'https://www.example.com/alicebrown'
    },
    {
      name: 'Mike Davis',
      url: 'https://www.example.com/mikedavis'
    }
  ];

  const handleEdit = (item) => {
    setIsEdit(item);
    navigate(PATHS.PLUGINS_PREFERENCES_EDIT)
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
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
      <Header title="Pi Preferences" breadcrumbs={breadCrumbs} isBackButton={false}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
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
        data={dummyData}
        hasAction={true}
        hasCheckbox={false}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Pi Preference with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
      />
      <ReusableModal
        open={isModalOpen}
        title="Add Pi Preferences"
        handleClose={handleCloseModal}
      >
        <Box
          sx={{
            display: 'flex',
            marginTop: '0 -6px 0 ',
            width: '100%',
            flexWrap: 'wrap',
          }}
        >
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="presetName"
              label="Preset Name"
              name="presetName"
              required={true}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomSelect
              label="Application Type"
              id="applicationType"
              name="applicationType"
              isMultiple={false}
              options={[{ value: 1, label: 'Application Type' }]}
            />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            onClick={() => { }}
          >
            Save
          </CustomButton>
        </Box>
      </ReusableModal>
    </>
  );
};

export default PiPreferences;

import { Box, Button } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import { Plus } from 'lucide-react';
import React, { useState } from 'react';

import { endPoints } from '../../api/endpoints';
import { deleteApiCall, postApiCall, putApiCall } from '../../api/methods';
import Header from '../../components/common/Header';
import ReusableModal from '../../components/common/ReusableModal';
import TableComponent from '../../components/common/TableComponent';
import CustomButton from '../../components/form/Button';
import ConfirmationModal from '../../components/popups/Common/ConfirmationModal';
import { CustomInput, CustomSelect } from '../../components/ui';
import { PATHS } from '../../routes/routePaths';
import { rgbaToHex } from '../../utils/argbToHax';

const breadcrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'News Filters', to: PATHS.NEWS_BASKETS },
];

const dataRows = [
  {
    ns_id: '101',
    ns_name: 'Alice',
    ns_info: 'Admin',
    ns_color: 'Public',
  },
  {
    ns_id: '102',
    ns_name: 'Bob',
    ns_info: 'Editor',
    ns_color: 'Private',
  },
  {
    ns_id: '103',
    ns_name: 'Charlie',
    ns_info: 'Viewer',
    ns_color: 'Restricted',
  },
  {
    ns_id: '104',
    ns_name: 'David',
    ns_info: 'Contributor',
    ns_color: 'Public',
  },
  {
    ns_id: '105',
    ns_name: 'Eve',
    ns_info: 'Moderator',
    ns_color: 'Private',
  },
];

const columns = [
  {
    label: 'value',
    key: 'ns_id',
    type: 'text',
    render: (value) => value.ns_id,
  },
  {
    label: 'Creator',
    key: 'ns_name',
    type: 'text',
    render: (value) => value.ns_name,
  },
  {
    label: 'Access Type',
    key: 'ns_info',
    type: 'text',
    render: (value) => value.ns_info,
  },
  {
    label: 'Type',
    key: 'ns_color',
    type: 'text',
    render: (value) => value.ns_info,
  },
];

const initialFormData = {
  status: '',
  secondaryLanguageTranslation: '',
  order: '',
};

const NewsFilters = () => {
  const [tableData, setTableData] = useState(dataRows);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [color, setColor] = React.useState('#000000');
  const [formData, setFormData] = React.useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [editModal, setEditModal] = useState(false);

  const handleDelete = (item) => {
    const { ns_id } = item;
    setDeleteItem(ns_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    const payload = {
      ns_id: deleteItem.ns_id,
    };

    try {
      const response = await deleteApiCall(
        endPoints.admin.deleteNewsFilters,
        payload
      );

      if (response?.success) {
        setIsDeleteModalOpen(false);
        setDeleteItem(null);
        // await refetchData();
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

  const handleOpenModal = () => {
    setFormData(initialFormData);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleColorChange = (e) => {
    setColor(e.target.value);
  };

  const handleSave = () => {
    const { statusId, status, secondaryLanguageTranslation, order } = formData;
    const payload = {
      ns_info: secondaryLanguageTranslation,
      ns_order: order,
      ns_color: rgbaToHex(color),
    };

    const apiCall = isEditing
      ? putApiCall(endPoints.admin.updateNewsFilters, payload)
      : postApiCall(endPoints.admin.addNewsStatus, payload);

    apiCall
      .then(() => {
        setIsModalOpen(false);
        setIsEditing(false); // Reset the editing flag
        // refetchData();
      })
      .catch((error) => {
        console.error(
          isEditing ? 'Error updating data:' : 'Error saving data:',
          error
        );
      });
  };

  return (
    <>
      <Header title="News Filters" breadcrumbs={breadcrumbs}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={handleOpenModal}
        >
          Add New
        </CustomButton>
      </Header>
      <section className="privileges-box">
        <div className="">
          {loading ? (
            <div
              className="loader-container"
              style={{ textAlign: 'center', padding: '20px' }}
            >
              <CircularProgress />
            </div>
          ) : (
            <TableComponent
              columns={columns}
              data={tableData}
              hasAction={true}
              onEdit={() => {
                setIsEditing(true);
                setIsModalOpen(true);
              }}
              onDelete={handleDelete}
              hasCheckbox={false}
              hasPagination={false}
            />
          )}
        </div>
      </section>
      <ReusableModal
        open={isModalOpen}
        title={isEditing ? 'Edit Filter' : 'Add New Filter'}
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
          {isEditing && (
            <p>This will changed with dynamic form with api integration</p>
          )}
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <CustomInput
              label="Filter Name"
              id="filterName"
              name="filterName"
              value={formData.filterName}
              onChange={handleInputChange}
              fullWidth
              variant="outlined"
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <CustomSelect
              isMultiple={false}
              name="filterType"
              label="Filter Type"
              value={formData.filterType}
              onChange={handleInputChange}
              options={[{ value: 1, label: 'filterType' }]}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <CustomSelect
              isMultiple={false}
              name="accessType"
              label="Access Type"
              value={formData.accessType}
              onChange={handleInputChange}
              options={[{ value: 1, label: 'Access Type' }]}
            />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
          <Button
            variant="contained"
            color="primary"
            size="medium"
            onClick={handleSave}
          >
            Save
          </Button>
        </Box>
      </ReusableModal>
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Status ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default NewsFilters;

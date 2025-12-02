import { Box, Button, InputLabel } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import { Plus } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { getAdStatus, addAdStatus, updateAdStatus, deleteAdStatus } from '../../api/ads';
import Header from '../../components/common/Header';
import ReusableModal from '../../components/common/ReusableModal';
import TableComponent from '../../components/common/TableComponent';
import CustomButton from '../../components/form/Button';
import ColorPicker from '../../components/form/ColorPicker';
import ConfirmationModal from '../../components/popups/Common/ConfirmationModal';
import { CustomInput } from '../../components/ui';
import { PATHS } from '../../routes/routePaths';
import { rgbaToHex } from '../../utils/argbToHax';

const breadcrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Admin', to: PATHS.ADMIN_PAGE },
];

const initialFormData = {
  status: '',
};

const AdStatus = () => {
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );
  const [tableData, setTableData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [color, setColor] = React.useState('#000000');
  const [formData, setFormData] = React.useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const columns = [
    {
      label: 'Status',
      key: 'as_name',
      type: 'text',
      render: (value) => value.as_name,
    },
    {
      label: 'Color',
      key: 'as_color',
      type: 'text',
      render: (value) => {
        return (
          <Box
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent:
                currentLanguage === 'ar' ? 'flex-end' : 'flex-start',
              gap: 2,
            }}
          >
            <div
              style={{
                width: '20px',
                height: '20px',
                backgroundColor: value.as_color,
                marginRight: '10px',
                borderRadius: '25%',
              }}
            ></div>
            <span>{value.as_color}</span>
          </Box>
        );
      },
    },
  ];
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [pagination, setPagination] = useState([]);
  const refetchData = async () => {
    setLoading(true);
    try {
      const response = await getAdStatus(params);
      if (response.success) {
        setTableData(response.data);
        setPagination(response.pagination);
      }
    } catch (error) {
      console.error('Error fetching table data: API response failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setFormData({
      statusId: item.as_id || '',
      status: item.as_name || '',
    });
    setColor(item.as_color || '#000000');
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDelete = (item) => {
    setDeleteItem(item);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    try {
      const response = await deleteAdStatus({ as_id: deleteItem.as_id });

      if (response?.success) {
        setIsDeleteModalOpen(false);
        setDeleteItem(null);
        await refetchData();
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

  const handleSave = async () => {
    const { statusId, status } = formData;
    const payload = {
      as_id: statusId,
      as_name: status,
      as_color: rgbaToHex(color),
    };

    try {
      if (isEditing) {
        await updateAdStatus(payload);
      } else {
        await addAdStatus(payload);
      }
      setIsModalOpen(false);
      setIsEditing(false);
      await refetchData();
    } catch (error) {
      console.error(
        isEditing ? 'Error updating data:' : 'Error saving data:',
        error
      );
    }
  };

  useEffect(() => {
    refetchData();
  }, [params]);

  const LabelStyle = {
    marginRight: 2,
    marginBottom: '4px',
  };

  return (
    <>
      <Header title="Ads Status" breadcrumbs={breadcrumbs}>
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
        <div className="add-status-table">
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
              onEdit={handleEdit}
              onDelete={handleDelete}
              hasCheckbox={false}
              hasPagination={true}
              currentPage={params.page}
              totalPages={pagination?.total_pages}
              onPageChange={(event, page) => {
                event.preventDefault();
                setParams({ ...params, page });
              }}
              itemsPerPage={pagination?.per_page}
              totalItems={pagination?.total_items}
            />
          )}
        </div>
      </section>
      <ReusableModal
        open={isModalOpen}
        title={isEditing ? 'Edit Ads Status' : 'Add New Ads Status'}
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
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <InputLabel htmlFor="Status" sx={LabelStyle}>
              Status
            </InputLabel>
            <CustomInput
              id="status"
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              fullWidth
              variant="outlined"
            />
          </Box>

          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <ColorPicker
              label="Select Color*"
              name="color"
              value={color}
              onChange={handleColorChange}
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
        message={`Are you sure you want to delete Status ID: ${deleteItem?.as_id}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default AdStatus;

import { Box, Button, InputLabel } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import { Plus } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import { getTaskStatus, addTaskStatus, updateTaskStatus, deleteTaskStatus } from '../../api/events';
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

const columns = [
  {
    label: 'Status',
    key: 'ts_name',
    type: 'text',
    render: (value) => value.ts_name,
  },
  {
    label: 'Secondary Language Translation',
    key: 'ts_info',
    type: 'text',
    render: (value) => value.ts_info,
  },
  {
    label: 'Color',
    key: 'ts_color',
    type: 'customHtml',
    render: (value) => {
      return (
        <Box style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '20px',
              height: '20px',
              backgroundColor: value.ts_color,
              borderRadius: '25%',
            }}
          ></div>
          <span>{value.ts_color}</span>
        </Box>
      );
    },
  },
  {
    label: 'Order',
    key: 'ts_order',
    type: 'text',
    render: (value) => value.ts_order,
  },
];

const initialFormData = {
  statusId: '',
  status: '',
  secondaryLanguageTranslation: '',
  nextStatus: '',
  order: '',
};

const EventStatus = () => {
  const [tableData, setTableData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [color, setColor] = React.useState('#000000');
  const [formData, setFormData] = React.useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [params, setParams] = useState({
    per_page: 50,
    page: 1,
  });
  const [pagination, setPagination] = useState([]);

  const refetchData = async () => {
    setLoading(true);
    try {
      const response = await getTaskStatus(params);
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
      statusId: item.ts_id || '',
      status: item.ts_name || '',
      secondaryLanguageTranslation: item.ts_info || '',
      order: item.ts_order || '',
    });
    setColor(item.ts_color || '#000000');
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
      const response = await deleteTaskStatus({ ts_id: deleteItem.ts_id });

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
    const { statusId, status, secondaryLanguageTranslation, order } = formData;
    const payload = {
      ts_id: statusId,
      ts_name: status,
      ts_info: secondaryLanguageTranslation,
      ts_order: order,
      ts_color: rgbaToHex(color),
    };

    try {
      if (isEditing) {
        await updateTaskStatus(payload);
      } else {
        await addTaskStatus(payload);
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
      <Header title="Task Status" breadcrumbs={breadcrumbs}>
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
        title={isEditing ? 'Edit Task Status' : 'Add New Task Status'}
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
            <InputLabel htmlFor="secondaryLanguageTranslation" sx={LabelStyle}>
              Secondary Language Translation
            </InputLabel>
            <CustomInput
              id="secondaryLanguageTranslation"
              name="secondaryLanguageTranslation"
              value={formData.secondaryLanguageTranslation}
              onChange={handleInputChange}
              fullWidth
              variant="outlined"
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <InputLabel htmlFor="order" sx={LabelStyle}>
              Order
            </InputLabel>
            {
              <CustomInput
                id="order"
                name="order"
                value={formData.order}
                onChange={handleInputChange}
                fullWidth
                variant="outlined"
              />
            }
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
        message={`Are you sure you want to delete Status ID: ${deleteItem?.ts_id}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default EventStatus;

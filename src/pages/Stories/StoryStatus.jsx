import { Box, Button, InputLabel } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import { Plus } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import {
  getStoryStatusList,
  getStoryStatusOptions,
  createStoryStatus,
  updateStoryStatus,
  deleteStoryStatus,
} from '../../api/storyStatus';
import Header from '../../components/common/Header';
import ReusableModal from '../../components/common/ReusableModal';
import TableComponent from '../../components/common/TableComponent';
import CustomButton from '../../components/form/Button';
import ColorPicker from '../../components/form/ColorPicker';
import SelectMenu from '../../components/form/SelectMenu';
import ConfirmationModal from '../../components/popups/Common/ConfirmationModal';
import { CustomInput } from '../../components/ui';
import { useError } from '../../contexts/ErrorContext';
import { PATHS } from '../../routes/routePaths';
import { rgbaToHex } from '../../utils/argbToHax';

const breadcrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Admin', to: PATHS.ADMIN_PAGE },
];

const columns = [
  {
    label: 'Status ID',
    key: 'STA_ID',
    type: 'text',
    render: (value) => value.STA_ID,
  },
  {
    label: 'Status',
    key: 'STA_NAME',
    type: 'text',
    render: (value) => value.STA_NAME,
  },
  {
    label: 'Secondary Language Translation',
    key: 'STA_INFO',
    type: 'text',
    render: (value) => value.STA_INFO,
  },
  {
    label: 'Next Status',
    key: 'STA_NEXT_STATUS',
    type: 'text',
    render: (value) => value.STA_NEXT_STATUS,
  },
  {
    label: 'Color',
    key: 'STA_COLOR',
    type: 'customHtml',
    render: (value) => {
      return (
        <Box style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '20px',
              height: '20px',
              backgroundColor: value.STA_COLOR,
              borderRadius: '25%',
            }}
          ></div>
          <span>{value.STA_COLOR}</span>
        </Box>
      );
    },
  },
  {
    label: 'Order',
    key: 'STA_ORDER',
    type: 'text',
    render: (value) => value.STA_ORDER,
  },
];

const initialFormData = {
  statusId: '',
  status: '',
  secondaryLanguageTranslation: '',
  nextStatus: '',
  order: '',
};

const StoryStatus = () => {
  const [tableData, setTableData] = useState([]);
  const [nextStatusOptions, setNextStatusOptions] = useState([]);
  const [nextStatus, setNextStatus] = useState('');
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
  const {handleApiError} = useError();

  const refetchData = async () => {
    setLoading(true);
    try {
      const response = await getStoryStatusList(params, handleApiError);
      
      if (response?.success) {
        // Create ID to name mapping for next status display
        const idToNameMap = {};
        response.data.forEach((item) => {
          idToNameMap[item.STA_ID] = item.STA_NAME;
        });
        
        // Update table data with mapped next status names
        const updatedData = response.data.map((item) => ({
          ...item,
          STA_NEXT_STATUS:
            idToNameMap[item.STA_NEXT_STATUS] || item.STA_NEXT_STATUS,
        }));
        
        setTableData(updatedData);
        setPagination(response.pagination);
      } else {
        console.error('Error fetching table data: API response failed');
        setTableData([]);
        setPagination([]);
      }
    } catch (error) {
      console.error('Error fetching table data:', error);
      setTableData([]);
      setPagination([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchNextStatusOptions = async () => {
    try {
      const response = await getStoryStatusOptions(handleApiError);
      
      if (response?.success) {
        setNextStatusOptions(response.data || []);
      } else {
        console.error('Error fetching next status options: API response failed');
        setNextStatusOptions([]);
      }
    } catch (error) {
      console.error('Error fetching next status options:', error);
      setNextStatusOptions([]);
    }
  };

  const handleEdit = (item) => {
    const nextStatusId =
      nextStatusOptions.find(
        (option) => option.STA_NAME === item.STA_NEXT_STATUS
      )?.STA_ID || '';

    setFormData({
      statusId: item.STA_ID || '',
      status: item.STA_NAME || '',
      secondaryLanguageTranslation: item.STA_INFO || '',
      nextStatus: nextStatusId || '',
      order: item.STA_ORDER || '',
    });
    setColor(item.STA_COLOR || '#000000');
    setNextStatus({
      label: item.STA_NEXT_STATUS || '',
      value: nextStatusId || '',
    });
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

    const payload = {
      STA_ID: deleteItem.STA_ID,
    };

    try {
      const response = await deleteStoryStatus(payload, handleApiError);

      if (response?.success) {
        setIsDeleteModalOpen(false);
        setDeleteItem(null);
        await refetchData();
      } else {
        console.error('Error deleting story status:', response?.message || 'Unknown error');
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
    setNextStatus('');
    setColor('#000000');
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
    setFormData(initialFormData);
    setNextStatus('');
    setColor('#000000');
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
      STA_ID: statusId,
      STA_NAME: status,
      STA_INFO: secondaryLanguageTranslation,
      STA_NEXT_STATUS: nextStatus.value || null,
      STA_ORDER: order,
      STA_COLOR: rgbaToHex(color),
    };

    try {
      const response = isEditing
        ? await updateStoryStatus(payload, handleApiError)
        : await createStoryStatus(payload, handleApiError);

      if (response?.success) {
        setIsModalOpen(false);
        setIsEditing(false);
        await refetchData();
      } else {
        console.error(
          isEditing ? 'Error updating story status:' : 'Error creating story status:',
          response?.message || 'Unknown error'
        );
      }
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

  useEffect(() => {
    fetchNextStatusOptions();
  }, []);

  const LabelStyle = {
    marginRight: 2,
    marginBottom: '4px',
  };

  return (
    <>
      <Header title="Story Status" breadcrumbs={breadcrumbs}>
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
        title={isEditing ? 'Edit Story Status' : 'Add New Story Status'}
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
            <InputLabel htmlFor="statusId" sx={LabelStyle}>
              Status ID
            </InputLabel>
            <CustomInput
              id="statusId"
              name="statusId"
              value={formData.statusId}
              onChange={handleInputChange}
              fullWidth
              variant="outlined"
            />
          </Box>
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
            <SelectMenu
              label="Next Status"
              value={nextStatus}
              options={nextStatusOptions.map((option) => ({
                label: option.STA_NAME,
                value: option.STA_ID,
              }))}
              minWidth={200}
              onChange={(e) => setNextStatus(e.target.value)}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <InputLabel htmlFor="order" sx={LabelStyle}>
              Order
            </InputLabel>
            <CustomInput
              id="order"
              name="order"
              value={formData.order}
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
        message={`Are you sure you want to delete Status ID: ${deleteItem?.STA_ID}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
      />
    </>
  );
};

export default StoryStatus;

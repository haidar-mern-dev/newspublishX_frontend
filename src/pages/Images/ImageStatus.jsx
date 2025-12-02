import { Box, Button, InputLabel } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import { Plus } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner';
import { endPoints } from '../../api/endpoints';
import {
  getImageStatus,
  addImageStatus,
  updateImageStatus,
  deleteImageStatus,
} from '../../api/images';
import { getApiCallSafe } from '../../api/methods';
import Header from '../../components/common/Header';
import ReusableModal from '../../components/common/ReusableModal';
import TableComponent from '../../components/common/TableComponent';
import CustomButton from '../../components/form/Button';
import ColorPicker from '../../components/form/ColorPicker';
import SelectMenu from '../../components/form/SelectMenu';
import ConfirmationModal from '../../components/popups/Common/ConfirmationModal';
import { CustomInput } from '../../components/ui';
import { PATHS } from '../../routes/routePaths';
import { setDropdownImageStatusList } from '../../store/actions/dropdownActions';
import { rgbaToHex } from '../../utils/argbToHax';

const breadcrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Admin', to: PATHS.ADMIN_PAGE },
];

const columns = [
  {
    label: 'Status ID',
    key: 'IMG_STA_ID',
    type: 'text',
    render: (value) => value.IMG_STA_ID,
  },
  {
    label: 'Status',
    key: 'IMG_STA_NAME',
    type: 'text',
    render: (value) => value.IMG_STA_NAME,
  },
  {
    label: 'Secondary Language Translation',
    key: 'IMG_STA_INFO',
    type: 'text',
    render: (value) => value.IMG_STA_INFO,
  },
  {
    label: 'Next Status',
    key: 'IMG_NXT_STA',
    type: 'text',
    render: (value) => value.IMG_NXT_STA,
  },
  {
    label: 'Color',
    key: 'IMG_STA_COLOR',
    type: 'customHtml',
    render: (value) => {
      return (
        <Box style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '20px',
              height: '20px',
              backgroundColor: value.IMG_STA_COLOR,
              borderRadius: '25%',
            }}
          ></div>
          <span>{value.IMG_STA_COLOR}</span>
        </Box>
      );
    },
  },
  {
    label: 'Order',
    key: 'IMG_STA_ORDER',
    type: 'text',
    render: (value) => value.IMG_STA_ORDER,
  },
];

const initialFormData = {
  statusId: '',
  status: '',
  secondaryLanguageTranslation: '',
  nextStatus: '',
  order: '',
};

const ImageStatus = () => {
  const dispatch = useDispatch();
  const { imageStatus = [] } = useSelector((state) => state.dropdown.dropdownData);
  const [tableData, setTableData] = useState([]);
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
  const [errors, setErrors] = useState({
    status: '',
    secondaryLanguageTranslation: '',
    nextStatus: '',
    order: '',
  });

  const refetchData = async () => {
    setLoading(true);
    try {
      const response = await getImageStatus(params);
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
    const nextStatusId =
      imageStatus.find(
        (option) => option.IMG_STA_ID === item.IMG_NXT_STA
      ) || '';

    setFormData({
      statusId: item.IMG_STA_ID || '',
      status: item.IMG_STA_NAME || '',
      secondaryLanguageTranslation: item.IMG_STA_INFO || '',
      nextStatus: nextStatusId ? { label: nextStatusId.IMG_STA_NAME, value: nextStatusId.IMG_STA_ID } : '',
      order: item.IMG_STA_ORDER || '',
    });
    setColor(item.IMG_STA_COLOR || '#000000');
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
      const response = await deleteImageStatus({ IMG_STA_ID: deleteItem.IMG_STA_ID });

      if (response?.success) {
        setIsDeleteModalOpen(false);
        setDeleteItem(null);
        await refetchData();
        toast.success('Status deleted successfully');
      } else {
        toast.error(response.message);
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
    setNextStatus('');
    setErrors({
      status: '',
      secondaryLanguageTranslation: '',
      nextStatus: '',
      order: '',
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
    setErrors({
      status: '',
      secondaryLanguageTranslation: '',
      nextStatus: '',
      order: '',
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const handleColorChange = (e) => {
    setColor(e.target.value);
  };

  const handleSave = async () => {
    const { statusId, status, secondaryLanguageTranslation, order } = formData;
    
    // Validation
    const newErrors = {
      status: '',
      secondaryLanguageTranslation: '',
      nextStatus: '',
      order: '',
    };
    
    let hasError = false;
    
    if (!status || status.trim() === '') {
      newErrors.status = 'This field is required';
      hasError = true;
    }
    
    if (!secondaryLanguageTranslation || secondaryLanguageTranslation.trim() === '') {
      newErrors.secondaryLanguageTranslation = 'This field is required';
      hasError = true;
    }
    
    if (!nextStatus || nextStatus === '') {
      newErrors.nextStatus = 'This field is required';
      hasError = true;
    }
    
    if (!order || order.toString().trim() === '') {
      newErrors.order = 'This field is required';
      hasError = true;
    }
    
    setErrors(newErrors);
    
    if (hasError) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    const payload = {
      IMG_STA_ID: statusId,
      IMG_STA_NAME: status,
      IMG_STA_INFO: secondaryLanguageTranslation,
      IMG_NXT_STA: nextStatus?.value || null,
      IMG_STA_ORDER: order,
      IMG_STA_COLOR: rgbaToHex(color),
    };

    try {
      let response = null;
      if (isEditing) {
        response = await updateImageStatus(payload);
      } else {
        response = await addImageStatus(payload);
      }
      if (response?.success) {
        setIsModalOpen(false);
        setIsEditing(false);
        await refetchData();
        toast.success('Status saved successfully');
      } else {
        toast.error(response.message);
        console.error('Error in response:', response.message);
      }
    } catch (error) {
      console.error(
        isEditing ? 'Error updating data:' : 'Error saving data:',
        error
      );
    }
  };

  const fetchImageStatus = async () => {
    const res = await getApiCallSafe(endPoints.admin.getImageStatusList);
    if (res.success)
      dispatch(setDropdownImageStatusList(res.data));
    else
      toast.error('Something went wrong while fetching article status');
  };

  useEffect(() => {
    if (imageStatus.length === 0) {
      fetchImageStatus();
    }
  }, []);

  useEffect(() => {
    refetchData();
  }, [params]);

  const LabelStyle = {
    marginRight: 2,
    marginBottom: '4px',
  };

  return (
    <>
      <Header title="Image Status" breadcrumbs={breadcrumbs}>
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
        title={isEditing ? 'Edit Image Status' : 'Add New Image Status'}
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
              Status*
            </InputLabel>
            <CustomInput
              id="status"
              name="status"
              required={true}
              value={formData.status}
              onChange={handleInputChange}
              fullWidth
              variant="outlined"
              error={!!errors.status}
              helperText={errors.status}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <InputLabel htmlFor="secondaryLanguageTranslation" sx={LabelStyle}>
              Secondary Language Translation*
            </InputLabel>
            <CustomInput
              id="secondaryLanguageTranslation"
              name="secondaryLanguageTranslation"
              required
              value={formData.secondaryLanguageTranslation}
              onChange={handleInputChange}
              fullWidth
              variant="outlined"
              error={!!errors.secondaryLanguageTranslation}
              helperText={errors.secondaryLanguageTranslation}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <SelectMenu
              label="Next Status*"
              value={nextStatus}
              options={imageStatus.map((option) => ({
                label: option.IMG_STA_NAME,
                value: option.IMG_STA_ID,
              }))}
              minWidth={200}
              onChange={(e) => {
                setNextStatus(e.target.value);
                if (errors.nextStatus) {
                  setErrors({ ...errors, nextStatus: '' });
                }
              }}
              error={!!errors.nextStatus}
              helperText={errors.nextStatus}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <InputLabel htmlFor="order" sx={LabelStyle}>
              Order*
            </InputLabel>
            <CustomInput
              id="order"
              name="order"
              required={true}
              value={formData.order}
              onChange={handleInputChange}
              fullWidth
              variant="outlined"
              error={!!errors.order}
              helperText={errors.order}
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
        message={`Are you sure you want to delete Status ID: ${deleteItem?.IMG_STA_ID}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default ImageStatus;

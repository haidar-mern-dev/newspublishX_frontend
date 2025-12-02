import { Box, Button, InputLabel } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import { Plus } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { endPoints } from '../../api/endpoints';
import {
  getApiCall,
  postApiCall,
  deleteApiCall,
  putApiCall,
} from '../../api/methods';
import { PATHS } from '../../routes/routePaths';
import { rgbaToHex } from '../../utils/argbToHax';
import Header from '../common/Header';
import ReusableModal from '../common/ReusableModal';
import TableComponent from '../common/TableComponent';
import CustomButton from '../form/Button';
import ColorPicker from '../form/ColorPicker';
import ConfirmationModal from '../popups/Common/ConfirmationModal';
import { CustomInput } from '../ui';

const breadcrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Admin', to: PATHS.ADMIN_PAGE },
];

const columns = [
  {
    label: 'Page Status',
    key: 'pagestatus_name',
    type: 'text',
    render: (value) => value.pagestatus_name,
  },
  {
    label: 'Secondary Language',
    key: 'pagestatus_info',
    type: 'text',
    render: (value) => value.pagestatus_info,
  },
  {
    label: 'Page Status Color',
    key: 'pagestatus_color',
    type: 'customHtml',
    render: (value) => {
      return (
        <Box style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '20px',
              height: '20px',
              backgroundColor: value.pagestatus_color,
              borderRadius: '25%',
            }}
          ></div>
          <span>{value.pagestatus_color}</span>
        </Box>
      );
    },
  },
  {
    label: 'Order',
    key: 'pagestatus_order',
    type: 'text',
    render: (value) => value.pagestatus_order,
  },
];

const initialFormData = {
  statusId: '',
  status: '',
  secondaryLanguageTranslation: '',
  nextStatus: '',
  order: '',
};

const PageStatus = () => {
  const [tableData, setTableData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [color, setColor] = React.useState('#000000');
  const [formData, setFormData] = React.useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [pagination, setPagination] = useState([]);

  const refetchData = async () => {
    setLoading(true);
    try {
      const { data, pagination } = await getApiCall(
        endPoints.admin.getPageStatus,
        params,
        true
      );
      setTableData(data);
      setPagination(pagination);
    } catch (error) {
      console.error('Error fetching table data: API response failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setFormData({
      statusId: item.pagestatus_id || '',
      status: item.pagestatus_name || '',
      secondaryLanguageTranslation: item.pagestatus_info || '',
      order: item.pagestatus_order || '',
    });
    setColor(item.pagestatus_color || '#000000');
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
      pagestatus_id: deleteItem.pagestatus_id,
    };

    try {
      const response = await deleteApiCall(
        endPoints.admin.deletePageStatus,
        payload
      );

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

  const handleSave = () => {
    const { statusId, status, secondaryLanguageTranslation, order } = formData;
    const payload = {
      pagestatus_id: statusId,
      pagestatus_name: status,
      pagestatus_info: secondaryLanguageTranslation,
      pagestatus_order: order,
      pagestatus_color: rgbaToHex(color),
    };

    const apiCall = isEditing
      ? putApiCall(endPoints.admin.updatePageStatus, payload)
      : postApiCall(endPoints.admin.addPageStatus, payload);

    apiCall
      .then(() => {
        setIsModalOpen(false);
        setIsEditing(false); // Reset the editing flag
        refetchData();
      })
      .catch((error) => {
        console.error(
          isEditing ? 'Error updating data:' : 'Error saving data:',
          error
        );
      });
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
      <Header title="Page Status" breadcrumbs={breadcrumbs}>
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
        title={isEditing ? 'Edit Page Status' : 'Add New Page Status'}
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
              Page Status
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
              Secondary Language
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
        message={`Are you sure you want to delete Status ID: ${deleteItem?.pagestatus_id}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default PageStatus;

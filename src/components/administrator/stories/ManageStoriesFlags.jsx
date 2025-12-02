import { Box, Button } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import * as sonner from 'sonner';

import { endPoints } from '../../../api/endpoints';
import {
  deleteApiCall,
  getApiCall,
  postApiCall,
  putApiCall,
} from '../../../api/methods';
import { PATHS } from '../../../routes/routePaths';
import { rgbaToHex } from '../../../utils/argbToHax';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ColorPicker from '../../form/ColorPicker';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomInput } from '../../ui';


const breadcrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Manage Story Flags', to: PATHS.MANAGE_STORY_FLAGS },
];

const columns = [
  {
    label: 'Flag ID',
    key: 'af_id',
    type: 'text',
    render: (value) => value.af_id,
  },
  {
    label: 'Name',
    key: 'af_value',
    type: 'text',
    render: (value) => value.af_value,
  },
  {
    label: 'Secondary Language Translation',
    key: 'af_info',
    type: 'text',
    render: (value) => value.af_info,
  },
  {
    label: 'Color',
    key: 'af_color',
    type: 'customHtml',
    render: (value) => {
      return (
        <Box style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '20px',
              height: '20px',
              backgroundColor: value.af_color,
              borderRadius: '25%',
            }}
          ></div>
          <span>{value.af_color}</span>
        </Box>
      );
    },
  },
  {
    label: 'Order',
    key: 'af_order',
    type: 'text',
    render: (value) => value.af_order,
  },
];

const initialFormData = {
  id: '',
  name: '',
  secondaryLanguageTranslation: '',
  order: '',
};

const ManageStoriesFlags = () => {
  const [tableData, setTableData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [color, setColor] = useState('#000000');
  const [formData, setFormData] = useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [params, setParams] = useState({
    per_page: 30,
    page: 1,
  });
  const [pagination, setPagination] = useState([]);

  const refetchData = async () => {
    setLoading(true);
    try {
      const { data, pagination } = await getApiCall(
        endPoints.admin.getManageStoryFlag,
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
      id: item.af_id || '',
      name: item.af_value || '',
      secondaryLanguageTranslation: item.af_info || '',
      order: item.af_order || '',
    });
    setColor(item.af_color || '#000000');
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDelete = (item) => {
    setDeleteItem(item.af_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    const payload = {
      id: deleteItem,
    };

    try {
      await deleteApiCall(
        endPoints.admin.deleteManageStoryFlag,
        payload
      );
      refetchData();
      sonner.toast.success(`Manage Story Flag deleted successfully`);
    } catch (error) {
      console.error('Error deleting data:', error);
      sonner.toast.error(`Unable to delete Manage Story Flag`);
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
    setFormData(initialFormData);
    setColor('#000000');
    setIsModalOpen(false);
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleColorChange = (e) => {
    setColor(e.target.value);
  };

  const handleSave = async () => {
    setLoading(true);
    const { name, secondaryLanguageTranslation, order } = formData;
    
    if (!name || !secondaryLanguageTranslation || !order) {
      sonner.toast.error('Please fill in all required fields');
      setLoading(false);
      return;
    }

    const payload = {
      value: name,
      info: secondaryLanguageTranslation,
      order: order,
      color: rgbaToHex(color),
    };

    try {
      if (!isEditing) {
        await postApiCall(endPoints.admin.addManageStoryFlag, payload);
        setParams({
          per_page: 10,
          page: 1,
        });
        sonner.toast.success('Added new Manage Story Flag');
      } else {
        await putApiCall(endPoints.admin.updateManageStoryFlag, { ...payload, id: formData.id });
        refetchData();
        sonner.toast.success('Updated Manage Story Flag');
        setIsEditing(false);
      }
      handleCloseModal();
    } catch (error) {
      console.error('Error saving data:', error);
      sonner.toast.error(`Unable to ${isEditing ? 'update' : 'add'} Manage Story Flag`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refetchData();
  }, [params]);

  // const LabelStyle = {
  //   marginRight: 2,
  //   marginBottom: '4px',
  // };

  return (
    <>
      <Header title="Manage Story Flags" breadcrumbs={breadcrumbs}>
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
        title={
          isEditing ? 'Edit Manage Story Flag' : 'Add New Manage Story Flag'
        }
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
            <CustomInput
              label="Name"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              fullWidth
              required={true}
              variant="outlined"
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <CustomInput
              label="Secondary Language Translation"
              id="secondaryLanguageTranslation"
              name="secondaryLanguageTranslation"
              value={formData.secondaryLanguageTranslation}
              onChange={handleInputChange}
              required={true}
              fullWidth
              variant="outlined"
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <CustomInput
              label="Order"
              id="order"
              name="order"
              type="number"
              required={true}
              value={formData.order}
              onChange={handleInputChange}
              fullWidth
              variant="outlined"
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <ColorPicker
              label="Color"
              name="color"
              required={true}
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
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : 'Save'}
          </Button>
        </Box>
      </ReusableModal>
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Manage Story Flag with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default ManageStoriesFlags;

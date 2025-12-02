import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import { useState, useEffect } from 'react';

import { toast } from 'sonner';
import {
  getSocialMediaPlatformSizes,
  getSocialMediaPlatformSizesById,
  addSocialMediaPlatformSizes,
  updateSocialMediaPlatformSizes,
  deleteSocialMediaPlatformSizes,
} from '../../../api/admin';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';
import SocialMediaPlatformSizesForm from './SocialMediaPlatformSizesForm';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Social Media Platform Sizes', to: PATHS.AD_HOST },
];

const SocialMediaPlatformSizes = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    current_page: 1,
    total_pages: 1,
    per_page: 10,
    total_items: 0
  });

  const columns = [
    {
      label: 'ID',
      key: 'smps_id',
      render: (value) => value?.smps_id || 'N/A',
    },
    {
      label: 'Name',
      key: 'smps_name',
      type: 'text',
      render: (value) => value?.smps_name || 'N/A',
    },
    {
      label: 'Width',
      key: 'smps_width',
      render: (value) => value?.smps_width || 'N/A',
    },
    {
      label: 'Height',
      key: 'smps_height',
      render: (value) => value?.smps_height || 'N/A',
    },
  ];

  // Fetch data on component mount
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async (page = 1) => {
    setLoading(true);
    const params = { page, per_page: 10 };

    const response = await getSocialMediaPlatformSizes(params);
    if (response?.success) {
      if (response?.data) setData(response.data);
      if (response?.pagination) setPagination(response.pagination);
    }
    setLoading(false);
  };

  const handlePageChange = (page) => {
    setPagination(prev => ({ ...prev, current_page: page }));
    fetchData(page);
  };

  const handleEdit = async (item) => {
    setIsEdit(true);
    setFormLoading(true);

    // Fetch detailed data for edit
    const response = await getSocialMediaPlatformSizesById({ id: item.smps_id });
    const detailedData = response?.success ? response.data : null;
    setCurrentItem(detailedData || item);
    setFormLoading(false);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEdit(false);
    setCurrentItem(null);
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

    const response = await deleteSocialMediaPlatformSizes({ id: deleteItem.smps_id });
    if (response?.success) {
      await fetchData(pagination.current_page);
      toast.success('Size deleted successfully');
    } else {
      console.error('Error deleting item:', response?.message);
    }

    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleSave = async (payload) => {
    setFormLoading(true);

    let response;
    if (isEdit && currentItem) {
      response = await updateSocialMediaPlatformSizes({
        id: currentItem.smps_id,
        ...payload
      });
    } else {
      response = await addSocialMediaPlatformSizes(payload);
    }

    if (response?.success) {
      handleCloseModal();
      await fetchData(pagination.current_page);
    } else {
      console.error('Error saving data:', response?.message);
    }

    setFormLoading(false);
  };

  return (
    <>
      <Header title="Social Media Platform Sizes" breadcrumbs={breadCrumbs} isBackButton={false}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setIsEdit(false);
            setCurrentItem(null);
            setIsModalOpen(true);
          }}
        >
          Add New
        </CustomButton>
      </Header>
      {loading ?
        <Box
          className="loader-container"
          style={{ textAlign: 'center', padding: '20px' }}
        >
          <CircularProgress />
        </Box>
        :
        <TableComponent
          columns={columns}
          data={data}
          hasAction={true}
          hasCheckbox={false}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
          onPageChange={(e, page) => handlePageChange(page)}
          currentPage={pagination?.current_page}
          totalPages={pagination?.total_pages}
          totalItems={pagination?.total_items}
        />
      }
      {isDeleteModalOpen &&
        <ConfirmationModal
          open={isDeleteModalOpen}
          handleClose={handleCloseDeleteModal}
          title="Confirm Deletion"
          message={`Are you sure you want to delete Social Media Platform Size "${deleteItem?.smps_name || deleteItem?.smps_id}"?`}
          confirmFunc={handleConfirmDelete}
          confirmText="Delete"
          isDeleteModal={true}
        />
      }

      {isModalOpen &&
        <SocialMediaPlatformSizesForm
          open={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSave}
          isEdit={isEdit}
          initialData={currentItem}
          loading={formLoading}
        />
      }
    </>
  );
};

export default SocialMediaPlatformSizes;

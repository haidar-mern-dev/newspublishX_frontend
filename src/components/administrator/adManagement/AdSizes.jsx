import { Box } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deleteAdsSizes, getAdsSizes } from '../../../api/admin';
import { useUrlParams } from '../../../hooks/useUrlParams';

import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomCheckbox, CustomInput } from '../../ui';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Ads Sizes', to: PATHS.AD_SIZES },
];

const AdSizes = () => {
  const navigate = useNavigate();
  const { getParam, setParam, deleteMultipleParams, clearParams } = useUrlParams();
  const [adsSizes, setAdsSizes] = useState([]);
  const [pagination, setPagination] = useState({
    current_page: 1,
    total_pages: 0,
  });

  // Get states from URL params
  const isEdit = getParam('edit') === 'true';
  const isModalOpen = getParam('modal') === 'true';
  const isDeleteModalOpen = getParam('delete') === 'true';
  const deleteItemId = getParam('deleteId');

  const columns = [
    {
      label: 'Ad Size Name',
      key: 'as_name',
      type: 'text',
      render: (value) => value?.as_name || 'N/A',
    },
    {
      label: 'Secondary Language Translation',
      key: 'as_translation',
      type: 'text',
      render: (value) => value?.as_translation || 'N/A',
    },
    {
      label: 'Height',
      key: 'as_height',
      render: (value) => (value?.as_height ? `${value?.as_height} cm` : 'N/A'),
    },
    {
      label: 'Width',
      key: 'as_width',
      render: (value) => (value?.as_width ? `${value?.as_width} cm` : 'N/A'),
    },
    {
      label: 'Price',
      key: 'as_price',
      render: (value) => value?.as_price || 'N/A',
    },
    {
      label: 'Channel',
      key: 'publication',
      render: (value) => value?.publication?.PUB_NAME || 'N/A',
    },
  ];

  const fetchAdsSizes = async () => {
    const params = {
      page: pagination.current_page,
      per_page: 10,
    };
    try {
      const response = await getAdsSizes(params);
      setAdsSizes(response?.data);
      setPagination(response?.pagination);
    } catch (error) {
      console.error('Error fetching ads sizes:', error);
    }
  };

  useEffect(() => {
    fetchAdsSizes();
    clearParams();
  }, [pagination.current_page]);

  const handleEdit = (item) => {
    setParam('edit', 'true');
    setParam('itemId', item.as_id);
    navigate(`/add_edit_ad_sizes?edit=true&itemId=${item.as_id}`);
  };

  const handleCloseModal = () => {
    deleteMultipleParams(['modal']);
  };

  const handleDelete = (item) => {
    setParam('delete', 'true');
    setParam('deleteId', item.as_id);
  };

  const handleCloseDeleteModal = () => {
    deleteMultipleParams(['delete', 'deleteId']);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItemId) return;


    try {
      const response = await deleteAdsSizes({ id: deleteItemId });
      if (response?.success) {
        handleCloseDeleteModal();
        fetchAdsSizes();
      } else {
        console.error('Error deleting data:', response.message);
      }
    } catch (error) {
      console.error('Error deleting data:', error);
    } finally {
      handleCloseDeleteModal();
    }
  };

  const handlePageChange = (page) => {
    setPagination((prev) => ({ ...prev, current_page: page }));
  };

  return (
    <>
      <Header title="Ads Sizes" breadcrumbs={breadCrumbs} isBackButton={false}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => {
            setParam('edit', 'false');
            navigate('/add_edit_ad_sizes');
          }}
        >
          Add New
        </CustomButton>
      </Header>
      <section className="privileges-box">
        <TableComponent
          columns={columns}
          data={adsSizes}
          hasAction={true}
          hasCheckbox={false}
          onEdit={handleEdit}
          onDelete={handleDelete}
          pagination={pagination}
          onPageChange={handlePageChange}
        />

      </section>
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Ad Category with ID: ${deleteItemId}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
      />
      <ReusableModal
        open={isModalOpen}
        title={isEdit ? 'Edit Ad Category' : 'Add Ad Category'}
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
              id="categoryName"
              label="Category Name"
              name="categoryName"
              required={true}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="secondaryLanguageTranslation"
              label="Secondary Language Translation"
              name="secondaryLanguageTranslation"
              required={true}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="order"
              label="Order"
              name="order"
              required={true}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '25px 6px 16px' }}>
            <CustomCheckbox
              label="Locked"
              name="locked"
              // checked={}
              // onChange={(e) => setApplyOriginalSection(e.target.checked)}
            />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            onClick={() => {}}
          >
            Save
          </CustomButton>
        </Box>
      </ReusableModal>
    </>
  );
};

export default AdSizes;

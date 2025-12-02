import { Box, Button } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import { Plus } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import { endPoints } from '../../api/endpoints';
import {
  deleteApiCall,
  getApiCall,
  postApiCall,
  putApiCall,
} from '../../api/methods';
import Header from '../../components/common/Header';
import ReusableModal from '../../components/common/ReusableModal';
import TableComponent from '../../components/common/TableComponent';
import CustomButton from '../../components/form/Button';
import ConfirmationModal from '../../components/popups/Common/ConfirmationModal';
import {
  CustomCheckbox,
  CustomInput,
  CustomSelect,
  CustomTextarea,
} from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const breadcrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'News Categories', to: PATHS.NEWS_PROVIDERS },
];

const dataRows = [
  {
    ns_providers: 'Business, Technology, World',
    ns_secondary_language_translation: 'Spanish, French, Arabic',
    ns_keywords: 'Economy, Stock Market, World News',
  },
  {
    ns_providers: 'Health, Science, Environment',
    ns_secondary_language_translation: null,
    ns_keywords: 'Healthcare, Research, Climate Change',
  },
  {
    ns_providers: 'Sports, Entertainment, Lifestyle',
    ns_secondary_language_translation: 'Mandarin, Japanese, Korean',
    ns_keywords: 'Athletics, Movies, Fashion',
  },
  {
    ns_providers: 'Politics, Government, International',
    ns_secondary_language_translation: 'Spanish, Portuguese, German',
    ns_keywords: 'Politics, Elections, Diplomacy',
  },
  {
    ns_providers: 'Education, Culture, Travel',
    ns_secondary_language_translation: undefined,
    ns_keywords: 'Education, Arts, Tourism',
  },
];

const columns = [
  {
    label: 'News Categories',
    key: 'ns_providers',
    type: 'text',
    render: (value) => value.ns_providers,
  },
  {
    label: 'Secondary Language Translation',
    key: 'ns_secondary_language_translation',
    type: 'text',
    render: (value) => value?.ns_secondary_language_translation || 'N/A',
  },
  {
    label: 'Keywords',
    key: 'ns_keywords',
    type: 'text',
    render: (value) => value?.ns_keywords || 'N/A',
  },
];

const initialFormData = {
  name: '',
  info: '',
  time: '',
  notes: '',
  enable: false,
};

const NewsCategories = () => {
  const [tableData, setTableData] = useState(dataRows);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = React.useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);

  const refetchData = async () => {
    try {
      const { success, data } = await getApiCall(
        endPoints.admin.NewsCategories
      );

      if (success) {
        const idToNameMap = {};
        data.forEach((item) => {
          idToNameMap[item.ns_id] = item.ns_name;
        });
        const updatedData = data.map((item) => ({
          ...item,
        }));
        setTableData(updatedData); // Update the table data state
      } else {
        console.error('Error fetching table data: API response failed');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleEdit = (item) => {
    setFormData({
      statusId: item.ns_id || '',
      status: item.ns_name || '',
      secondaryLanguageTranslation: item.ns_info || '',
      order: item.ns_order || '',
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
      ns_id: deleteItem.ns_id,
    };

    try {
      const response = await deleteApiCall(
        endPoints.admin.deleteNewsProviders,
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

  const handleSave = () => {
    const { statusId, status, secondaryLanguageTranslation, order } = formData;
    const payload = {
      ns_id: statusId,
      ns_name: status,
      ns_info: secondaryLanguageTranslation,
      ns_order: order,
    };

    const apiCall = isEditing
      ? putApiCall(endPoints.admin.updateNewsProviders, payload)
      : postApiCall(endPoints.admin.addNewsStatus, payload);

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
    (async () => {
      try {
        const { success, data } = await getApiCall(
          endPoints.admin.NewsCategories
        );

        if (success) {
          const idToNameMap = {};
          data.forEach((item) => {
            idToNameMap[item.ns_id] = item.ns_name;
          });
          const updatedData = data.map((item) => ({
            ...item,
          }));
          setTableData(updatedData);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <>
      <Header title="News Categories" breadcrumbs={breadcrumbs}>
        <CustomButton
          variant="contained"
          color="primary"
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
              hasPagination={false}
            />
          )}
        </div>
      </section>
      <ReusableModal
        open={isModalOpen}
        title={isEditing ? 'Edit News Category' : 'Add New News Category News'}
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
              // required={true}
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              fullWidth
              variant="outlined"
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <CustomTextarea
              label="Info"
              // required={true}
              id="info"
              name="info"
              value={formData.info}
              onChange={handleInputChange}
              // fullWidth
              // variant="outlined"
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <CustomSelect
              isMultiple={false}
              required={true}
              name="time"
              label="Time"
              // value={formData.filterName}
              onChange={handleInputChange}
              options={[{ value: 1, label: 'time' }]}
              placeholder="Provider time"
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <CustomTextarea
              label="Notes"
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <CustomCheckbox
              label="Enable"
              id="enable"
              name="enable"
              value={formData.enable}
              onChange={handleInputChange}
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
        message={`Are you sure you want to delete News Category with ID: ${deleteItem?.ns_id}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default NewsCategories;

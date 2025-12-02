import { Box, Button } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import { Plus } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import { endPoints } from '../../api/endpoints';
import { getApiCall, postApiCall, putApiCall } from '../../api/methods';
import Header from '../../components/common/Header';
import ReusableModal from '../../components/common/ReusableModal';
import TableComponent from '../../components/common/TableComponent';
import CustomButton from '../../components/form/Button';
import { CustomInput } from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const breadcrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Configurations', to: PATHS.NEWS_PROVIDERS },
];

const dataRows = [
  {
    arrayIndex: 0,
    value: 'Apple',
    description: 'A type of fruit',
    category: 'Food',
  },
  {
    arrayIndex: 1,
    value: 'Car',
    description: 'A type of vehicle',
    category: 'Transportation',
  },
  {
    arrayIndex: 2,
    value: 'House',
    description: 'A type of building',
    category: 'Real Estate',
  },
  {
    arrayIndex: 3,
    value: 'Bike',
    description: null,
    category: 'Transportation',
  },
  {
    arrayIndex: 4,
    value: 'Tree',
    description: 'A type of plant',
    category: undefined,
  },
  {
    arrayIndex: 5,
    value: 'Pen',
    description: 'A type of writing instrument',
    category: 'Office Supplies',
  },
];

const columns = [
  {
    label: 'Array Index',
    key: 'arrayIndex',
    type: 'text',
    render: (value) => value.arrayIndex,
  },
  {
    label: 'Value',
    key: 'value',
    type: 'text',
    render: (value) => value?.value || 'N/A',
  },
  {
    label: 'Description',
    key: 'description',
    type: 'text',
    render: (value) => value?.description || 'N/A',
  },
  {
    label: 'Category',
    key: 'category',
    type: 'text',
    render: (value) => value?.category || 'N/A',
  },
];

const initialFormData = {
  arrayIndex: '',
  value: '',
  description: '',
  category: '',
};

const Configurations = () => {
  const [tableData, setTableData] = useState(dataRows);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = React.useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);

  const refetchData = async () => {
    try {
      const { success, data } = await getApiCall(
        endPoints.admin.Configurations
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
          endPoints.admin.Configurations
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
      <Header title="Configurations" breadcrumbs={breadcrumbs}>
        <CustomButton
          variant="contained"
          color="primary"
          startIcon={<Plus size={16} />}
          onClick={handleOpenModal}
        >
          Generate Configuration File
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
              isDelete={false}
              onEdit={handleEdit}
              onDelete={() => {}}
              hasCheckbox={false}
              hasPagination={false}
            />
          )}
        </div>
      </section>
      <ReusableModal
        open={isModalOpen}
        title={isEditing ? 'Edit Configuration' : 'Add New News Category News'}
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
              label="Array Index"
              // required={true}
              id="arrayIndex"
              name="arrayIndex"
              value={formData.arrayIndex}
              onChange={handleInputChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <CustomInput
              label="Value"
              // required={true}
              id="value"
              name="value"
              value={formData.value}
              onChange={handleInputChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <CustomInput
              label="Description"
              // required={true}
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
            />
          </Box>
          <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
            <CustomInput
              label="Category"
              // required={true}
              id="category"
              name="category"
              value={formData.category}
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
    </>
  );
};

export default Configurations;

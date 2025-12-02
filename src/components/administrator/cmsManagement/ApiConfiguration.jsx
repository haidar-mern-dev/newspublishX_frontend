import { Box } from '@mui/material';
import { Plus } from 'lucide-react';
import {  useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';

import { fetchApiConfigList, deleteApiConfig, fetchApiConfigById } from '../../../api/admin';
import { endPoints } from '../../../api/endpoints';
import { getApiCallSafe } from '../../../api/methods';
import { PATHS } from '../../../routes/routePaths';
import { setDropdownChannelsList } from '../../../store/actions/dropdownActions';
import Header from '../../common/Header';
import NoDataFound from '../../common/NoDataFound';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomSelect } from '../../ui';

import AddEditModal from './apiConfigurationModals/AddEditModal';
import WpModal from './apiConfigurationModals/AddWpModal';


const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Api Configuration', to: PATHS.API_CONFIGURATION },
];

const ApiConfiguration = () => {
  const [wpModalOpen, setWpModalOpen] = useState(false);
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [apiConfigList, setApiConfigList] = useState([]);
  const [isLoadingEdit, setIsLoadingEdit] = useState(false);
  const [searchParams, setSearchParams] = useState({
    search: '',
    ac_type: '',
  });
  const [pagination, setPagination] = useState({
    current_page: 1,
    total_pages: 1,
  });
  const { channels } = useSelector((state) => state.dropdown.dropdownData);
  const [selectedChannel, setSelectedChannel] = useState(null);

  const dispatch = useDispatch();


   const fetchChannel = async () => {
    const res = await getApiCallSafe(endPoints.storiesPrepare.publications);
    if (res?.success) {
      dispatch(setDropdownChannelsList(res?.data));
    } else {
      toast.error('Something went wrong while fetching channels');
    }
  }

  useEffect(() => {
    if (channels?.length === 0)
      fetchChannel();
  }, [])

  const columns = [
    {
      label: 'Name',
      key: 'ac_name',
      type: 'text',
      render: (value) => value?.ac_name || 'N/A',
    },
    {
      label: 'URL',
      key: 'ac_url',
      type: 'text',
      render: (value) => value?.ac_url || 'N/A',
    },
    {
      label: 'Version',
      key: 'ac_version',
      type: 'text',
      render: (value) => value?.ac_version,
    },
    {
      label: 'Type',
      key: 'ac_type',
      type: 'text',
      render: (value) => value?.ac_type || 'N/A',
    },
    {
      label: 'API Type',
      key: 'ac_api_type_string',
      type: 'text',
      render: (value) => value?.ac_api_type_string || 'N/A',
    },
  ];

 const fetchApiConfig = async () => {
    const params = {
      page: pagination.current_page,
      per_page: 50,
      channel_id: selectedChannel?.value,
      ...searchParams,
    };

    // Remove empty search parameters
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key];
      }
    });

    const response = await fetchApiConfigList(params);
    if (response?.success) {
      setApiConfigList(response.data);
      setPagination({
        current_page: response.pagination.current_page,
        total_pages: response?.pagination?.total_pages,
      });
    }
  };

  useEffect(() => {
    fetchApiConfig();
  }, [pagination.current_page, searchParams, selectedChannel]);

  const handleDelete = (item) => {
    setSelectedItem(item);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setSelectedItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!selectedItem) return;

    const payload = {
      id: selectedItem.ac_id,
    };

    try {
      const response = await deleteApiConfig(payload);

      if (response?.success) {
        toast.success('API Configuration deleted successfully!');
        setIsDeleteModalOpen(false);
        setSelectedItem(null);
        await fetchApiConfig(); // Refetch the data
      } else {
        toast.error(response?.message || 'Failed to delete API Configuration');
      }
    } catch (error) {
      console.error('Error deleting data:', error);
      toast.error('An error occurred while deleting the API Configuration');
    } finally {
      setIsDeleteModalOpen(false);
      setSelectedItem(null);
    }
  };

  const handleEdit = async (item) => {
    setIsLoadingEdit(true);
    try {
      const response = await fetchApiConfigById({ id: item.ac_id });
      
      if (response?.success) {
        setSelectedItem(response.data);
        setIsEdit(true);
        setAddEditModalOpen(true);
      } else {
        toast.error(response?.message || 'Failed to fetch API Configuration details');
      }
    } catch (error) {
      console.error('Error fetching API config details:', error);
      toast.error('An error occurred while fetching API Configuration details');
    } finally {
      setIsLoadingEdit(false);
    }
  };

  const handleAddNew = () => {
    setSelectedItem(null);
    setIsEdit(false);
    setAddEditModalOpen(true);
  };

  const handleModalClose = () => {
    setAddEditModalOpen(false);
    setSelectedItem(null);
    setIsEdit(false);
  };

  const handleSaveSuccess = () => {
    handleModalClose();
    fetchApiConfig();
  };

  const handleSearch = (searchValue) => {
    setSearchParams(prev => ({
      ...prev,
      search: searchValue
    }));
    setPagination(prev => ({
      ...prev,
      current_page: 1
    }));
  };

  const handlePageChange = (event, newPage) => {
    if (newPage !== pagination.current_page) {
      setPagination({ ...pagination, current_page: newPage });
    }
  };

  return (
    <>
      <Header
        title="API Configuration"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <Box display="flex" alignItems="center" gap={3}>
          <CustomButton
            variant="contained"
            color="primary"
            size="large"
            startIcon={<Plus size={16} />}
            onClick={() => {
              setWpModalOpen(true);
            }}
          >
            Add WP
          </CustomButton>
          <CustomButton
            variant="contained"
            color="primary"
            size="large"
            startIcon={<Plus size={16} />}
            onClick={handleAddNew}
          >
            Add New
          </CustomButton>
        </Box>
      </Header>
      <section className="privileges-box">
        <Box sx={{ marginBottom: 2, maxWidth: '200px' }} >
          <CustomSelect
            label="Channel"
            options={channels?.map((channel) => ({ value: channel.PUB_ID, label: channel.PUB_NAME }))}
            value={selectedChannel}
            onChange={(e) => setSelectedChannel(e.target.value)}
            size="medium"
          />
        </Box>

        {apiConfigList?.length === 0 ? (
          <NoDataFound
            title="No API Configurations Found"
            description="There are no API configurations available. Create your first API configuration to get started."
            buttonText="Add New Configuration"
            onButtonClick={handleAddNew}
          />
        ) : (
          <TableComponent
            columns={columns}
            data={apiConfigList}
            hasAction={true}
            hasCheckbox={false}
            onEdit={handleEdit}
            onDelete={handleDelete}
            hasPagination={true}
            totalPages={pagination?.total_pages}
            currentPage={pagination?.current_page}
            onPageChange={handlePageChange}
            hasSearch={true}
            onSearch={handleSearch}
            searchValue={searchParams.search}
            searchPlaceholder="Search API configurations..."
            isLoading={isLoadingEdit}
          />
        )}
      </section>
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete API Configuration: ${selectedItem?.ac_name || 'N/A'}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <AddEditModal
        isEdit={isEdit}
        isModalOpen={addEditModalOpen}
        setIsModalOpen={setAddEditModalOpen}
        initialData={selectedItem}
        onSave={handleSaveSuccess}
      />
      <WpModal isModalOpen={wpModalOpen} setIsModalOpen={setWpModalOpen} />
    </>
  );
};

export default ApiConfiguration;

import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';

import { endPoints } from '../../../api/endpoints';
import {
  deleteApiCall,
  getApiCall,
  postApiCall,
  putApiCall,
} from '../../../api/methods';
import { PATHS } from '../../../routes/routePaths';
import { fetchDropdownData } from '../../../store/actions/dropdownActions';
import {
  formatDropdownOptions,
  formatScreenPayload,
  initialScreenFormData,
  formatEditFormData,
} from '../../../utils/admin/adminUtils';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton } from '../../ui';

import AddEditModal from './ScreensManagement/AddEditModal';


const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Screens Management', to: PATHS.SCREEN_MANAGEMENT },
];

const ScreensManagement = () => {
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const [isEdit, setIsEdit] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [languages, setLanguages] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [tvData, setTvData] = useState([]);
  const per_page = 10;
  const selectedId = searchParams.get('id');
  const [currentItem, setCurrentItem] = useState(null);
  const [screenTypes, setScreenTypes] = useState([]);
  const [newsFilters, setNewsFilters] = useState([]);
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);
  const dispatch = useDispatch();

  useEffect(() => {
    if (
      dropdownData.channels?.length === 0 ||
      dropdownData.sections?.length === 0
    ) {
      dispatch(fetchDropdownData());
    }
  }, [dropdownData, dispatch]);
  const [formattedOptions, setFormattedOptions] = useState({
    screenTypes: [],
    languages: [],
    newsFilters: [],
    channels: [],
    sections: [],
  });

  const [formData, setFormData] = useState(initialScreenFormData);

  const columns = [
    {
      label: 'Name',
      key: 'sc_name',
      render: (value) => value?.sc_name || 'N/A',
    },
    {
      label: 'Screen Type',
      key: 'sc_type',
      render: (value) => value?.sc_type || 'N/A',
    },
  ];

  const getLanguages = async () => {
    try {
      const response = await getApiCall(
        endPoints.stories.getLanguages,
        {},
        true
      );
      if (response?.success) {
        setLanguages(response?.data);
      }
    } catch (error) {
      console.error('Error fetching languages:', error);
      toast.error('Error fetching languages');
    }
  };

  const getScreensManagement = async () => {
    try {
      const response = await getApiCall(
        endPoints.admin.getScreensManagement,
        { page, per_page },
        true
      );
      if (response?.success) {
        setTvData(response?.data);
        setTotalPages(response?.pagination?.total_pages);
      }
    } catch (error) {
      console.error('Error fetching screens management:', error);
      toast.error('Error fetching screens management');
    }
  };

  useEffect(() => {
    getScreensManagement();
  }, [page]);

  useEffect(() => {
    getLanguages();
    fetchScreenTypes();
    fetchNewsFilters();
  }, []);

  useEffect(() => {
    setFormattedOptions(
      formatDropdownOptions(
        screenTypes,
        languages,
        newsFilters,
        dropdownData.channels,
        dropdownData.sections
      )
    );
  }, [screenTypes, languages, newsFilters, dropdownData]);

  useEffect(() => {
    const editId = searchParams.get('edit');
    if (editId) {
      const itemToEdit = tvData.find((item) => item.sc_id === parseInt(editId));
      if (itemToEdit) {
        handleEdit(itemToEdit);
      }
    }
  }, [searchParams, tvData]);

  const handleEdit = async (item) => {
    await getScreenDetails(item.sc_id);
    setSearchParams({ edit: item.sc_id });
    setFormData(formatEditFormData(currentItem, formattedOptions));
    setIsEdit(true);
    setAddEditModalOpen(true);
  };

  const handleAddNew = () => {
    setFormData(initialScreenFormData);
    setCurrentItem(null);
    setIsEdit(false);
    setSearchParams({});
    setAddEditModalOpen(true);
  };

  const handleCreateScreen = async (updatedData) => {
    try {
      setIsLoading(true);
      const response = await postApiCall(
        endPoints.admin.addScreenManagement,
        updatedData
      );
      if (response?.success) {
        toast.success('Screen created successfully');
        getScreensManagement();
      }
    } catch (error) {
      console.error('Error creating screen:', error);
      toast.error('Error creating screen');
    } finally {
      setIsLoading(false);
    }
  };

  const getScreenDetails = async (screen_id) => {
    try {
      const response = await getApiCall(endPoints.admin.getScreenDetails, {
        screen_id: screen_id,
      });
      if (response) {
        setCurrentItem(response?.data);
      }
    } catch (error) {
      console.error('Error fetching screen details:', error);
      toast.error('Error fetching screen details');
    }
  };

  const handleFormSubmit = async (updatedData) => {
    const payload = formatScreenPayload(updatedData);

    try {
      setIsLoading(true);

      if (isEdit) {
        payload.id = updatedData.screen_id;
        const response = await putApiCall(
          endPoints.admin.updateScreenManagement,
          payload
        );

        if (response?.success) {
          toast.success('Screen updated successfully');
          getScreensManagement();
          setSearchParams({});
        }
      } else {
        await handleCreateScreen(payload);
      }
    } catch (error) {
      console.error('Error handling form submission:', error);
      toast.error('Error saving screen');
    } finally {
      setIsLoading(false);
      setAddEditModalOpen(false);
    }
  };

  const fetchScreenTypes = async () => {
    try {
      const response = await getApiCall(
        endPoints.admin.getScreensManagementTypes,
        {},
        true
      );
      if (response?.success) {
        setScreenTypes(response?.data);
      }
    } catch (error) {
      console.error('Error fetching screen types:', error);
      toast.error('Error fetching screen types');
    }
  };

  const fetchNewsFilters = async () => {
    try {
      const response = await getApiCall(
        endPoints.admin.getNewsFilters,
        {},
        true
      );
      if (response?.success) {
        setNewsFilters(response?.data);
      }
    } catch (error) {
      console.error('Error fetching news filters:', error);
      toast.error('Error fetching news filters');
    }
  };

  const handleDelete = (item) => {
    setSearchParams({
      id: item.sc_id,
    });
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setSearchParams({});
    setIsDeleteModalOpen(false);
  };

  const handleConfirmDelete = async () => {
    const screen_id = searchParams.get('id');
    if (!screen_id) return;
    const payload = {
      screen_id: screen_id,
    };

    try {
      const response = await deleteApiCall(
        endPoints.admin.deleteScreenManagement,
        payload
      );

      if (response?.success) {
        toast.success('deleted screen');
        getScreensManagement();
      }
    } catch (error) {
      console.error('Error deleting data:', error);
    } finally {
      setSearchParams({});
      setIsDeleteModalOpen(false);
    }
  };

  const handlePageChange = (e, value) => {
    setPage(value);
  };

  const handleModalClose = () => {
    setAddEditModalOpen(false);
    setSearchParams({});
  };

  return (
    <>
      <Header
        title="Screens Management"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={handleAddNew}
        >
          Add New
        </CustomButton>
      </Header>
      <TableComponent
        columns={columns}
        data={tvData}
        hasAction={true}
        hasCheckbox={false}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isLoading={isLoading}
        currentPage={page}
        totalPages={totalPages}
        perPage={per_page}
        onPageChange={handlePageChange}
      />
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Screens Management with ID: ${selectedId}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <AddEditModal
        isModalOpen={addEditModalOpen}
        setIsModalOpen={handleModalClose}
        isEdit={isEdit}
        formData={formData}
        setFormData={handleFormSubmit}
        dropdownOptions={formattedOptions}
      />
    </>
  );
};

export default ScreensManagement;

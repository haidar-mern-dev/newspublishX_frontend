import { Avatar, Box, CircularProgress } from '@mui/material';
import { useFormik } from 'formik';
import { Plus } from 'lucide-react';
import { useEffect, useState, useCallback, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import {
  fetchAdminChannelsList,
  fetchAdminOrganizationalList,
} from '../../../api/adminDropdown';
import { useError } from '../../../contexts/ErrorContext';
import { useAuthorsManagement } from '../../../hooks/useAuthorsManagement';
import { PATHS } from '../../../routes/routePaths';
import {
  setDropdownAdminChannelsList,
  setDropdownAdminOrganizationList,
} from '../../../store/actions/dropdownActions';
import { toggleItem } from '../../../utils/tableUtils';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomSelect, CustomButton, CustomInput } from '../../ui';
import AddEditAuthorModal from './authorsModal/AddEditAuthorModal';
import AuthorsPublicationsModal from './authorsModal/AuthorsPublicationsModal';
import ImportModal from './authorsModal/ImportModal';
import MergeAuthorModal from './authorsModal/MergeAuthor';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Authors Management', to: PATHS.AUTHORS_MANAGEMENT },
];

const AuthorsManagement = () => {
  const dispatch = useDispatch();
  const { handleApiError, showError } = useError();
  const [, setSearchParams] = useSearchParams();
  const { channels, adminOrganizationalList } = useSelector(
    (state) => state.dropdown.dropdownData
  );

  const {
    params,
    tableData,
    pagination,
    loading,
    selectedItems,
    setSelectedItems,
    fetchTableData,
    handleConfirmDelete,
    deactivateSelectedAuthors,
    activateSingleAuthor,
    handlePageChange,
    handleFilterChange,
    deActivateSingleAuthor,
  } = useAuthorsManagement();

  const [importModalOpen, setImportModalOpen] = useState(false);
  const [addPublicationModalOpen, setAddPublicationModalOpen] = useState(false);
  const [mergeAuthorModalOpen, setMergeAuthorModalOpen] = useState(false);
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedAuthor, setSelectedAuthor] = useState(null);
  const [isRemoveFromPublication, setIsRemoveFromPublication] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);

  const initialFormValues = { channel: {}, organization: {}, search: '' };

  const formik = useFormik({
    initialValues: initialFormValues,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      const transformedData = {
        channel_id: values.channel?.value,
        organizational_unit: values.organization?.value,
        search_criteria: values?.search || '',
      };
      handleFilterChange(transformedData);
      setSubmitting(false);
    },
  });

  const handleResetFilters = () => {
    formik.resetForm();
    setSelectedItems([]);
    handleFilterChange({});
  };

  // Table column configuration for authors display
  const columns = useMemo(() => [
    {
      label: 'Author ID',
      key: 'a_id',
      type: 'text',
      render: (value) => value?.a_id || 'N/A',
    },
    {
      label: 'Author Name',
      key: 'name',
      type: 'text',
      render: (value) => value?.name || 'N/A',
    },
    {
      label: '',
      key: 'authorImage',
      type: 'customHtml',
      render: (value) => (
        <Avatar
          sx={{ width: 30, height: 30 }}
          alt="Author"
          src={value?.avatar || '/static/images/avatar/1.jpg'}
        />
      ),
    },
    {
      label: 'Order',
      key: 'author_order',
      type: 'number',
      render: (value) => value?.author_order || 0,
    },
    {
      label: 'Type',
      key: 'a_type',
      type: 'text',
      render: (value) => (value?.a_type === 1 ? 'Internal' : 'External'),
    },
    {
      label: 'Channel',
      key: 'PUB_NAME',
      type: 'text',
      render: (value) => {
        if (!value?.publications || !Array.isArray(value.publications) || value.publications.length === 0) {
          return 'N/A';
        }
        return value.publications.map(pub => pub.PUB_NAME).join(', ');
      },
    },
    {
      label: 'Initials',
      key: 'a_initial',
      type: 'text',
      render: (value) => value?.a_initial || 'N/A',
    },
  ], []);

  const fetchChannelList = useCallback(async () => {
    const response = await fetchAdminChannelsList(handleApiError);
    if (response?.success) {
      dispatch(setDropdownAdminChannelsList(response?.data || []));
    }
  }, [dispatch, handleApiError]);

  const fetchOrganizationList = useCallback(async () => {
    const response = await fetchAdminOrganizationalList(handleApiError);
    if (response?.success) {
      dispatch(setDropdownAdminOrganizationList(response?.data || []));
    }
  }, [dispatch, handleApiError]);

  const handleDelete = (item) => {
    setDeleteItem(item.a_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDeleteAuthor = async () => {
    const success = await handleConfirmDelete(deleteItem);
    if (success) {
      handleCloseDeleteModal();
    }
  };

  const handleAddPublication = () => {
    if (selectedItems.length === 0) {
      showError('Please select authors to add to publications');
      return;
    }
    setIsRemoveFromPublication(false);
    setAddPublicationModalOpen(true);
  };

  const handleRemoveFromPublication = () => {
    if (selectedItems.length === 0) {
      showError('Please select authors to remove from publications');
      return;
    }
    setIsRemoveFromPublication(true);
    setAddPublicationModalOpen(true);
  };

  const handleAddNew = () => {
    setIsEdit(false);
    setSelectedAuthor(null);
    setSearchParams({});
    setAddEditModalOpen(true);
  };

  const handleEdit = (item) => {
    setIsEdit(true);
    setSelectedAuthor(item);
    setSearchParams({ id: item.a_id });
    setAddEditModalOpen(true);
  };

  useEffect(() => {
    fetchTableData(params);
  }, [params, fetchTableData]);

  useEffect(() => {
    if (channels?.length === 0) {
      fetchChannelList();
    }
    if (!adminOrganizationalList?.length) {
      fetchOrganizationList();
    }
  }, [
    channels,
    adminOrganizationalList,
    fetchChannelList,
    fetchOrganizationList,
  ]);

  const activeAuthorIds = useMemo(() => 
    tableData
      .filter((item) => item.a_active)
      .map((item) => item.a_id),
    [tableData]
  );

  // Clear selected items that are no longer active
  useEffect(() => {
    if (selectedItems.length > 0) {
      const stillActiveItems = selectedItems.filter(id => activeAuthorIds.includes(id));
      if (stillActiveItems.length !== selectedItems.length) {
        setSelectedItems(stillActiveItems);
      }
    }
  }, [activeAuthorIds, selectedItems, setSelectedItems]);
  
  const hasSelectedItems = useMemo(() => selectedItems.length > 0, [selectedItems]);
  
  const hasActiveFilters = useMemo(() => Boolean(
    formik.values.channel?.value ||
      formik.values.organization?.value ||
      formik.values.search?.trim()
  ), [
    formik.values.channel?.value, 
    formik.values.organization?.value, 
    formik.values.search,
  ]);

  return (
    <>
      <Header
        title="Authors Management"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <Box sx={{ display: 'flex', gap: 2 }}>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            startIcon={<Plus size={14} />}
            onClick={handleAddNew}
          >
            Add New
          </CustomButton>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            startIcon={<Plus size={14} />}
            onClick={() => setImportModalOpen(true)}
          >
            Import
          </CustomButton>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            startIcon={<Plus size={14} />}
            onClick={() => setMergeAuthorModalOpen(true)}
          >
            Merge Author
          </CustomButton>
        </Box>
      </Header>

      <section className="privileges-box">
        {!hasSelectedItems ? (
          <form onSubmit={formik.handleSubmit}>
            <Box className="privileges-wrap-v2">
              <Box className="privileges-col-v2">
                <CustomSelect
                  name="channel"
                  label="Channel"
                  value={formik.values.channel}
                  onChange={formik.handleChange}
                  options={
                    channels?.map((channel) => ({
                      value: channel.PUB_ID,
                      label: channel.PUB_NAME,
                    })) || []
                  }
                  minWidth={200}
                />
              </Box>
              <Box className="privileges-col-v2">
                <CustomSelect
                  name="organization"
                  label="Organization Unit"
                  value={formik.values.organization}
                  onChange={formik.handleChange}
                  options={
                    adminOrganizationalList?.map((org) => ({
                      value: org.ou_id,
                      label: org.ou_name,
                    })) || []
                  }
                  minWidth={200}
                />
              </Box>
              <Box className="privileges-col-v2">
                <CustomInput
                  label="Search"
                  name="search"
                  placeholder="Search author name"
                  value={formik.values.search}
                  onChange={formik.handleChange}
                />
              </Box>
              <Box className="privileges-col-button">
                <Box sx={{ display: 'flex', gap: 1, marginTop: '27px' }}>
                  <CustomButton
                    variant="outlined"
                    color="primary"
                    type="submit"
                    disabled={formik.isSubmitting}
                  >
                    {formik.isSubmitting ? 'Searching...' : 'Search'}
                  </CustomButton>
                  {hasActiveFilters && (
                    <CustomButton
                      variant="outlined"
                      color="error"
                      onClick={handleResetFilters}
                      disabled={formik.isSubmitting}
                      size="small"
                    >
                      Clear Filters
                    </CustomButton>
                  )}
                </Box>
              </Box>
            </Box>
          </form>
        ) : (
          <Box sx={{ marginBottom: '16px' }}>
            <CustomButton
              variant="contained"
              color="primary"
              size="medium"
              startIcon={<Plus size={14} />}
              onClick={deactivateSelectedAuthors}
              sx={{ marginRight: '10px' }}
            >
              Deactivate ({selectedItems.length})
            </CustomButton>
            <CustomButton
              variant="contained"
              color="primary"
              size="medium"
              startIcon={<Plus size={14} />}
              onClick={handleAddPublication}
              sx={{ marginRight: '10px' }}
            >
              Add To Publications
            </CustomButton>
            <CustomButton
              variant="contained"
              color="primary"
              size="medium"
              startIcon={<Plus size={14} />}
              onClick={handleRemoveFromPublication}
              sx={{ marginRight: '10px' }}
            >
              Remove From Publications
            </CustomButton>
          </Box>
        )}

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <TableComponent
            columns={columns}
            data={tableData}
            hasAction={true}
            hasCheckbox={true}
            onEdit={handleEdit}
            onDelete={handleDelete}
            hasPagination={true}
            authorIsActive={true}
            activateAuthorFunction={(item) => activateSingleAuthor(item.a_id)}
            authorIsActiveFunction={(item) => {
              deActivateSingleAuthor(item.a_id);
            }}
            onCheckboxChange={(e, item) => {
              toggleItem(
                e,
                item.a_id,
                selectedItems,
                setSelectedItems,
                activeAuthorIds
              );
            }}
            selectedItems={selectedItems}
            totalPages={pagination?.total_pages}
            onPageChange={handlePageChange}
            currentPage={params.page}
            itemsPerPage={pagination?.per_page}
            totalItems={pagination?.total_items}
            checkedIDtype="a_id"
            isAuthor={true}
            activateTitle='Update timestamp'
            actionTooltips={{
              edit: 'Edit author details',
              delete: 'Delete this author',
              deactivate: 'Deactivate this author',
            }}
          />
        )}
      </section>

      <ImportModal
        isModalOpen={importModalOpen}
        setIsModalOpen={setImportModalOpen}
      />
      <AuthorsPublicationsModal
        isModalOpen={addPublicationModalOpen}
        setIsModalOpen={setAddPublicationModalOpen}
        forRemove={isRemoveFromPublication}
        ids={selectedItems}
      />
      <MergeAuthorModal
        isModalOpen={mergeAuthorModalOpen}
        setIsModalOpen={setMergeAuthorModalOpen}
      />
      <AddEditAuthorModal
        isModalOpen={addEditModalOpen}
        setIsModalOpen={(open) => {
          setAddEditModalOpen(open);
          if (!open) {
            setSearchParams({});
            setSelectedAuthor(null);
          }
        }}
        isEdit={isEdit}
        authorData={selectedAuthor}
        fetchTableData={fetchTableData}
      />
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Author with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDeleteAuthor}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default AuthorsManagement;

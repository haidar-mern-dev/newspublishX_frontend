import { Box, CircularProgress } from '@mui/material';
import { useFormik } from 'formik';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import * as Yup from 'yup';

import { getAdFieldsList, updateAdField } from '../../../api/admin';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import {
  CustomButton,
  CustomCheckbox,
  CustomInput,
  CustomSelect,
} from '../../ui';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Manage Ad Fields', to: PATHS.CLIENT },
];

const ManageAdFields = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [configData, setConfigData] = useState([]);
  const [loading, setLoading] = useState(false); // Loading state for data fetching
  const [isSaving, setIsSaving] = useState(false); // Save state for modal's save button
  const [selectedConfig, setSelectedConfig] = useState(null); // Track selected config for editing

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Fetch Ad Fields List from API
  const fetchData = async (page = 1) => {
    setLoading(true); // Show loading spinner during fetch
    try {
      const res = await getAdFieldsList({ page, per_Page: 15 });
      if (res?.data) {
        setConfigData(res.data);
        setCurrentPage(res.pagination.current_page);
        setTotalPages(res.pagination.total_pages);
      }
    } catch (err) {
      console.error('Failed to fetch ad fields:', err);
      toast.error('Failed to fetch ad fields');
    } finally {
      setLoading(false); // Hide loading spinner after fetch
    }
  };

  // Initial fetch of data
  useEffect(() => {
    fetchData();
  }, []);

  const handleEdit = (item) => {
    setSelectedConfig(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSave = async (values) => {
    setIsSaving(true); // Show loading spinner inside the save button
    try {
      const payload = {
        id: selectedConfig.afl_id, // Pass the selectedConfig ID
        friendly_name: values.afl_key_friendly_name, // Friendly name from the form
        block: values.afl_block, // Block from the form
        status: values.afl_status ? 'visible' : 'hidden', // Status based on checkbox
        validation: values.afl_validation, // Validation from the form
        order: values.afl_order, // Order from the form
      };

      await updateAdField(payload); // API call to update the ad field

      // Show success toast after successful save using sonner
      toast.success('Configuration updated successfully!');

      setIsSaving(false); // Hide spinner after save
      setIsModalOpen(false);
      fetchData(currentPage); // Refetch data after saving
    } catch (error) {
      console.error('Failed to save config:', error);
      setIsSaving(false); // Hide spinner after error
      // Show error toast if the save fails using sonner
      toast.error('Failed to update configuration!');
    }
  };

  const columns = [
    {
      label: 'Field Key',
      key: 'afl_field_key',
      render: (value) => value?.afl_field_key || 'N/A',
    },
    {
      label: 'Field Friendly Name',
      key: 'afl_key_friendly_name',
      render: (value) => value?.afl_key_friendly_name || 'N/A',
    },
    {
      label: 'Block',
      key: 'afl_block',
      render: (value) => value?.afl_block || 'N/A',
    },
    {
      label: 'Status',
      key: 'afl_status',
      render: (value) => value?.afl_status || 'N/A',
    },
    {
      label: 'Validation',
      key: 'afl_validation',
      render: (value) => value?.afl_validation || 'N/A',
    },
    {
      label: 'Order',
      key: 'afl_order',
      render: (value) => value?.afl_order || 'N/A',
    },
  ];

  const handlePageChange = (event, page) => {
    fetchData(page);
  };

  // Formik setup
  const formik = useFormik({
    initialValues: {
      afl_key_friendly_name: selectedConfig?.afl_key_friendly_name || '',
      afl_block: selectedConfig?.afl_block || '',
      afl_status: selectedConfig?.afl_status || '',
      afl_order: selectedConfig?.afl_order || '',
    },
    enableReinitialize: true, // Reinitialize when selectedConfig changes
    validationSchema: Yup.object().shape({
      afl_key_friendly_name: Yup.string().required(
        'Field Friendly Name is required'
      ),
      afl_block: Yup.string().required('Block is required'),

      afl_status: Yup.string().required('Status is required'),
    }),
    onSubmit: (values) => {
      handleSave(values);
    },
  });

  return (
    <>
      <Header
        title="Manage Ad Fields"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      />
      <section className="privileges-box">
        {loading ? (
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <TableComponent
            columns={columns}
            data={configData}
            hasAction={true}
            hasCheckbox={false}
            onEdit={handleEdit}
            onDelete={() => {}}
            isDelete={false}
            hasPagination={true}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </section>

      {/* Modal for editing */}
      <ReusableModal
        open={isModalOpen}
        title="Edit Ad Field"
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
              id="afl_key_friendly_name"
              label="Field Friendly Name"
              name="afl_key_friendly_name"
              value={formik.values.afl_key_friendly_name}
              onChange={formik.handleChange}
              error={
                formik.touched.afl_key_friendly_name &&
                Boolean(formik.errors.afl_key_friendly_name)
              }
              helperText={
                formik.touched.afl_key_friendly_name &&
                formik.errors.afl_key_friendly_name
              }
              required={true}
            />
          </Box>

          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomSelect
              name="afl_block"
              label="Block"
              value={formik.values.afl_block}
              onChange={formik.handleChange}
              options={[{ value: 1, label: 'Block' }]} // Adjust based on real options
              error={
                formik.touched.afl_block && Boolean(formik.errors.afl_block)
              }
              helperText={formik.touched.afl_block && formik.errors.afl_block}
              required={true}
            />
          </Box>

          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomCheckbox
              label="Is Hidden"
              name="afl_status"
              checked={formik.values.afl_status === 'hidden'}
              onChange={(e) =>
                formik.setFieldValue(
                  'afl_status',
                  e.target.checked ? 'hidden' : 'visible'
                )
              }
            />
          </Box>

          <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
            <CustomInput
              id="afl_order"
              label="Order"
              name="afl_order"
              type="number"
              value={formik.values.afl_order}
              onChange={formik.handleChange}
              error={
                formik.touched.afl_order && Boolean(formik.errors.afl_order)
              }
              helperText={formik.touched.afl_order && formik.errors.afl_order}
              required={true}
            />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            onClick={formik.handleSubmit}
            disabled={isSaving}
          >
            {isSaving ? <CircularProgress size={24} color="inherit" /> : 'Save'}
          </CustomButton>
        </Box>
      </ReusableModal>
    </>
  );
};

export default ManageAdFields;

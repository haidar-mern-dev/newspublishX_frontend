import { Box } from '@mui/material';
import { useFormik } from 'formik';
import { Plus } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

import {
  getDuplicateManager,
  deleteManagerItem,
  addNewPreset,
  updateDuplicateManagerData,
} from '../../../api/admin';
import { useError } from '../../../contexts/ErrorContext';
import { PATHS } from '../../../routes/routePaths';
import {
  duplicateManagementValidationSchema,
  duplicateManagementInitialValues,
  transformToApiPayload,
  duplicateManagementTableColumns,
  transformTableData,
} from '../../../utils/admin/duplicateManagement';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomInput } from '../../ui';
import DuplicateManagementDrawer from './channelManagerModal/DuplicateManagementDrawer';
import { toast } from 'sonner';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Duplicate Management', to: PATHS.DUPLICATE_MANAGEMENT },
];

const DuplicateManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [isView, setIsView] = useState(false);
  const [viewId, setViewId] = useState(null);
  const [, setSearchParams] = useSearchParams();
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { handleApiError } = useError();
  const [pagination, setPagination] = useState({
    current_page: 1,
    total_pages: 1,
    per_page: 15,
    total_items: 0,
  });
  const [addPresetModalOpen, setAddPresetModalOpen] = useState(false);
  const [newPresetName, setNewPresetName] = useState('');
  const [addingPreset, setAddingPreset] = useState(false);

  const fetchData = async (targetPage = null) => {
    setLoading(true);
    setError(null);
    try {
      const page = targetPage ?? pagination.current_page;
      const response = await getDuplicateManager({ page });
      if (response?.success) {
        const mapped = transformTableData(response.data);
        setTableData(mapped);
        if (response.pagination) {
          setPagination((prev) => ({
            ...prev,
            ...response.pagination,
            current_page: page,
          }));
        }
      } else {
        setTableData([]);
        setError('Failed to fetch data');
      }
    } catch {
      setTableData([]);
      setError('Error fetching data');
    } finally {
      setLoading(false);
    }
  };

  const formik = useFormik({
    initialValues: duplicateManagementInitialValues,
    validationSchema: duplicateManagementValidationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      try {
        const payload = transformToApiPayload(values, viewId);
        const response = await updateDuplicateManagerData(
          payload,
          handleApiError
        );
        if (response?.success) {
          handleCloseModal();
          setPagination((prev) => ({ ...prev, current_page: 1 }));
          await fetchData(1);
          setNewPresetName('');
          setSearchParams({});
          formik.resetForm();
        } else {
          toast.error(response?.message || 'Failed to save data');
        }
      } catch (error) {
        handleApiError(error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  useEffect(() => {
    fetchData();
  }, [pagination.current_page]);

  const handlePageChange = (event, page) => {
    setPagination((prev) => ({
      ...prev,
      current_page: page,
    }));
  };

  const handleEdit = (item) => {
    setIsEdit(true);
    setIsModalOpen(true);
    setViewId(item.id);
    formik.setFieldValue('presetName', item.preset);
  };

  const handleCloseModal = () => {
    setIsEdit(false);
    setIsView(false);
    setIsModalOpen(false);
    setViewId(null);
    formik.resetForm();
  };

  const handleDelete = (item) => {
    setDeleteItem(item.id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;
    try {
      const response = await deleteManagerItem({ id: deleteItem });
      if (response?.success) {
        setIsDeleteModalOpen(false);
        setDeleteItem(null);
        await fetchData();
      } else {
        setIsDeleteModalOpen(false);
        setDeleteItem(null);
        alert(response?.message || 'Failed to delete item');
      }
    } catch {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
      alert('Error deleting data');
    }
  };

  const handleAddPreset = async () => {
    if (!newPresetName.trim()) return;
    setAddingPreset(true);
    try {
      const response = await addNewPreset(
        { name: newPresetName.trim() },
        handleApiError
      );
      if (response?.success) {
        setAddPresetModalOpen(false);
        setNewPresetName('');
        // Refresh the list to include the newly added preset
        await fetchData(1);
        setPagination((prev) => ({ ...prev, current_page: 1 }));
      }
    } catch (error) {
      handleApiError(error);
    } finally {
      setAddingPreset(false);
    }
  };

  return (
    <>
      <Header
        title="Duplicate Management"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => setAddPresetModalOpen(true)}
        >
          Add New Preset
        </CustomButton>
      </Header>

      <section className="privileges-box">
        {loading ? (
          <div style={{ padding: '32px', textAlign: 'center' }}>Loading...</div>
        ) : error ? (
          <div style={{ padding: '32px', color: 'red', textAlign: 'center' }}>
            {error}
          </div>
        ) : (
          <TableComponent
            columns={duplicateManagementTableColumns}
            data={tableData}
            hasAction={true}
            hasCheckbox={false}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isView={true}
            isViewFunction={(item) => {
              setIsModalOpen(true);
              setIsView(true);
              setViewId(item.id);
              formik.setFieldValue('presetName', item.preset);
              setSearchParams({ view: item.id });
            }}
            currentPage={pagination.current_page}
            totalPages={pagination.total_pages}
            onPageChange={handlePageChange}
          />
        )}
      </section>

      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Duplicate Preset with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
      />

      <DuplicateManagementDrawer
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setIsView(false);
          setViewId(null);
          setSearchParams({});
          handleCloseModal();
        }}
        formik={formik}
        isEdit={isEdit}
        isView={isView}
        viewId={viewId}
      />

      {/* Add New Preset Modal */}
      <ReusableModal
        open={addPresetModalOpen}
        handleClose={() => {
          setAddPresetModalOpen(false);
          setNewPresetName('');
        }}
        title="Add New Preset"
        size={400}
      >
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await handleAddPreset();
          }}
        >
          <CustomInput
            autoFocus
            label="Preset Name"
            name="presetName"
            value={newPresetName}
            onChange={(e) => setNewPresetName(e.target.value)}
            disabled={addingPreset}
            fullWidth
            required
            sx={{ marginBottom: 2 }}
          />
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
            <CustomButton
              onClick={() => {
                setAddPresetModalOpen(false);
                setNewPresetName('');
              }}
              color="error"
              disabled={addingPreset}
            >
              Cancel
            </CustomButton>
            <CustomButton
              type="submit"
              color="primary"
              variant="contained"
              disabled={addingPreset || !newPresetName.trim()}
            >
              {addingPreset ? 'Adding...' : 'Add'}
            </CustomButton>
          </Box>
        </form>
      </ReusableModal>
    </>
  );
};

export default DuplicateManagement;

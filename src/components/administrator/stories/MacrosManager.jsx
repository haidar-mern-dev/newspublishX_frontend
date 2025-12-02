import { Box, CircularProgress } from '@mui/material';
import { Plus } from 'lucide-react';
import {
  useEffect,
  useState,
  useMemo,
  useCallback,
  useRef
} from 'react';
import { toast } from 'sonner';

import {
  getMacrosWithPagination,
  createMacro,
  getMacrosPresets,
  showMacroManagement,
  deleteMacro,
  updateMacro,
  addPreset,
} from '../../../api/admin';
import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomSelect } from '../../ui';

import AddMacroManagerModel from './MacrosManagerModal/AddMacroManagerModel';
import AddPresetModal from './MacrosManagerModal/AddPresetModal';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Macros Manager', to: PATHS.MACROS_MANAGER },
];

const TypesDropdown = [
  { value: 1, label: 'TITLE' },
  { value: 2, label: 'SUBTITLE' },
  { value: 3, label: 'BYLINE' },
  { value: 4, label: 'BODY' },
  { value: 5, label: 'ALL' },
];

const criteriaDropdown = [
  { value: 'insensitive', label: 'Insensitive' },
  { value: 'sensitive', label: 'Sensitive' },
  { value: 'preg', label: 'Regular Expression' },
];

const MacrosManager = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preset, setPreset] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editData, setEditData] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [name, setName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [macros, setMacros] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editFormLoading, setEditFormLoading] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [page, setPage] = useState(1);
  const [loadingSave, setLoadingSave] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const [presetData, setPresetData] = useState([]);

  // Use ref to track abort controllers for cleanup
  const abortControllerRef = useRef(null);

  // Memoize the type mapping function
  const mapMacroTypes = useCallback((data) => {
    return data.map((item) => {
      const matchedType = TypesDropdown.find(
        (type) => type.value === item.mm_type
      );
      return {
        ...item,
        mm_type: matchedType ? matchedType.label : item.mm_type,
      };
    });
  }, []);

  const fetchMacros = useCallback(async () => {
    // Cancel previous request if it exists
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();
    setLoading(true);

    try {
      const [macrosResponse, presetsResponse] = await Promise.all([
        getMacrosWithPagination(
          {
            page,
            per_page: 50,
          },
          true
        ),
        // Only fetch presets if we don't have them yet
        presetData.length === 0 ? getMacrosPresets() : Promise.resolve({ success: true, data: [] }),
      ]);

      if (macrosResponse?.success) {
        const mappedData = mapMacroTypes(macrosResponse.data);
        setMacros(mappedData);
        setPage(macrosResponse.pagination.current_page);
        setTotalPages(macrosResponse.pagination.total_pages);
      } else {
        console.error('Failed to fetch macros:', macrosResponse.message);
      }

      if (presetsResponse?.success && presetsResponse.data.length > 0) {
        const formattedPresets = presetsResponse.data.map((preset) => ({
          value: preset.mp_id,
          label: preset.mp_name,
        }));
        setPresetData(formattedPresets);
      }
    } catch (error) {
      // Ignore abort errors
      if (error.name !== 'AbortError') {
        console.error('Error in parallel fetch:', error);
      }
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  }, [page, mapMacroTypes, presetData.length]);

  useEffect(() => {
    fetchMacros();

    // Cleanup function to abort any pending requests
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchMacros]);

  // Memoize columns to prevent unnecessary re-renders
  const columns = useMemo(() => [
    {
      label: 'ID',
      key: 'mm_id',
      type: 'text',
      render: (value) => value?.mm_id || 'N/A',
    },
    {
      label: 'Value',
      key: 'mm_value',
      type: 'text',
      render: (value) => value?.mm_value || 'N/A',
    },
    {
      label: 'Replacement',
      key: 'mm_replacement',
      type: 'text',
      render: (value) => value?.mm_replacement || 'N/A',
    },
    {
      label: 'Type',
      key: 'mm_type',
      type: 'text',
      render: (value) => value?.mm_type || 'N/A',
    },
    {
      label: 'Criteria',
      key: 'mm_criteria',
      type: 'text',
      render: (value) => value?.mm_criteria || 'N/A',
    },
  ], []);

  const handleSavePreset = useCallback(async () => {
    if (!name.trim()) {
      toast.error('Preset name is required');
      return;
    }

    try {
      setIsSaving(true);
      const response = await addPreset({ name });

      if (response?.success) {
        toast.success('Preset added successfully!');
        setPreset(false);
        setName('');
        await fetchMacros();
      } else {
        toast.error(response?.message || 'Failed to add preset');
      }
    } catch (err) {
      toast.error('Something went wrong');
      console.error('Error adding preset:', err);
    } finally {
      setIsSaving(false);
    }
  }, [name, fetchMacros]);

  const handleEdit = useCallback(async (item) => {
    try {
      setEditFormLoading(true);
      setIsEdit(true);
      setIsModalOpen(true);
      const macroDetails = await showMacroManagement({ id: item.mm_id });
      if (macroDetails?.success) {
        const data = macroDetails.data;
        const matchedType = TypesDropdown.find((t) => t.label === data.mm_type);
        const matchedCriteria = criteriaDropdown.find(
          (c) => c.value === data.mm_criteria
        );

        setEditFormLoading(false);
        setEditData({
          ...(data.mm_id && { mm_id: data.mm_id }),
          value: data.mm_value,
          replacement: data.mm_replacement,
          criteria: matchedCriteria,
          type: matchedType,
          preset_id: {
            value: data.macro_preset?.mp_id,
            label: data.macro_preset?.mp_name,
          },
        });
      }
    } catch (err) {
      setEditFormLoading(false);
      console.error('Failed to load macro for editing', err);
    }
  }, []);

  const handleDelete = useCallback((item) => {
    setDeleteItem(item);
    setIsDeleteModalOpen(true);
  }, []);

  const handleCloseDeleteModal = useCallback(() => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (!deleteItem?.mm_id) return;

    try {
      const response = await deleteMacro({ id: deleteItem.mm_id });
      if (response?.success) {
        toast.success('Macro deleted successfully!');
        setIsDeleteModalOpen(false);
        setDeleteItem(null);
        fetchMacros();
      } else {
        toast.error('Failed to delete macro.');
        console.error('Failed to delete macro:', response.message);
      }
    } catch (error) {
      toast.error('Something went wrong while deleting the macro.');
      console.error('Error deleting macro:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
  }, [deleteItem, fetchMacros]);

  const handleMacroSubmit = useCallback(async (formData) => {
    setLoadingSave(true);
    try {
      const payload = {
        ...formData,
        criteria: formData.criteria?.value || formData.criteria,
        type: formData?.type.label || formData.type,
        preset_id: formData?.preset_id.value || formData.preset_id,
      };

      let response;
      if (isEdit && editData?.mm_id) {
        response = await updateMacro({ id: editData.mm_id, ...payload });
      } else {
        response = await createMacro(payload);
      }

      if (response?.success) {
        toast.success(`Macro ${isEdit ? 'updated' : 'created'} successfully!`);
        setIsModalOpen(false);
        setLoadingSave(false);
        fetchMacros();
      } else {
        toast.error(`Failed to ${isEdit ? 'update' : 'create'} macro.`);
        setLoadingSave(false);
        console.error('Error saving macro:', response.message);
      }
    } catch (err) {
      setLoadingSave(false);
      console.error('Failed to save macro:', err);
    }
  }, [isEdit, editData, fetchMacros]);

  const fetchMacrosOnPresetChange = useCallback(async (presetId) => {
    setLoading(true);
    try {
      const response = await getMacrosWithPagination(
        {
          page: 1,
          per_page: 50,
          preset_id: presetId?.value,
        },
        true
      );

      if (response?.success) {
        const mappedData = mapMacroTypes(response.data);
        setMacros(mappedData);
        setPage(response.pagination.current_page);
        setTotalPages(response.pagination.total_pages);
      } else {
        console.error('Failed to fetch macros:', response.message);
      }
    } catch (error) {
      console.error('Error fetching macros by preset:', error);
    } finally {
      setLoading(false);
    }
  }, [mapMacroTypes]);

  // Memoize button click handlers
  const handleAddPresetClick = useCallback(() => {
    setPreset(true);
  }, []);

  const handleAddNewClick = useCallback(() => {
    setIsEdit(false);
    setIsModalOpen(true);
  }, []);

  const handlePresetChange = useCallback((event) => {
    setSelectedPreset(event.target.value);
    setPage(1);
    fetchMacrosOnPresetChange(event.target.value);
  }, [fetchMacrosOnPresetChange]);

  const handlePageChange = useCallback((event, newPage) => {
    if (newPage !== page) setPage(newPage);
  }, [page]);

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="80vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Header
        title="Macros Manager"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <CustomButton
            variant="contained"
            color="primary"
            size="large"
            startIcon={<Plus size={16} />}
            onClick={handleAddPresetClick}
          >
            Add Preset
          </CustomButton>
          <CustomButton
            variant="contained"
            color="primary"
            size="large"
            startIcon={<Plus size={16} />}
            onClick={handleAddNewClick}
          >
            Add New
          </CustomButton>
        </Box>
      </Header>
      <Box sx={{ mb: 4 }}>
        <CustomSelect
          label="Preset"
          id="preset"
          name="preset"
          isMultiple={false}
          options={presetData}
          fullWidth={false}
          value={selectedPreset}
          onChange={handlePresetChange}
          sx={{ width: '150px' }}
        />
      </Box>

      <TableComponent
        columns={columns}
        data={macros}
        hasAction={true}
        hasCheckbox={false}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      {/* </Box> */}
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete macro with ID: ${deleteItem?.mm_id}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
      />
      <AddMacroManagerModel
        isModalOpen={isModalOpen}
        loading={loadingSave}
        setIsModalOpen={setIsModalOpen}
        onSubmit={handleMacroSubmit}
        typeOptions={TypesDropdown}
        criteriaOptions={criteriaDropdown}
        presetOptions={presetData}
        isEdit={isEdit}
        initialValues={isEdit ? editData : undefined}
        EditLoading={editFormLoading}
      />

      <AddPresetModal
        isModalOpen={preset}
        setIsModalOpen={setPreset}
        name={name}
        setName={setName}
        isSaving={isSaving}
        handleSavePreset={handleSavePreset}
      />
    </>
  );
};

export default MacrosManager;

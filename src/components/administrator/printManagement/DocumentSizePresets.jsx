import { Box, CircularProgress, Typography } from '@mui/material';
import { useFormik } from 'formik';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import * as Yup from 'yup';

import {
  duplicateSizePresets,
  deleteMultiSizePresets,
} from '../../../api/admin';
import { endPoints } from '../../../api/endpoints';
import { deleteApiCall, getApiCall } from '../../../api/methods';
import { PATHS } from '../../../routes/routePaths';
import { setDropdownAdminChannelsList } from '../../../store/actions/dropdownActions';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomSelect, CustomButton, CustomInput } from '../../ui';

import AddEditDocumentSizePresetModal from './DocumentModal/AddEditDocumentSizePresetModal';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Print Management', to: PATHS.DOC_SIZE_PRESETS },
];

// Yup Validation Schema
const validationSchema = Yup.object().shape({
  channel: Yup.object(),
  organization: Yup.object(),
  search: Yup.string(),
});

const DocumentSizePresets = () => {
  const dispatch = useDispatch();
  const { adminChannelsList } = useSelector(
    (state) => state.dropdown.dropdownData
  );
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [tableData, setTableData] = useState([]);

  const [pagination, setPagination] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editID, setEditID] = useState(undefined);
  //   const [addPublicationModalOpen, setAddPublicationModalOpen] = useState(false);
  //   const [mergeAuthorModalOpen, setMergeAuthorModalOpen] = useState(false);
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [sectionIds, setSectionIds] = useState([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [duplicateModalOpen, setDuplicateModalOpen] = useState(false);
  const [duplicateSelectChannel, setDuplicateSelectChannel] = useState(null);
  const [isDuplicating, setIsDuplicating] = useState(false);
  const formik = useFormik({
    initialValues: {
      channel: {},
      section: {},
      search: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      const transformedData = {
        channel_id: values.channel?.value,
        section_id: values.section?.value,
        name: values?.search,
        per_page: 10,
        page: 1,
      };
      setParams(transformedData);
      setSubmitting(false);
    },
  });

  const columns = [
    {
      label: 'Name',
      key: 'dsp_name',
      type: 'text',
      render: (value) => value?.dsp_name || 'N/A',
    },
    {
      label: 'Channel',
      key: 'PUB_NAME',
      type: 'text',
      render: (value) => value?.publication?.PUB_NAME || 'N/A',
    },
  ];

  const handleCheckboxChange = (e, item) => {
    const itemId = item.id || item.dsp_id; // fallback if needed

    if (itemId === 'toggleAll') {
      if (e.target.checked) {
        // Select all
        const allIds = tableData.map((item) => item.id || item.dsp_id);
        setSelectedItems(allIds);
      } else {
        // Deselect all
        setSelectedItems([]);
      }
    } else {
      // Individual checkbox toggle
      if (e.target.checked) {
        setSelectedItems((prev) => [...prev, itemId]);
      } else {
        setSelectedItems((prev) => prev.filter((id) => id !== itemId));
      }
    }
  };
  const handleDelete = (item) => {
    setDeleteItem(item.dsp_id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    const payload = {
      ids: [deleteItem],
    };

    try {
      await deleteApiCall(endPoints.admin.deleteDocumentSizePresets, payload);
      fetchTableData(params);
      toast.success(
        `Document size preset deleted successfully with IDs: ${deleteItem}`
      );
    } catch (error) {
      toast.error(
        `Unable to delete document size preset with IDs: ${deleteItem}`
      );
      console.error('Error deleting data:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
      setSelectedItems([]);
    }
  };

  const handleConfirmMultiDelete = async () => {
    if (selectedItems.length === 0) return;

    try {
      await deleteMultiSizePresets({ ids: selectedItems });
      toast.success(`${selectedItems.length} presets deleted successfully!`);
      fetchTableData(params);
    } catch (error) {
      toast.error('Failed to delete selected presets.');
      console.error('Bulk delete failed:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setSelectedItems([]);
    }
  };

  const fetchTableData = async (params) => {
    try {
      setLoading(true);
      const res = await getApiCall(
        endPoints.admin.getDocumentSizePresets,
        params,
        true
      );
      setTableData(res?.data);
      setPagination(res?.pagination);
    } catch (error) {
      console.log('something went wrong', error);
    } finally {
      setLoading(false);
    }
  };
  const handleConfirmDuplicate = async () => {
    if (!duplicateSelectChannel) {
      toast.error('Please select a publication.');
      return;
    }

    if (selectedItems.length === 0) {
      toast.error('No presets selected for duplication.');
      return;
    }

    const payload = {
      ids: selectedItems,
      channel_id: duplicateSelectChannel.value,
    };

    try {
      setIsDuplicating(true);
      await duplicateSizePresets(payload);
      toast.success('Presets duplicated successfully!');
      setDuplicateModalOpen(false);
      setDuplicateSelectChannel(null);
      setSelectedItems([]);
      fetchTableData(params);
    } catch (err) {
      console.error('Error duplicating presets:', err);
      toast.error('Failed to duplicate presets.');
    } finally {
      setIsDuplicating(false);
    }
  };

  const fetchChannelList = async () => {
    try {
      const res = await getApiCall(endPoints.admin.getAdminChannelsList);
      dispatch(setDropdownAdminChannelsList(res?.data));
    } catch (error) {
      console.log('something went wrong', error);
    }
  };
  const handleDuplicate = () => {
    if (selectedItems.length === 0) {
      toast.error('Please select at least one preset.');
      return;
    }
    setDuplicateModalOpen(true);
  };

  const fetchSectionList = async (id) => {
    try {
      const res = await getApiCall(
        endPoints.admin.getAuthorSectionByChannelID,
        { channel_ids: [id] }
      );
      setSectionIds(res?.data);
    } catch (error) {
      console.log('something went wrong', error);
    }
  };
  const handleReset = () => {
    formik.resetForm();
    setParams({
      per_page: 10,
      page: 1,
    });
  };

  useEffect(() => {
    if (Object.keys(formik.values.channel).length > 0) {
      const id = formik.values?.channel?.value;
      fetchSectionList(id);
    }
  }, [formik.values.channel]);

  useEffect(() => {
    fetchTableData(params);
  }, [params]);

  useEffect(() => {
    if (adminChannelsList?.length === 0) fetchChannelList();
  }, []);

  return (
    <>
      <Header
        title="Document Size Presets"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <Box sx={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            startIcon={<Plus size={14} />}
            onClick={() => {
              setIsEdit(false);
              setAddEditModalOpen(true);
            }}
          >
            Add New
          </CustomButton>
          <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            startIcon={<Plus size={14} />}
            onClick={handleDuplicate}
          >
            Duplicate
          </CustomButton>
        </Box>
      </Header>
      <section className="privileges-box">
        <form onSubmit={formik.handleSubmit}>
          <Box className="privileges-wrap-v2">
            <Box className="privileges-col-v2">
              <CustomSelect
                isMultiple={false}
                name="channel"
                label="Channel"
                value={formik.values.channel}
                onChange={formik.handleChange}
                options={adminChannelsList?.map((list) => ({
                  value: list.PUB_ID,
                  label: list.PUB_NAME,
                }))}
                minWidth={200}
              />
            </Box>
            <Box className="privileges-col-v2">
              <CustomSelect
                isMultiple={false}
                name="section"
                label="Section"
                disabled={!(Object.keys(formik.values.channel).length > 0)}
                value={formik.values.section}
                onChange={formik.handleChange}
                options={sectionIds.map((list) => ({
                  value: list.SEC_ID,
                  label: list.SEC_NAME,
                }))}
                minWidth={200}
              />
            </Box>
            <Box className="privileges-col-v2">
              <CustomInput
                label="Preset name"
                id="search"
                name="search"
                placeholder="Search preset name"
                value={formik.values.search}
                onChange={formik.handleChange}
              />
            </Box>
            <Box className="privileges-col-button">
              <CustomButton
                variant="outlined"
                color="primary"
                sx={{ marginTop: '27px' }}
                type="submit"
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? 'Searching...' : 'Search'}
              </CustomButton>
            </Box>
            <Box
              className="privileges-col-button"
              sx={{ display: 'flex', gap: 2 }}
            >
              <CustomButton
                variant="outlined"
                color="secondary"
                sx={{ marginTop: '27px' }}
                type="button"
                onClick={handleReset}
              >
                Reset
              </CustomButton>
              {selectedItems.length > 0 && (
                <CustomButton
                  variant="outlined"
                  color="error"
                  sx={{ marginTop: '27px' }}
                  type="button"
                  onClick={() => setIsDeleteModalOpen(true)}
                >
                  Delete Selected
                </CustomButton>
              )}
            </Box>
          </Box>
        </form>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <CircularProgress />
          </div>
        ) : (
          <TableComponent
            columns={columns}
            data={tableData}
            hasAction={true}
            hasCheckbox={true}
            checkedIDtype="dsp_id"
            onEdit={(item) => {
              setEditID(item.dsp_id);
              setIsEdit(true);
              setAddEditModalOpen(true);
            }}
            onDelete={handleDelete}
            hasPagination={true}
            onCheckboxChange={handleCheckboxChange}
            selectedItems={selectedItems}
            totalPages={pagination?.total_pages}
            onPageChange={(event, page) => {
              event.preventDefault();
              setSelectedItems([]);
              setParams({ ...params, page });
            }}
            currentPage={params.page}
            itemsPerPage={pagination?.per_page}
            totalItems={pagination?.total_items}
          />
        )}
      </section>

      <AddEditDocumentSizePresetModal
        key="addEdit"
        isModalOpen={addEditModalOpen}
        setIsModalOpen={setAddEditModalOpen}
        isEdit={isEdit}
        fetchTableData={fetchTableData}
        editItem={editID}
        setEditItem={setEditID}
      />
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={
          selectedItems.length > 0
            ? `Are you sure you want to delete these ${selectedItems.length} presets?`
            : `Are you sure you want to delete the preset with ID: ${deleteItem}?`
        }
        confirmFunc={
          selectedItems.length > 0
            ? handleConfirmMultiDelete
            : handleConfirmDelete
        }
        confirmText="Delete"
        isDeleteModal={true}
      />

      <ReusableModal
        open={duplicateModalOpen}
        handleClose={() => {
          setDuplicateModalOpen(false);
          setDuplicateSelectChannel(null); // Reset
        }}
        title="Duplicate Preset's"
        size={500}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
            marginTop: 2,
          }}
        >
          <Box
            sx={{
              maxHeight: 200,
              overflowY: 'auto',
              border: '1px solid #e0e0e0',
              borderRadius: 2,
              padding: 2,
            }}
          >
            <Typography variant="subtitle2" mb={1}>
              Selected Preset(s):
            </Typography>
            {tableData
              ?.filter((preset) => selectedItems.includes(preset.dsp_id))
              .map((preset) => (
                <Typography
                  key={preset.dsp_id}
                  variant="body2"
                  sx={{ borderBottom: '1px solid #f0f0f0', padding: '4px 0' }}
                >
                  {preset.dsp_name || 'Unnamed Preset'}
                </Typography>
              ))}
            {selectedItems.length === 0 && (
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                No presets selected.
              </Typography>
            )}
          </Box>
          <CustomSelect
            label="To Channel"
            isMultiple={false}
            name="duplicateSelectChannel"
            value={duplicateSelectChannel}
            onChange={(e) => setDuplicateSelectChannel(e.target.value)}
            options={adminChannelsList?.map((list) => ({
              value: list.PUB_ID,
              label: list.PUB_NAME,
            }))}
            placeholder="Select Channel"
            minWidth={400}
          />
          <CustomButton
            variant="contained"
            color="primary"
            onClick={handleConfirmDuplicate}
            disabled={isDuplicating}
          >
            {isDuplicating ? 'Duplicating...' : 'Confirm'}
          </CustomButton>
        </Box>
      </ReusableModal>
    </>
  );
};

export default DocumentSizePresets;

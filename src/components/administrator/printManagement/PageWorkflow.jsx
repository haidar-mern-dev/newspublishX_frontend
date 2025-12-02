import { Box, CircularProgress } from '@mui/material';
import { useFormik } from 'formik';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import * as Yup from 'yup';

import { endPoints } from '../../../api/endpoints';
import { deleteApiCall, getApiCall } from '../../../api/methods';
import { PATHS } from '../../../routes/routePaths';
import { setDropdownAdminChannelsList } from '../../../store/actions/dropdownActions';
import { toggleItem } from '../../../utils/tableUtils';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomSelect, CustomButton } from '../../ui';

import AddEditDocumentSizePresetModal from './pageWorkflowModal/AddEditPageWorkflowModal';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Page Workflow', to: PATHS.PAGE_WORKFLOW },
];

// Yup Validation Schema
const validationSchema = Yup.object().shape({
  channel: Yup.object(),
  organization: Yup.object(),
  search: Yup.string(),
});

const data = [
  {
    id: 1,
    channel: { channel: 'Channel 1' },
    section: 'Section 1',
    template_type: 'Template Type 1',
    status: 'Active',
    nextStatus: 'Pending',
  },
  {
    id: 2,
    channel: { channel: 'Channel 2' },
    section: 'Section 2',
    template_type: 'Template Type 2',
    status: 'Inactive',
    nextStatus: 'Approved',
  },
  {
    id: 3,
    channel: { channel: 'Channel 3' },
    section: 'Section 3',
    template_type: 'Template Type 3',
    status: 'Pending',
    nextStatus: 'Rejected',
  },
  {
    id: 4,
    channel: null,
    section: 'Section 4',
    template_type: 'Template Type 4',
    status: 'Active',
    nextStatus: 'Pending',
  },
  {
    id: 5,
    channel: { channel: 'Channel 5' },
    section: null,
    template_type: 'Template Type 5',
    status: 'Inactive',
    nextStatus: 'Approved',
  },
];

const PageWorkflow = () => {
  const dispatch = useDispatch();
  const { adminChannelsList } = useSelector(
    (state) => state.dropdown.dropdownData
  );
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [tableData, setTableData] = useState(data);

  const [pagination, setPagination] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editID, setEditID] = useState(undefined);
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [sectionIds, setSectionIds] = useState([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);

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
      label: 'Channel',
      key: 'channel',
      type: 'text',
      render: (value) => value?.channel?.channel || 'N/A',
    },
    {
      label: 'Section',
      key: 'section',
      type: 'text',
      render: (value) => value?.section || 'N/A',
    },
    {
      label: 'Template Type',
      key: 'template_type',
      type: 'text',
      render: (value) => value?.template_type || 'N/A',
    },
    {
      label: 'Status',
      key: 'status',
      type: 'text',
      render: (value) => value?.status || 'N/A',
    },
    {
      label: 'Next Status',
      key: 'nextStatus',
      type: 'text',
      render: (value) => value?.nextStatus || 'N/A',
    },
  ];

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
      await deleteApiCall(endPoints.admin.deletePageWorkflow, payload);
      fetchTableData(params);
      toast.success(
        `Page workflow deleted successfully with IDs: ${deleteItem}`
      );
    } catch (error) {
      toast.error(
        `Unable to delete page workflow with IDs: ${deleteItem}`
      );
      console.error('Error deleting data:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
      setSelectedItems([]);
    }
  };

  const fetchTableData = async (params) => {
    try {
      setLoading(true);
      const res = await getApiCall(
        endPoints.admin.getPageWorkflow,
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

  const fetchChannelList = async () => {
    try {
      const res = await getApiCall(endPoints.admin.getAdminChannelsList);
      dispatch(setDropdownAdminChannelsList(res?.data));
    } catch (error) {
      console.log('something went wrong', error);
    }
  };
  // const handleDuplicate = () => {
  //   if (selectedItems.length === 0) {
  //     toast.error('Please select at least one preset.');
  //     return;
  //   }
  //   setDuplicateModalOpen(true);
  // };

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

  // useEffect(() => {
  //   fetchTableData(params);
  // }, [params]);

  useEffect(() => {
    if (adminChannelsList?.length === 0) fetchChannelList();
  }, []);

  const allIds = tableData.map((item) => item.id);

  return (
    <>
      <Header
        title="Page Workflow"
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
          {/* <CustomButton
            variant="contained"
            color="primary"
            size="medium"
            startIcon={<Plus size={14} />}
            onClick={handleDuplicate}
          >
            Duplicate
          </CustomButton> */}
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
                name="pageStatus"
                label="Page Status"
                // disabled={!(Object.keys(formik.values.channel).length > 0)}
                // value={formik.values.section}
                onChange={formik.handleChange}
                options={
                  [{
                    value: 'Active',
                    label: 'Active',
                  }]
                }
                minWidth={200}
              />
            </Box>
            {/* <Box className="privileges-col-v2">
              <CustomInput
                label="Preset name"
                id="search"
                name="search"
                placeholder="Search preset name"
                value={formik.values.search}
                onChange={formik.handleChange}
              />
            </Box> */}
            <Box className="privileges-col-button">
              <CustomButton
                // variant="outlined"
                color="primary"
                sx={{ marginTop: '27px' }}
                type="submit"
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? 'Searching...' : 'Search'}
              </CustomButton>
            </Box>

            {selectedItems.length > 0 && <Box className="">
              <CustomButton
                variant="outlined"
                // color="secondary"
                sx={{ marginTop: '51px' }}
                type="button"
                onClick={() => {
                  // formik.resetForm();
                  // handleReset();
                }}
              >
                Bulk Delete
              </CustomButton>
            </Box>}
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
            onEdit={(item) => {
              setEditID(item.dsp_id);
              setIsEdit(true);
              setAddEditModalOpen(true);
            }}
            onDelete={handleDelete}
            hasPagination={true}
            onCheckboxChange={(e, item) =>
              toggleItem(e, item.id, selectedItems, setSelectedItems, allIds)
            }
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
        message={`Are you sure you want to delete Author with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      
    </>
  );
};

export default PageWorkflow;

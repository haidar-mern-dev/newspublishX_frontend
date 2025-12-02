import { Box, CircularProgress } from '@mui/material';
import { useFormik } from 'formik';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import * as Yup from 'yup';

import { endPoints } from '../../../api/endpoints';
import { getApiCall } from '../../../api/methods';
import TableComponent from '../../../components/common/TableComponent';
import {
  CustomButton,
  CustomInput,
  CustomSelect,
} from '../../../components/ui';
import {
  setDropdownAdminChannelsList,
  setDropdownAdminOrganizationList,
} from '../../../store/actions/dropdownActions';

// Yup Validation Schema
const validationSchema = Yup.object().shape({
  channel: Yup.object(),
  organization: Yup.object(),
  search: Yup.string(),
});

const AuthorFinancials = () => {
  const dispatch = useDispatch();

  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [tableData, setTableData] = useState([]);
  const [pagination, setPagination] = useState([]);
  const [loading, setLoading] = useState(false);
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [remove, setRemove] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);

  const formik = useFormik({
    initialValues: {
      channel: {},
      organization: {},
      search: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      const transformedData = {
        channel_id: values.channel?.value,
        organizational_unit: values.organization?.value,
        search_criteria: values?.search,
        per_page: 10,
        page: 1,
      };

      setParams(transformedData);
      setSubmitting(false);
    },
  });

  const columns = [
    {
      label: 'Publication',
      key: 'publication',
      type: 'text',
      render: (value) => value?.publication || 'N/A',
    },
    {
      label: 'Status',
      key: 'status',
      type: 'text',
      render: (value) => value?.status || 'N/A',
    },
    {
      label: 'Date',
      key: 'date',
      type: 'text',
      render: (value) => value?.date || 'N/A',
    },
    {
      label: 'Action',
      key: 'action',
      render: () => {
        return (
          <CustomSelect
            options={[{ value: 'edit', label: 'Action' }]}
            onChange={() => {
              // if (e.value === 'edit') {
              //   handleEdit(value);
              // } else if (e.value === 'delete') {
              //   handleDelete(value);
              // }
            }}
            placeholder="Select Action"
          />
        );
      },
    },
  ];

  const data = [
    {
      publication: 'New York Times',
      status: 'Published',
      date: '2022-01-01',
    },
    {
      publication: 'The Guardian',
      status: 'Draft',
      date: '2022-02-15',
    },
    {
      publication: 'Wall Street Journal',
      status: 'Published',
      date: '2022-03-20',
    },
    {
      publication: 'The Washington Post',
      status: 'Pending Review',
      date: '2022-04-01',
    },
    {
      publication: 'Forbes',
      status: 'Published',
      date: '2022-05-10',
    },
  ];

  const handleDelete = (item) => {
    setDeleteItem(item.a_id);
    setIsDeleteModalOpen(true);
  };

  const fetchTableData = async (params) => {
    try {
      setLoading(true);
      const res = await getApiCall(
        endPoints.admin.getAuthorManagement,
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

  const fetchOrganizationList = async () => {
    try {
      const res = await getApiCall(endPoints.admin.getAdminOrganizationalList);
      dispatch(setDropdownAdminOrganizationList(res?.data));
    } catch (error) {
      console.log('something went wrong', error);
    }
  };

  // useEffect(() => {
  //   // fetchTableData(params);
  // }, [params]);

  return (
    <>
      <section className="privileges-box">
        {selectedItems.length === 0 ? (
          <form onSubmit={formik.handleSubmit}>
            <Box className="privileges-wrap-v2">
              <Box className="privileges-col-v2">
                <CustomSelect
                  isMultiple={false}
                  name="channel"
                  label="Month"
                  value={formik.values.channel}
                  onChange={formik.handleChange}
                  options={[
                    {
                      value: 'all',
                      label: 'All',
                    },
                  ]}
                  minWidth={200}
                />
              </Box>
              <Box className="privileges-col-v2">
                <CustomSelect
                  isMultiple={false}
                  name="organization"
                  label="Year"
                  value={formik.values.organization}
                  onChange={formik.handleChange}
                  options={[
                    {
                      value: 'all',
                      label: 'All',
                    },
                  ]}
                  minWidth={200}
                />
              </Box>
              <Box className="privileges-col-v2">
                <CustomInput
                  label="Search"
                  id="search"
                  name="search"
                  // placeholder="Search author name"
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
                  {formik.isSubmitting ? 'Searching...' : 'Lock Period'}
                </CustomButton>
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
              onClick={() => {}}
              sx={{ marginRight: '10px' }}
            >
              Deactivate
            </CustomButton>
            <CustomButton
              variant="contained"
              color="primary"
              size="medium"
              startIcon={<Plus size={14} />}
              onClick={() => {
                // if (selectedItems?.length === 0) {
                //   toast.error('Select Authors For Publications');
                // } else {
                //   setRemove(false);
                //   setAddPublicationModalOpen(true);
                // }
              }}
              sx={{ marginRight: '10px' }}
            >
              Add To Publications
            </CustomButton>
            <CustomButton
              variant="contained"
              color="primary"
              size="medium"
              startIcon={<Plus size={14} />}
              onClick={() => {
                // if (selectedItems?.length === 0) {
                //   toast.error('Select Authors to remove from Publications');
                // } else {
                //   setRemove(true);
                //   setAddPublicationModalOpen(true);
                // }
              }}
              sx={{ marginRight: '10px' }}
            >
              Remove From Publications
            </CustomButton>
          </Box>
        )}

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <CircularProgress />
          </div>
        ) : (
          <TableComponent
            columns={columns}
            data={data}
            hasAction={false}
            hasCheckbox={false}
            onEdit={() => {
              setIsEdit(true);
              setAddEditModalOpen(true);
            }}
            onDelete={handleDelete}
            hasPagination={true}
          />
        )}
      </section>
      {/* <ImportModal
        isModalOpen={importModalOpen}
        setIsModalOpen={setImportModalOpen}
      /> */}
      {/* <AuthorsPublicationsModal
        isModalOpen={addPublicationModalOpen}
        setIsModalOpen={setAddPublicationModalOpen}
        forRemove={remove}
        ids={selectedItems}
      />
      <MergeAuthorModal
        isModalOpen={mergeAuthorModalOpen}
        setIsModalOpen={setMergeAuthorModalOpen}
      />
      <AddEditAuthorModal
        key="addEdit"
        isModalOpen={addEditModalOpen}
        setIsModalOpen={setAddEditModalOpen}
        isEdit={isEdit}
      /> */}
      {/* <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Author with ID: ${deleteItem}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      /> */}
    </>
  );
};

export default AuthorFinancials;

import { Box, Button, InputLabel } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import { Plus } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Formik, Form } from 'formik';

import { endPoints } from '../../api/endpoints';
import {
  deleteApiCall,
  getApiCall,
  postApiCall,
  putApiCall,
} from '../../api/methods';
import Header from '../../components/common/Header';
import ReusableModal from '../../components/common/ReusableModal';
import TableComponent from '../../components/common/TableComponent';
import CustomButton from '../../components/form/Button';
import ColorPicker from '../../components/form/ColorPicker';
import ConfirmationModal from '../../components/popups/Common/ConfirmationModal';
import { CustomInput } from '../../components/ui';
import { PATHS } from '../../routes/routePaths';
import { rgbaToHex } from '../../utils/argbToHax';

const breadcrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'News Status', to: PATHS.NEWS_STATUS },
];

const columns = [
  {
    label: 'News ID',
    key: 'ns_id',
    type: 'text',
    render: (value) => value.ns_id,
  },
  {
    label: 'Name',
    key: 'ns_name',
    type: 'text',
    render: (value) => value.ns_name,
  },
  {
    label: 'Secondary Language Translation',
    key: 'ns_info',
    type: 'text',
    render: (value) => value.ns_info,
  },
  {
    label: 'Color',
    key: 'ns_color',
    type: 'customHtml',
    render: (value) => {
      return (
        <Box style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '20px',
              height: '20px',
              backgroundColor: value.ns_color,
              borderRadius: '25%',
            }}
          ></div>
          <span>{value.ns_color}</span>
        </Box>
      );
    },
  },
  {
    label: 'Order',
    key: 'ns_order',
    type: 'text',
    render: (value) => value.ns_order,
  },
];

const initialFormData = {
  statusId: '',
  status: '',
  secondaryLanguageTranslation: '',
  order: '',
  color: '#000000',
};

const NewsStatus = () => {
  const [tableData, setTableData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = React.useState(initialFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [params, setParams] = useState({
    per_page: 10,
    page: 1,
  });
  const [pagination, setPagination] = useState([]);

  const refetchData = async () => {
    setLoading(true);
    try {
      const { data, pagination } = await getApiCall(
        endPoints.admin.getNewsStatus,
        params,
        true
      );
      setTableData(data);
      setPagination(pagination);
    } catch (error) {
      console.error('Error fetching table data: API response failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setFormData({
      statusId: item.ns_id || '',
      status: item.ns_name || '',
      secondaryLanguageTranslation: item.ns_info || '',
      order: item.ns_order || '',
      color: item.ns_color || '#000000',
    });
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDelete = (item) => {
    setDeleteItem(item);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    const payload = {
      ns_id: deleteItem.ns_id,
    };

    try {
      const response = await deleteApiCall(
        endPoints.admin.deleteNewsStatus,
        payload
      );

      if (response?.success) {
        setIsDeleteModalOpen(false);
        setDeleteItem(null);
        await refetchData();
      } else {
        console.error('Error in response:', response.message);
      }
    } catch (error) {
      console.error('Error deleting data:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
  };

  const handleOpenModal = () => {
    setFormData(initialFormData);
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
  };

  useEffect(() => {
    refetchData();
  }, [params]);

  const LabelStyle = {
    marginRight: 2,
    marginBottom: '4px',
  };

  return (
    <>
      <Header title="News Status" breadcrumbs={breadcrumbs}>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={handleOpenModal}
        >
          Add New test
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
              onEdit={handleEdit}
              onDelete={handleDelete}
              hasCheckbox={false}
              hasPagination={true}
              currentPage={params.page}
              totalPages={pagination?.total_pages}
              onPageChange={(event, page) => {
                event.preventDefault();
                setParams({ ...params, page });
              }}
              itemsPerPage={pagination?.per_page}
              totalItems={pagination?.total_items}
            />
          )}
        </div>
      </section>
      <ReusableModal
        open={isModalOpen}
        title={isEditing ? 'Edit News Status' : 'Add New News Status'}
        handleClose={handleCloseModal}
      >
        <Formik
          enableReinitialize
          initialValues={formData}
          validate={(values) => {
            const errors = {};
            // ns_id is optional now (removed required check)
            if (!values.status) {
              errors.status = 'Required';
            }
            if (!values.secondaryLanguageTranslation) {
              errors.secondaryLanguageTranslation = 'Required';
            }
            if (!values.order && values.order !== 0) {
              errors.order = 'Required';
            } else if (!/^\d+$/.test(String(values.order))) {
              errors.order = 'Order must be a number';
            }
            if (!values.color) {
              errors.color = 'Required';
            }
            return errors;
          }}
          onSubmit={async (values, { setSubmitting }) => {
            setSubmitting(true);
            setLoading(true);
            // only include ns_id when provided (optional)
            const payload = {
              ns_name: values.status,
              ns_info: values.secondaryLanguageTranslation,
              ns_order: values.order,
              ns_color: rgbaToHex(values.color),
            };
            if (values.statusId) {
              payload.ns_id = values.statusId;
            }

            try {
              const apiCall = isEditing
                ? putApiCall(endPoints.admin.updateNewsStatus, payload)
                : postApiCall(endPoints.admin.addNewsStatus, payload);

              const response = await apiCall;
              if (response?.success) {
                setIsModalOpen(false);
                setIsEditing(false);
                await refetchData();
              } else {
                console.error(
                  isEditing ? 'Error updating data:' : 'Error saving data:',
                  response?.message
                );
              }
            } catch (error) {
              console.error(
                isEditing ? 'Error updating data:' : 'Error saving data:',
                error
              );
            } finally {
              setSubmitting(false);
              setLoading(false);
            }
          }}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            setFieldValue,
            isSubmitting,
          }) => (
            <Form>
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
                    id="statusId"
                    name="statusId"
                    label={'News ID'}
                    value={values.statusId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    variant="outlined"
                    /* ns_id is optional — removed required prop */
                    error={touched.statusId && Boolean(errors.statusId)}
                    helperText={touched.statusId && errors.statusId}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
                  <CustomInput
                    id="status"
                    name="status"
                    label={'Name'}
                    value={values.status}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    variant="outlined"
                    required
                    error={touched.status && Boolean(errors.status)}
                    helperText={touched.status && errors.status}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
                  <CustomInput
                    id="secondaryLanguageTranslation"
                    name="secondaryLanguageTranslation"
                    label={'Secondary Language Translation'}
                    value={values.secondaryLanguageTranslation}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    variant="outlined"
                    required
                    error={
                      touched.secondaryLanguageTranslation &&
                      Boolean(errors.secondaryLanguageTranslation)
                    }
                    helperText={
                      touched.secondaryLanguageTranslation &&
                      errors.secondaryLanguageTranslation
                    }
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
                  <CustomInput
                    id="Order"
                    name="order"
                    label={'Name'}
                    value={values.order}
                    onChange={(e) =>
                      // ensure only digits are entered into Formik value
                      handleChange({
                        target: {
                          name: 'order',
                          value: e.target.value.replace(/[^0-9]/g, ''),
                        },
                      })
                    }
                    onBlur={handleBlur}
                    fullWidth
                    variant="outlined"
                    type="number"
                    required
                    error={touched.order && Boolean(errors.order)}
                    helperText={touched.order && errors.order}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px 32px' }}>
                  <ColorPicker
                    label="Select Color*"
                    name="color"
                    value={values.color}
                    onChange={(e) => setFieldValue('color', e.target.value)}
                  />
                  {touched.color && errors.color && (
                    <div
                      style={{
                        color: '#d32f2f',
                        fontSize: '0.75rem',
                        marginTop: 6,
                      }}
                    >
                      {errors.color}
                    </div>
                  )}
                </Box>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
                <Button
                  variant="contained"
                  color="primary"
                  size="medium"
                  type="submit"
                  disabled={isSubmitting || loading}
                >
                  Save
                </Button>
              </Box>
            </Form>
          )}
        </Formik>
      </ReusableModal>
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete Status ID: ${deleteItem?.ns_id}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
    </>
  );
};

export default NewsStatus;

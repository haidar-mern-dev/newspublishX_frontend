import { Box, CircularProgress } from '@mui/material';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { endPoints } from '../../../../api/endpoints';
import {
  getApiCallSafe,
  postApiCallSafe,
  putApiCallSafe,
} from '../../../../api/methods';
import { setDropdownChannelsList } from '../../../../store/actions/dropdownActions';
import ReusableModal from '../../../common/ReusableModal';
import { CustomButton, CustomInput, CustomSelect } from '../../../ui';

const AddEditModal = ({
  isModalOpen,
  setIsModalOpen,
  isEdit,
  id,
  fetchData,
}) => {
  const dispatch = useDispatch();
  const { channels } = useSelector((state) => state.dropdown.dropdownData);

  const [loading, setLoading] = useState(false);
  const [componentList, setComponentList] = useState([]);

  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    secondary_name: Yup.string().required('Secondary name is required'),
    component: Yup.object().nullable().required('Component is required'),
    order: Yup.number().required('Order is required'),
    publication_ids: Yup.array().min(1, 'At least one publication is required'),
  });

  const formik = useFormik({
    initialValues: {
      order: '',
      name: '',
      secondary_name: '',
      component: '',
      publication_ids: [],
    },
    validationSchema: validationSchema,

    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      const params = { ...values };
      params.publication_ids = values.publication_ids.map((item) => item.value);
      params.component = values.component.value;

      const res = await (isEdit
        ? putApiCallSafe(endPoints.admin.updateComponentsEditor, {
            ...params,
            id,
          })
        : postApiCallSafe(endPoints.admin.addComponentsEditor, params));

      if (res?.success) {
        toast.success(
          isEdit
            ? 'Component editor updated successfully'
            : 'Component editor added successfully'
        );
        setIsModalOpen(false);
        formik.resetForm();
        fetchData();
      } else {
        toast.error(
          isEdit
            ? 'Something went wrong while updating component editor'
            : 'Something went wrong while adding component editor'
        );
      }
      setSubmitting(false);
    },
  });

  const fetchDataById = async (id) => {
    setLoading(true);
    const res = await getApiCallSafe(endPoints.admin.showComponentsEditor, {
      id: id,
    });
    if (res?.success) {
      formik.setValues({
        id: res?.data?.cec_id,
        name: res?.data?.cec_name,
        order: res?.data?.cec_order,
        secondary_name: res?.data?.cec_secondary_name,
        component: res?.data?.cec_component
          ? { value: res?.data?.cec_component, label: res?.data?.cec_component }
          : '',
        publication_ids: res?.data?.cec_publication.map((item) => ({
          value: item.PUB_ID,
          label: item.PUB_NAME,
        })),
      });
    } else {
      toast.error('Something went wrong while fetching section data');
    }
    setLoading(false);
  };

  const fetchChannel = async () => {
    const res = await getApiCallSafe(endPoints.storiesPrepare.publications);
    if (res?.success) {
      dispatch(setDropdownChannelsList(res?.data));
    } else {
      toast.error('Something went wrong while fetching channels');
    }
  };

  const FetchComponentTypesList = async () => {
    const response = await getApiCallSafe(endPoints.admin.componentTypesList);
    if (response?.success) {
      setComponentList(response?.data);
    } else {
      toast.error('Unable to fetch component types list');
    }
  };

  useEffect(() => {
    if (channels?.length === 0) fetchChannel();
    if (componentList?.length === 0) FetchComponentTypesList();
  }, []);

  useEffect(() => {
    if (isEdit) {
      fetchDataById(id);
    }
  }, [isEdit]);

  return (
    <ReusableModal
      bottomPadding={true}
      open={isModalOpen}
      handleClose={() => {
        setIsModalOpen(false);
        formik.resetForm();
      }}
      title={`${isEdit ? 'Edit' : 'Add New'} Sections Management`}
    >
      <Box className="formPad noPad">
        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <form onSubmit={formik.handleSubmit}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box
                sx={{
                  display: 'flex',
                  marginTop: '0 -6px 0 ',
                  width: '100%',
                  flexWrap: 'wrap',
                }}
              >
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="Order"
                    id="order"
                    name="order"
                    type="number"
                    required
                    value={formik.values.order}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.order && Boolean(formik.errors.order)}
                    helperText={formik.touched.order && formik.errors.order}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="Name"
                    id="name"
                    required
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.name && Boolean(formik.errors.name)}
                    helperText={formik.touched.name && formik.errors.name}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="Secondary Name"
                    id="secondary_name"
                    name="secondary_name"
                    required
                    value={formik.values.secondary_name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.secondary_name &&
                      Boolean(formik.errors.secondary_name)
                    }
                    helperText={
                      formik.touched.secondary_name &&
                      formik.errors.secondary_name
                    }
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    label="Component"
                    name="component"
                    value={formik.values.component}
                    required
                    onChange={formik.handleChange}
                    options={componentList?.map((list) => ({
                      value: list.key,
                      label: list.name,
                    }))}
                    placeholder="Select Component"
                    helperText={
                      formik.touched.component && formik.errors.component
                    }
                    error={
                      formik.touched.component &&
                      Boolean(formik.errors.component)
                    }
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    label="Channel"
                    isMultiple={true}
                    name="publication_ids"
                    required
                    value={formik.values.publication_ids}
                    onChange={formik.handleChange}
                    options={channels?.map((channel) => ({
                      value: channel.PUB_ID,
                      label: channel.PUB_NAME,
                    }))}
                    placeholder="Select channels"
                    error={
                      formik.touched.publication_ids &&
                      Boolean(formik.errors.publication_ids)
                    }
                    helperText={
                      formik.touched.publication_ids &&
                      formik.errors.publication_ids
                    }
                  />
                </Box>
                <Box
                  className="formActions"
                  sx={{
                    position: 'sticky',
                    bottom: 0,
                    backgroundColor: '#fff',
                    padding: '5px 0px 24px  0px',
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: '10px',
                    width: '100%',
                  }}
                >
                  <CustomButton
                    variant="contained"
                    color="primary"
                    size="medium"
                    type="submit"
                    disabled={formik.isSubmitting}
                  >
                    {formik.isSubmitting ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : isEdit ? (
                      'Update'
                    ) : (
                      'Add'
                    )}
                  </CustomButton>
                </Box>
              </Box>
            </Box>
          </form>
        )}
      </Box>
    </ReusableModal>
  );
};

AddEditModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
  id: PropTypes.number || PropTypes.string,
  fetchData: PropTypes.func,
};

export default AddEditModal;

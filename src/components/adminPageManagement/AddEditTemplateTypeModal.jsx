import { Box, CircularProgress } from '@mui/material';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { endPoints } from '../../api/endpoints';
import { postApiCall, putApiCall } from '../../api/methods';
import ReusableModal from '../common/ReusableModal';
import * as UiComponents from '../ui';

const AddEditTemplateTypeModal = ({ isModalOpen, setIsModalOpen, isEdit, refetchData, editItem, setEditItem }) => {

  useEffect(() => {
    if (isEdit) {
      formik.setValues({
        template: editItem?.template_type_name || "",
        translation: editItem?.secondary_language || "",
        order: editItem?.tt_order || null,
      });
    }
  }, [editItem]);

  const validationSchema = Yup.object().shape({
    template: Yup.string().required('Template is required'),
    translation: Yup.string().required('Translation is required'),
    order: Yup.number().required('Order is required'),
  });

  const formik = useFormik({
    initialValues: {
      template: '',
      translation: '',
      order: null,
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);
        const transformedData = {
          name: values.template,
          secondary_language: values.translation,
          order: values.order
        };
        if (isEdit) {
          await putApiCall(endPoints.admin.updateTemplate, { ...transformedData, id: editItem?.id });
          toast.success('Group Edit successfully');
        } else {
          await postApiCall(endPoints.admin.addTemplate, transformedData);
          toast.success('New Group added successfully');
        }
        refetchData({
          per_page: 10,
          page: 1,
        });
        setSubmitting(false);
        setIsModalOpen(false);
        resetForm();
      } catch (error) {
        toast.error('Something went wrong');
        setSubmitting(false);
        console.log('something went wrong', error);
      }
    },
  });

  const handleClose = () => {
    setIsModalOpen(false);
    setEditItem(null);
    formik.resetForm();
  };

  return (
    <div>
      <ReusableModal
        open={isModalOpen}
        handleClose={handleClose}
        title={`${isEdit ? 'Edit' : 'Add New'} Template Type`}
      >
        <Box className="formPad noPad">
          {formik.isSubmitting ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height="300px"
            >
              <CircularProgress />
            </Box>
          ) : (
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
                  <UiComponents.CustomInput
                    label="Template Type Name"
                    id="template"
                    name="template"
                    value={formik.values.template}
                    onChange={formik.handleChange}
                    error={formik.touched.template && formik.errors.template}
                    helperText={formik.touched.template && formik.errors.template}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <UiComponents.CustomInput
                    label="Secondary Language Translation"
                    id="translation"
                    name="translation"
                    value={formik.values.translation}
                    onChange={formik.handleChange}
                    error={formik.touched.translation && formik.errors.translation}
                    helperText={formik.touched.translation && formik.errors.translation}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <UiComponents.CustomInput
                    label="Order"
                    id="order"
                    name="order"
                    type="number"
                    value={formik.values.order}
                    onChange={formik.handleChange}
                    error={formik.touched.order && formik.errors.order}
                    helperText={formik.touched.order && formik.errors.order}
                  />
                </Box>
              </Box>
              <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
                <UiComponents.CustomButton
                  variant="contained"
                  color="primary"
                  type="submit"
                  disabled={formik.isSubmitting}
                  onClick={formik.handleSubmit}
                >
                  {formik.isSubmitting ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : isEdit ? (
                    'Edit'
                  ) : (
                    'Add'
                  )}
                </UiComponents.CustomButton>
              </Box>
            </Box>
          )}
        </Box>
      </ReusableModal>
    </div>
  );
};

AddEditTemplateTypeModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
  refetchData: PropTypes.func.isRequired,
  editItem: PropTypes.any,
  setEditItem: PropTypes.func,
};

export default AddEditTemplateTypeModal;

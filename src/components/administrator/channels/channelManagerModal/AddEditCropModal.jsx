import { Box, CircularProgress, Grid } from '@mui/material';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { endPoints } from '../../../../api/endpoints';
import { postApiCallSafe, putApiCallSafe } from '../../../../api/methods';
import ReusableModal from '../../../common/ReusableModal';
import { CustomButton, CustomCheckbox, CustomInput } from '../../../ui';

const AddEditCropModal = ({
  isModalOpen,
  setIsModalOpen,
  isEdit,
  id,
  fetchCropManager,
  editData,
}) => {
  const isSaving = false;

  const validationSchema = Yup.object().shape({
    label: Yup.string().required('Label is required'),
    width: Yup.number().positive().required('Width is required'),
    height: Yup.number().positive().required('Height is required'),
    is_default: Yup.boolean(),
  });

  const formik = useFormik({
    initialValues: {
      publication_id: Number(id),
      label: '',
      width: '',
      height: '',
      is_default: false,
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      let res = null
      if (isEdit) {
        res = await putApiCallSafe(endPoints.admin.updateCropManager, values);
      } else {
        res = await postApiCallSafe(endPoints.admin.addCropManager, values);
      }

      if (res?.success) {
        if (isEdit) {
          toast.success('Crop manager updated successfully');
        } else {
          toast.success('Crop manager added successfully');
        }
        setIsModalOpen(false);
        fetchCropManager();
        formik.resetForm();
      } else {
        toast.error("Something went wrong while adding crop manager");
      }
      setSubmitting(false);
    },
  });

  useEffect(() => {
    if (isEdit) {
      formik.setValues({
        publication_id: Number(id),
        id: editData?.ics_id,
        label: editData?.ics_label,
        width: editData?.ics_width,
        height: editData?.ics_height,
        is_default: editData?.ics_is_default,
      });
    }
  }, [editData, isEdit]);


  return (
    <ReusableModal
      open={isModalOpen}
      bottomPadding={true}
      handleClose={() => setIsModalOpen(false)}
      title={isEdit ? 'Edit Crop Manager' : 'Add New Crop Manager'}
    >
      <form onSubmit={formik.handleSubmit}>
        <Box className="formPad noPad">
          {isSaving ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height="300px"
            >
              <CircularProgress />
            </Box>
          ) : (
            <>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <CustomInput
                    label="Label"
                    name="label"
                    value={formik.values.label}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.label && Boolean(formik.errors.label)}
                    helperText={formik.touched.label && formik.errors.label}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <CustomInput
                    label="Width"
                    name="width"
                    value={formik.values.width}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.width && Boolean(formik.errors.width)}
                    helperText={formik.touched.width && formik.errors.width}
                    type='number'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <CustomInput
                    label="Height"
                    name="height"
                    value={formik.values.height}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.height && Boolean(formik.errors.height)}
                    helperText={formik.touched.height && formik.errors.height}
                    type='number'
                  />
                </Grid>
                <Grid item xs={12} md={6} sx={{ mt: 6.5 }}>
                  <CustomCheckbox
                    label="Is Default"
                    name="is_default"
                    onChange={formik.handleChange}
                    checked={formik.values.enable_fck_editor}
                  />
                </Grid>
              </Grid>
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
                  disabled={isSaving}
                >
                  {isSaving ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    'Save'
                  )}
                </CustomButton>
              </Box>
            </>
          )}
        </Box>
      </form>
    </ReusableModal>
  );
};

AddEditCropModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool,
  id: PropTypes.number,
  fetchCropManager: PropTypes.func,
  editData: PropTypes.object,
};

export default AddEditCropModal;

import { Box, CircularProgress, Grid } from "@mui/material";
import { useFormik } from 'formik';
import PropTypes from "prop-types";
import { toast } from 'sonner';
import * as Yup from 'yup';
import { endPoints } from "../../../../api/endpoints";
import {  postApiCallSafe } from "../../../../api/methods";
import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomCheckbox, CustomInput } from "../../../ui";

const DuplicateUserModal = ({ isModalOpen, setIsModalOpen, fetchTableData, id }) => {
  const validationSchema = Yup.object().shape({
    user_name: Yup.string().max(50, 'User Name must be 50 characters or less')
      .required('User Name is required'),
    password: Yup.string()
      .required('Password is required')
      .matches(
        // eslint-disable-next-line no-useless-escape
        /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])(?!.*\s).{8,}$/,
        'Password must be at least 8 characters, include letters, numbers, and symbols, and contain no spaces'
      ),
    password_confirmation: Yup.string()
      .required('Password Confirmation is required')
      .oneOf([Yup.ref('password'), null], 'Passwords must match'),
    first_name: Yup.string().required('First Name is required'),
    last_name: Yup.string().required('Last Name is required'),
  });

  const formik = useFormik({
    initialValues: {
      user_name: '',
      password: '',
      password_confirmation: '',
      first_name: '',
      last_name: '',
      show_in_assign: false,
      is_author: false,
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      const payload = {
        ...values,
        user_id: id,
        show_in_assign: Boolean(values.show_in_assign),
        is_author: Boolean(values.is_author),
      }
      const response = await postApiCallSafe(endPoints.admin.duplicateUser, payload);
      if (response?.success) {
        toast.success('User duplicate successfully');
        fetchTableData();
        setIsModalOpen(false);
        resetForm();
      } else {
        toast.error('Something went wrong while duplicating User');
      }
      setSubmitting(false);
    },
  });

  const handleClose = () => {
    setIsModalOpen(false);
    formik.resetForm();
  };

  return (
    <div>
      <ReusableModal
        open={isModalOpen}
        handleClose={handleClose}
        title={"Duplicate User"}
      >
        <form onSubmit={formik.handleSubmit}>
          <Box className="formPad noPad">
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box
                sx={{
                  display: 'flex',
                  marginTop: '0 -6px 0 ',
                  width: '100%',
                  flexWrap: 'wrap',
                }}
              >
                <Grid container spacing={8}>
                 
                  <Grid item xs={6}>
                    <CustomInput
                      label="User Name"
                      id="user_name"
                      name="user_name"
                      value={formik.values.user_name}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.user_name &&
                        Boolean(formik.errors.user_name)
                      }
                      helperText={
                        formik.touched.user_name && formik.errors.user_name
                      }
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomInput
                      label="Password"
                      id="password"
                      name="password"
                      type={'password'}
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.password &&
                        Boolean(formik.errors.password)
                      }
                      helperText={
                        formik.touched.password && formik.errors.password
                      }
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomInput
                      label="Retype Password"
                      id="password_confirmation"
                      name="password_confirmation"
                      type={'password'}
                      value={formik.values.password_confirmation}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.password_confirmation &&
                        Boolean(formik.errors.password_confirmation)
                      }
                      helperText={
                        formik.touched.password_confirmation && formik.errors.password_confirmation
                      }
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomInput
                      label="First name"
                      id="first_name"
                      name="first_name"
                      type={'text'}
                      value={formik.values.first_name}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.first_name &&
                        Boolean(formik.errors.first_name)
                      }
                      helperText={
                        formik.touched.first_name && formik.errors.first_name
                      }
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomInput
                      label="Last name"
                      id="last_name"
                      name="last_name"
                      type={'text'}
                      value={formik.values.last_name}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.last_name &&
                        Boolean(formik.errors.last_name)
                      }
                      helperText={
                        formik.touched.last_name && formik.errors.last_name
                      }
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomCheckbox
                      label="Show in Assign"
                      name="show_in_assign"
                      checked={formik.values.show_in_assign}
                      onChange={formik.handleChange}
                    />
                  </Grid>

                  <Grid item xs={6}>
                    <CustomCheckbox
                      label="Is Author"
                      name="is_author"
                      checked={formik.values.is_author}
                      onChange={formik.handleChange}
                    />
                  </Grid>
                </Grid>

              </Box>
              <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
                <CustomButton
                  variant="contained"
                  color="primary"
                  size="medium"
                  type="submit"
                  disabled={formik.isSubmitting}
                  onClick={formik.handleSubmit}
                >
                  {formik.isSubmitting ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    "Duplicate"
                  )}
                </CustomButton>
              </Box>
            </Box>
          </Box>
        </form>
      </ReusableModal>
    </div>
  )
}

DuplicateUserModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  fetchTableData: PropTypes.func.isRequired,
  id: PropTypes.number.isRequired || PropTypes.string.isRequired,
};

export default DuplicateUserModal
import { Box, Card, Divider, Grid } from '@mui/material';
import { useFormik } from 'formik';
import { useSelector, useDispatch } from 'react-redux';

import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';

import Header from '../../../../components/common/Header';
import {
  CustomButton,
  CustomInput,
  CustomSelect,
} from '../../../../components/ui';
import { PATHS } from '../../../../routes/routePaths';

const ContractAddEdit = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isEdit } = useSelector((state) => state.userManagementAddEdit);

  const breadCrumbs = [
    { label: 'Author Management', to: PATHS.AUTHORS_LIST },
    { label: 'Contract', to: `${PATHS.EDIT_AUTHOR}#contracts` },
    { label: isEdit ? 'Edit Contract' : 'Add New Contract' },
  ];

  const validationSchema = Yup.object().shape({
    role: Yup.object().required('Role is required'),
    user: Yup.object().required('Page Status is required'),
    type: Yup.object().required('Action Status is required'),
  });

  const formik = useFormik({
    initialValues: {
      role: '',
      pageStatus: '',
      actionStatus: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      const params = {
        role_id: values.role?.value || null,
        page_status_id: values.pageStatus?.value || null,
        action_status_id: values.actionStatus?.value || null,
      };

      try {
        // const response = await api.AuthorsManagement.search(params);
        console.log('Search Results:', params);
      } catch (error) {
        console.error('Search failed:', error);
      } finally {
        // setSubmitting(false);
      }
    },
  });

  return (
    <>
      <Header
        title={`${isEdit ? 'Edit Contract' : 'Add New Contract'}`}
        breadcrumbs={breadCrumbs}
      >
        <Box sx={{ display: 'flex', gap: 2 }}>
          <CustomButton
            variant="outlined"
            // color="primary"
            // size="large"
            onClick={() => {
              // dispatch(setEdit(false))
              navigate(`${PATHS.EDIT_AUTHOR}#contracts`);
            }}
          >
            Discard Changes
          </CustomButton>
          <CustomButton
            color="primary"
            // size="large"
            // sx={{ margin: "24px 0px" }}
            type="submit"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? 'Saving...' : 'Save'}
          </CustomButton>
        </Box>
      </Header>

      <Box>
        <Box sx={{ overflowY: 'auto' }}>
          <form onSubmit={formik.handleSubmit}>
            <Card
              sx={{
                background: 'white',
                padding: '12px 20px',
                marginBottom: '16px',
              }}
              id="generalInfo"
            >
              <CustomSelect
                isMultiple={false}
                name="role"
                label="Action"
                value={formik.values.role}
                required={true}
                // onChange={(option) => formik.setFieldValue("role", option)}
                onChange={formik.handleChange}
                options={[{ value: 1, label: 'Action' }]}
                minWidth={200}
                maxWidth={250}
                error={formik.touched.role && formik.errors.role}
              />
              <Divider sx={{ margin: '12px 0px' }} />
              <Grid container spacing={8}>
                <Grid item xs={6}>
                  <CustomSelect
                    isMultiple={false}
                    name="role"
                    label="Channel"
                    // value={formik.values.role}
                    required={true}
                    // onChange={(option) => formik.setFieldValue("role", option)}
                    onChange={formik.handleChange}
                    options={[{ value: 1, label: 'Action' }]}
                    // minWidth={200}
                    // maxWidth={250}
                    error={formik.touched.role && formik.errors.role}
                  />
                </Grid>
                <Grid item xs={6}>
                  <CustomSelect
                    isMultiple={false}
                    name="section"
                    label="Section"
                    value={formik.values.role}
                    required={true}
                    // onChange={(option) => formik.setFieldValue("role", option)}
                    onChange={formik.handleChange}
                    options={[{ value: 1, label: 'Action' }]}
                    // minWidth={200}
                    // maxWidth={250}
                    error={formik.touched.role && formik.errors.role}
                  />
                </Grid>
                <Grid item xs={6}>
                  <CustomSelect
                    isMultiple={false}
                    name="criteria"
                    label="Criteria"
                    value={formik.values.criteria}
                    required={true}
                    // onChange={(option) => formik.setFieldValue("role", option)}
                    onChange={formik.handleChange}
                    options={[{ value: 1, label: 'Criteria' }]}
                    // minWidth={200}
                    // maxWidth={250}
                    // error={formik.touched.role && formik.errors.role}
                  />
                </Grid>
                <Grid item xs={6}>
                  <CustomInput
                    label="Page Number"
                    id="email"
                    name="pageNumber"
                    // required={true}
                    type={'number'}
                    // value={formik.values.email}
                    // onChange={formik.handleChange}
                    // onBlur={formik.handleBlur}
                    // error={
                    //   formik.touched.email && Boolean(formik.errors.email)
                    // }
                    // helperText={formik.touched.email && formik.errors.email}
                  />
                </Grid>
                <Grid item xs={6}>
                  <CustomInput
                    label="Range"
                    id="firstName"
                    name="firstName"
                    // required={true}
                    // type={'text'}
                    // value={formik.values.firstName}
                    // onChange={formik.handleChange}
                    // onBlur={formik.handleBlur}
                    // error={
                    //   formik.touched.firstName &&
                    //   Boolean(formik.errors.firstName)
                    // }
                    // helperText={
                    //   formik.touched.firstName && formik.errors.firstName
                    // }
                  />
                </Grid>
                <Grid item xs={6}>
                  <CustomSelect
                    isMultiple={false}
                    name="order"
                    label="Order"
                    value={formik.values.order}
                    required={true}
                    // onChange={(option) => formik.setFieldValue("role", option)}
                    onChange={formik.handleChange}
                    options={[{ value: 1, label: 'Order' }]}
                    // minWidth={200}
                    // maxWidth={250}
                    // error={formik.touched.role && formik.errors.role}
                  />
                </Grid>

                <Grid item xs={6}>
                  <CustomInput
                    label="Price Per Page"
                    id="pricePerPage"
                    name="pricePerPage"
                    required={false}
                    type={'number'}
                    value={formik.values.pricePerPage}
                    onChange={formik.handleChange}
                    // onBlur={formik.handleBlur}
                    // error={
                    //   formik.touched.mobile && Boolean(formik.errors.mobile)
                    // }
                    // helperText={
                    //   formik.touched.mobile && formik.errors.mobile
                    // }
                  />
                </Grid>
                <Grid item xs={6}>
                  <CustomInput
                    label="Price"
                    id="price"
                    name="price"
                    // required={true}
                    type={'number'}
                    // value={formik.values.firstName}
                    // onChange={formik.handleChange}
                    // onBlur={formik.handleBlur}
                    // error={
                    //   formik.touched.firstName &&
                    //   Boolean(formik.errors.firstName)
                    // }
                    // helperText={
                    //   formik.touched.firstName && formik.errors.firstName
                    // }
                  />
                </Grid>
                {/* <Grid item xs={6}>
                  <CustomCheckbox
                    label="Special User"
                    name="specialUser"
                  // checked={}
                  // onChange={(e) => setApplyOriginalSection(e.target.checked)}
                  />
                </Grid> */}
              </Grid>
            </Card>
          </form>
        </Box>
      </Box>
    </>
  );
};

export default ContractAddEdit;

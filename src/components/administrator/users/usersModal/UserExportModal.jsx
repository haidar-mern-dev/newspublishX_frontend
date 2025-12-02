import { Box, CircularProgress, Grid } from '@mui/material';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { endPoints } from '../../../../api/endpoints';
import { getApiCallSafe, postApiCallSafe } from '../../../../api/methods';
import { getPublications, getSection } from '../../../../api/stories';
import {
  setDropdownChannelsList,
  setDropdownSectionList,
  setNonAdminSubSectionList,
  setUserList,
} from '../../../../store/actions/dropdownActions';
import ReusableModal from '../../../common/ReusableModal';
import { CustomButton, CustomInput, CustomSelect } from '../../../ui';

const UserExportModal = ({ isModalOpen, setIsModalOpen }) => {
  const { users, sections, roles, channels } = useSelector(
    (state) => state.dropdown.dropdownData
  );

  const { subSections } = useSelector(
    (state) => state.dropdown.dropdownDataNonAdmin
  );
  const dispatch = useDispatch();
  const validationSchema = Yup.object().shape({
    page: Yup.number().min(1, 'Page must be at least 1').nullable(),
    per_page: Yup.number().min(1, 'Per Page must be at least 1').nullable(),
  });

  const formik = useFormik({
    initialValues: {
      publication_id: '', // integer, optional. Filter by publication ID.
      section_id: '', // integer, optional. Filter by section ID.
      sub_section_id: '', // integer, optional. Filter by sub-section ID.
      role_id: '', // integer, optional. Filter by role ID.
      ids: [], // array of integers, optional. Specific user IDs to export.
      search: '', // string, optional. Search keywords.
      page: 1, // integer, optional. Page number for paginated export.
      per_page: 50,
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      const payload = {
        publication_id: values.publication_id?.value,
        section_id: values.section_id?.value,
        sub_section_id: values.sub_section_id?.value,
        role_id: values.role_id?.value,
        ids: values.ids.map((id) => id.value), // already array of numbers
        search: [100, values.search],
        page: values.page || 1,
        per_page: values.per_page || 15,
      };
      const response = await postApiCallSafe(
        endPoints.admin.getUserExportData,
        payload
      );
      if (response?.success) {
        toast.success('User export successfully');

        setIsModalOpen(false);
        resetForm();
      } else {
        toast.error('Something went wrong while exporting User');
      }
      setSubmitting(false);
    },
  });

  const fetchChannels = async () => {
    try {
      const res = await getPublications();
      if (res.success) {
        dispatch(setDropdownChannelsList(res.data));
      }
    } catch (error) {
      toast.error('something went wrong while fetching channel', error);
    }
  };

  const fetchSections = async () => {
    try {
      const res = await getSection();
      if (res.success) {
        dispatch(setDropdownSectionList(res.data));
      }
    } catch (error) {
      toast.error('something went wrong while fetching section', error);
    }
  };

  const fetchUserList = async () => {
    try {
      const res = await getApiCallSafe(endPoints.admin.getUserList, {
        order_by: 'LASTNAME',
        order_direction: 'asc',
      });
      dispatch(setUserList(res?.data));
    } catch (error) {
      console.log('something went wrong while fetching users', error);
    }
  };

  const fetchNonAdminSubSection = async (id) => {
    const res = await getApiCallSafe(endPoints.stories.getSubSection, {
      section_id: id,
    });
    if (res?.success) {
      dispatch(setNonAdminSubSectionList(res?.data));
    } else {
      toast.error(res?.message || 'Something went wrong');
    }
  };

  useEffect(() => {
    if (users?.length === 0) fetchUserList();
    if (channels?.length === 0) fetchChannels();
    if (sections?.length === 0) fetchSections();
  }, []);

  useEffect(() => {
    if (formik?.values?.section_id?.value) {
      fetchNonAdminSubSection(formik?.values?.section_id?.value);
    }
  }, [formik?.values?.section_id?.value]);

  const handleClose = () => {
    setIsModalOpen(false);
    formik.resetForm();
  };

  return (
    <div>
      <ReusableModal
        open={isModalOpen}
        handleClose={handleClose}
        title={'Duplicate User'}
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
                    <CustomSelect
                      label="Channel"
                      isMultiple={false}
                      name="publication_id"
                      value={formik.values.publication_id}
                      onChange={formik.handleChange}
                      options={channels?.map((channel) => ({
                        value: channel.PUB_ID,
                        label: channel.PUB_NAME,
                      }))}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomSelect
                      label="Section"
                      isMultiple={false}
                      name="section_id"
                      value={formik.values.section_id}
                      onChange={formik.handleChange}
                      options={sections?.map((section) => ({
                        value: section?.SEC_ID,
                        label: section?.SEC_NAME,
                      }))}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomSelect
                      label="Sub Section"
                      isMultiple={false}
                      name="sub_section_id"
                      value={formik.values.sub_section_id}
                      onChange={formik.handleChange}
                      options={
                        subSections?.map((item) => ({
                          value: item.subs_id,
                          label: item.subs_name,
                        })) || []
                      }
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomSelect
                      isMultiple={false}
                      name="role_id"
                      label="Role"
                      value={formik.values.role_id}
                      onChange={formik.handleChange}
                      options={roles?.map((role) => ({
                        value: role.RoleID,
                        label: role.Name,
                      }))}
                      error={formik.touched.role_id && formik.errors.role_id}
                      helperText={
                        formik.touched.role_id && formik.errors.role_id
                      }
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomSelect
                      label="Users"
                      name="ids"
                      isMultiple={true}
                      required={true}
                      value={formik.values.ids}
                      onChange={formik.handleChange}
                      options={users?.map((user) => ({
                        value: user.USERID,
                        label: user.name,
                      }))}
                    />
                  </Grid>

                  <Grid item xs={6}>
                    <CustomInput
                      label="Search"
                      id="search"
                      name="search"
                      value={formik.values.search}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.search && Boolean(formik.errors.search)
                      }
                      helperText={formik.touched.search && formik.errors.search}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomInput
                      label="Page"
                      id="page"
                      name="page"
                      type={'number'}
                      placeholder="Default: 1"
                      value={formik.values.page}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.page && Boolean(formik.errors.page)}
                      helperText={formik.touched.page && formik.errors.page}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <CustomInput
                      label="Per Page"
                      id="per_page"
                      name="per_page"
                      type={'number'}
                      placeholder="Default: 50"
                      value={formik.values.per_page}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.per_page &&
                        Boolean(formik.errors.per_page)
                      }
                      helperText={
                        formik.touched.per_page && formik.errors.per_page
                      }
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
                    'Duplicate'
                  )}
                </CustomButton>
              </Box>
            </Box>
          </Box>
        </form>
      </ReusableModal>
    </div>
  );
};

UserExportModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
};

export default UserExportModal;

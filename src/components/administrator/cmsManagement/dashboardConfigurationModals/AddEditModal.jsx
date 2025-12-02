import { Box, CircularProgress, Divider } from "@mui/material";
import { useFormik } from "formik";
import PropTypes from "prop-types";
import { memo, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import * as Yup from "yup";

import { endPoints } from "../../../../api/endpoints";
import { getApiCall, getApiCallSafe, postApiCallSafe, putApiCallSafe } from "../../../../api/methods";
import { setApiList, setRolesList, setUserList } from "../../../../store/actions/dropdownActions";
import ReusableModal from "../../../common/ReusableModal";
import {
  CustomButton,
  CustomCheckbox,
  CustomInput,
  CustomSelect,
  CustomTextarea
} from "../../../ui";

const AddEditModal = memo(({
  isModalOpen,
  setIsModalOpen,
  isEdit,
  id,
  onSave,
}) => {
  const dispatch = useDispatch();
  const { users, roles, apiList } = useSelector((state) => state.dropdown.dropdownData);

  const [loading, setLoading] = useState(false);
  const [selectedOption, setSelectedOption] = useState('current');

  const formik = useFormik({
    initialValues: {
      name: '',
      category: '',
      newsPressData: '',
      api: '',
      html: '',
      digitalDashboard: '',
      mainDashboard: '',
      analytics: '',
      role: [],
      users: [],
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      category: Yup.object().required("Category is required"),
      role: Yup.array().min(1, "Role is required"),

      users: Yup.array()
        .nullable()
        .when('role', {
          is: roleArr =>
            Array.isArray(roleArr) && roleArr.some(r => r.value === 1),
          then: () => Yup.array().min(1, 'User is required'),
          otherwise: () => Yup.array().nullable(),
        }),

      analytics: Yup.string()
        .nullable()
        .when('category', {
          is: category => category?.value === 'ANALYTICS',
          then: () => Yup.string().required('Analytics is required'),
          otherwise: () => Yup.string().nullable(),
        }),

      html: Yup.string()
        .nullable()
        .when('category', {
          is: category => category?.value === 'HTML_DATA',
          then: () => Yup.string().required('HTML is required'),
          otherwise: () => Yup.string().nullable(),
        }),

      newsPressData: Yup.object()
        .nullable()
        .when('category', {
          is: category => category?.value === 'NEWSPRESS_DATA',
          then: () => Yup.object().required('Newspress Data is required'),
          otherwise: () => Yup.object().nullable(),
        }),

      api: Yup.object()
        .nullable()
        .when('category', {
          is: category => category?.value === 'API_DATA',
          then: () => Yup.object().required('Api is required'),
          otherwise: () => Yup.object().nullable(),
        }),

    }),

    onSubmit: async (values, { resetForm }) => {
      setLoading(true);
      const payload = {
        name: values.name,
        open_in: selectedOption,
        category: values.category?.value,
        newspress_data: values.newsPressData?.value,
        api_data: values.api?.value,
        html_data: values.html,
        analytics_data: values.analytics,
        roles: values.role ? values.role.map((r) => r.value) : [],
        users: values.users ? values.users.map((user) => user.value) : [],
      }
      if (isEdit) {
        const res = await putApiCallSafe(
          endPoints.admin.updateDashboardConfiguration,
          { ...payload, id: id, api_data: String(payload.api_data) }
        );
        if (res?.success) {
          toast.success('Configuration updated successfully!');
          onSave();
          resetForm();
          setIsModalOpen(false);
        }
        else {
          toast.error('Something went wrong while updating configuration');
        }
      } else {
        const res = await postApiCallSafe(
          endPoints.admin.addDashboardConfiguration,
          payload
        );
        if (res?.success) {
          toast.success('Configuration added successfully!');
          onSave();
          resetForm();
          setIsModalOpen(false);
        }
        else {
          toast.error('Something went wrong while adding configuration');
        }
      }
      setLoading(false);
    },
  });

  const fetchUserList = async () => {
    try {
      const res = await getApiCall(endPoints.admin.getUserList);
      dispatch(setUserList(res?.data));
    } catch (error) {
      console.log('something went wrong', error);
    }
  }

  const fetchRolesList = async () => {
    const res = await getApiCallSafe(endPoints.admin.getRoles);
    if (res?.success) {
      dispatch(setRolesList(res.data));
    } else {
      toast.error(res?.message || 'Something went wrong');
    }
  };

  const fetchApiList = async () => {
    const res = await getApiCallSafe(endPoints.admin.apiConfigDropdownList);
    if (res?.success) {
      dispatch(setApiList(res.data));
    } else {
      toast.error(res?.message || 'Something went wrong');
    }
  };

  useEffect(() => {
    if (users?.length === 0)
      fetchUserList()
    if (roles?.length === 0)
      fetchRolesList()
    if (apiList?.length === 0)
      fetchApiList()
  }, []);

  const fetchDataById = async (id) => {
    setLoading(true);
    const res = await getApiCallSafe(
      endPoints.admin.showDashboardConfiguration,
      { id: id }
    );
    if (res?.success) {
      setSelectedOption(res?.data?.dm_open)
      const setCAtegory =
        [
          { value: "NEWSPRESS_DATA", label: "Newspress Data" },
          { value: "API_DATA", label: "API Data" },
          { value: "HTML_DATA", label: "HTML Data" },
          { value: "NP_DASHBOARD", label: "NP Dashboard" },
          { value: "MAIN_DASHBOARD", label: "Main Dashboard" },
          { value: "ANALYTICS", label: "Analytics" }
        ].find((item) => item.value === res?.data?.dm_category)

      formik.setValues({
        name: res?.data?.dm_name,
        open_in: res?.data?.dm_open,
        category: res?.data?.dm_category ? setCAtegory : '',
        role: res?.data?.dm_privileges?.roles?.map((item) => ({ value: item.RoleID, label: item.Name })),
        users: res?.data?.dm_privileges?.users?.map((item) => ({ value: item.USERID, label: item.name })),
      })
      if (setCAtegory.value === 'NEWSPRESS_DATA') {
        const value = [
          { value: "pages", label: "Pages" },
          { value: "articles", label: "Articles" },
          { value: "images", label: "Images" },
          { value: "ads", label: "Ads" },
          { value: "todays_authors", label: "Today's Authors" },
          { value: "news", label: "News" }
        ].find((item) => item.value === res?.data?.dm_properties?.dmp_value)
        formik.setFieldValue('newsPressData', value)
      }
      if(setCAtegory.value === 'API_DATA') {
        const value = apiList?.find((item) => item.ac_id === Number(res?.data?.dm_properties?.dmp_value))
        formik.setFieldValue('api', { value: value?.ac_id, label: value?.ac_name })
      }
      if (setCAtegory.value === 'HTML_DATA') {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = res.data?.dm_properties?.dmp_value || '';
        const decodedHtml = tempDiv.textContent || tempDiv.innerText || '';
        formik.setFieldValue('html', decodedHtml)
      }
      if (setCAtegory.value === 'ANALYTICS') {

        formik.setFieldValue('analytics', res.data?.dm_properties?.dmp_value)
      }
      setLoading(false);
      return
    }
    setLoading(false);
    toast.error('Something went wrong while fetching configuration data with id: ' + id);
  }

  useEffect(() => {
    if (isEdit && id) {
      fetchDataById(id)
    }
  }, [isEdit, id]);

  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={() => {
        setIsModalOpen(false)
        formik.resetForm();
      }}
      title={`${isEdit ? 'Edit' : 'Add'} Dashboard Configuration`}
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
                    label="Name"
                    id="name"
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.name && Boolean(formik.errors.name)}
                    helperText={formik.touched.name && formik.errors.name}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0px 6px' }}>
                  <div>
                    <span>Open in</span>
                  </div>
                  <div>
                    <CustomCheckbox
                      label="current window"
                      name="current"
                      checked={selectedOption === 'current'}
                      onChange={() => setSelectedOption('current')}
                    />
                    <CustomCheckbox
                      label="new tab"
                      name="new"
                      checked={selectedOption === 'new'}
                      onChange={() => setSelectedOption('new')}
                    />
                  </div>
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    isMultiple={false}
                    name="category"
                    label="Category"
                    value={formik.values.category}
                    onChange={formik.handleChange}
                    options={
                      [
                        { value: "NEWSPRESS_DATA", label: "Newspress Data" },
                        { value: "API_DATA", label: "API Data" },
                        { value: "HTML_DATA", label: "HTML Data" },
                        { value: "NP_DASHBOARD", label: "NP Dashboard" },
                        { value: "MAIN_DASHBOARD", label: "Main Dashboard" },
                        { value: "ANALYTICS", label: "Analytics" }
                      ]
                    }
                    error={formik.touched.category && formik.errors.category}
                    helperText={formik.touched.category && formik.errors.category}
                  />
                </Box>
                {formik.values.category?.value === 'NEWSPRESS_DATA' &&
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomSelect
                      isMultiple={false}
                      required={false}
                      name="newsPressData"
                      label="Newspress Data"
                      value={formik.values.newsPressData}
                      onChange={formik.handleChange}
                      options={
                        [
                          { value: "pages", label: "Pages" },
                          { value: "articles", label: "Articles" },
                          { value: "images", label: "Images" },
                          { value: "ads", label: "Ads" },
                          { value: "todays_authors", label: "Today's Authors" },
                          { value: "news", label: "News" }
                        ]
                      }
                      error={formik.touched.newsPressData && formik.errors.newsPressData}
                      helperText={formik.errors.newsPressData}
                    />
                  </Box>
                }
                {
                  formik.values.category?.value === 'API_DATA' &&
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomSelect
                      isMultiple={false}
                      required={false}
                      name="api"
                      label="API"
                      value={formik.values.api}
                      onChange={formik.handleChange}
                      options={apiList?.map((api) => ({ value: api.ac_id, label: api.ac_name }))}
                      error={formik.touched.api && formik.errors.api}
                      helperText={formik.errors.api}
                    />
                  </Box>
                }
                {
                  formik.values.category?.value === 'HTML_DATA' &&
                  <Box sx={{ width: '100%', padding: '0 6px' }}>
                    <CustomTextarea
                      name="html"
                      label="HTML"
                      value={formik.values.html}
                      onChange={formik.handleChange}
                      error={formik.touched.html && formik.errors.html}
                      helperText={formik.errors.html}
                    />
                    
                    {/* Render the HTML visually below the textarea */}
                    {formik.values.html && (
                      <Box sx={{ mt: 2, p: 2, border: '1px solid #eee', borderRadius: 2, overflow: 'auto' }}>
                        <div dangerouslySetInnerHTML={{ __html: formik.values.html }} />
                      </Box>
                    )}
                  </Box>
                }
                {formik.values.category?.value === 'NP_DASHBOARD' && <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    isMultiple={false}
                    required={false}
                    name="digitalDashboard"
                    label="Digital Dashboard"
                    value={formik.values.channel}
                    onChange={formik.handleChange}
                    options={[{ value: 1, label: "Digital Dashboard 1" }, { value: 2, label: "Digital Dashboard 2" }]}
                  />
                </Box>}
                {
                  formik.values.category?.value === 5 &&
                  <Box sx={{ width: '50%', padding: '0 6px' }}>
                    <CustomSelect
                      isMultiple={false}
                      required={false}
                      name="mainDashboard"
                      label="Main Dashboard"
                      value={formik.values.channel}
                      onChange={formik.handleChange}
                      options={[{ value: 1, label: "Main Dashboard 1" }, { value: 2, label: "Main Dashboard 2" }]}
                    />
                  </Box>
                }
                {
                  formik.values.category?.value === 'ANALYTICS' &&
                  <Box sx={{ width: '100%', padding: '0 6px' }}>
                    <CustomTextarea
                      name="analytics"
                      label="Analytics"
                      value={formik.values.analytics}
                      onChange={formik.handleChange}
                      error={formik.errors.analytics}
                      helperText={formik.errors.analytics}
                    />
                  </Box>
                }

                <Box sx={{ width: '100%', padding: '0 5px 0px' }}>
                  <Divider />
                  <p>Users Access</p>
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    isMultiple={true}
                    name="role"
                    label="Role"
                    value={formik.values.role}
                    onChange={formik.handleChange}
                    options={roles?.map((role) => ({ value: role.RoleID, label: role.Name }))}
                    error={formik.touched.role && formik.errors.role}
                    helperText={formik.touched.role && formik.errors.role}
                  />
                </Box>
                {/* {Array.isArray(formik.values?.role) && formik.values?.role.some(r => r.value === 1)
                  ? */}
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    isMultiple={true}
                    name="users"
                    label="Users"
                    value={formik.values.users}
                    onChange={formik.handleChange}
                    options={users?.map((user) => ({ value: user.USERID, label: user.name }))}
                    error={formik.touched.users && formik.errors.users}
                    helperText={formik.touched.users && formik.errors.users}
                  />
                </Box>
                {/* : null
                } */}
              </Box>
              <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
                <CustomButton
                  variant="contained"
                  color="primary"
                  size="medium"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    isEdit ? "Edit" : "Add"
                  )}
                </CustomButton>
              </Box>
            </Box>
          </form>
        )}
      </Box>
    </ReusableModal>
  )
})

AddEditModal.displayName = 'AddEditModal';

AddEditModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
  id: PropTypes.number || PropTypes.string,
  onSave: PropTypes.func,
};

export default AddEditModal
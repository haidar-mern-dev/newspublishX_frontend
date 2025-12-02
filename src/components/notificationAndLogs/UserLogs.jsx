import { Box } from '@mui/material';
import { useFormik } from 'formik';
import { useState, useEffect } from 'react';
import { useSelector,useDispatch } from 'react-redux';
import * as Yup from 'yup';
import { fetchUserLogs as fetchUserLogsApi, fetchUserLogList, fetchUsers, fetchRoles } from '../../api/userLogs';
import { useError } from '../../contexts/ErrorContext';
import { PATHS } from '../../routes/routePaths';
import { setRolesList, setUserList, setUserLogList } from '../../store/actions/dropdownActions';
import Header from '../common/Header';
import TableComponent from '../common/TableComponent';
import { CustomButton, CustomSelect } from '../ui';
import { columns } from './columns/userColumns';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'User Logs', to: PATHS.PAGE_PRIVILEGES },
];

const validationSchema = Yup.object().shape({
  role: Yup.object().required('Role is required'),
  logAction: Yup.array().required('Log Actions is required'),
  userId: Yup.object().required('User is required'),
});

const UserLogs = () => {
  const dispatch = useDispatch();
  const { handleApiError } = useError();
  const { users, userLogList, roles } = useSelector((state) => state.dropdown.dropdownData);
  const [params, setParams] = useState({ per_page: 50, page: 1 });
  const [logsTableData, setLogsTableData] = useState([]);
  const [pagination, setPagination] = useState([]);
  const [loading, setLoading] = useState(false);
  const formik = useFormik({
    initialValues: { role: '', userId: '', logAction: [] },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      const transformedData = {
        user_id: values.userId.value,
        role_id: values.role.value,
        log_actions: values.logAction.map((log) => log.value),
        per_page: 50,
        page: 1,
      };
      setParams(transformedData);
      setSubmitting(false);
    },
  });

  const fetchData = async (paramsArg) => {
    setLoading(true);
    const res = await fetchUserLogsApi(paramsArg, handleApiError);
    if (res?.success) {
      setLogsTableData(res?.data);
      setPagination(res?.pagination);
    }
    setLoading(false);
  };

  const loadUserLogsList = async () => {
    const res = await fetchUserLogList(handleApiError);
    if (res?.success) dispatch(setUserLogList(res.data));
  };

  const loadUsers = async () => {
    const res = await fetchUsers(handleApiError);
    if (res?.success) dispatch(setUserList(res?.data));
  };

  const loadRoles = async () => {
    const res = await fetchRoles(handleApiError);
    if (res?.success) dispatch(setRolesList(res.data));
  };

  useEffect(() => {
    if (userLogList.length === 0) loadUserLogsList();
    if (users?.length === 0) loadUsers();
    if (roles?.length === 0) loadRoles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchData(params);
  }, [params]);

  return (
    <>
      <Header title="User Logs" breadcrumbs={breadCrumbs} isBackButton={false} />
      <section className="privileges-box">
        <form onSubmit={formik.handleSubmit}>
          <Box className="privileges-wrap-v3">
            <Box className="privileges-col-v3">
              <CustomSelect isMultiple={false} name="role" label="Role" size="large" value={formik.values.role} onChange={formik.handleChange} options={roles?.map((role) => ({ value: role.RoleID, label: role.Name, }))} minWidth={200} error={formik.touched.role && formik.errors.role} />
            </Box>
            <Box className="privileges-col-v3">
              <CustomSelect isMultiple={false} name="userId" label="User" size="large" value={formik.values.userId} onChange={formik.handleChange} options={users?.map((user) => ({ value: user.USERID, label: user.name, }))} minWidth={200} error={formik.touched.userId && formik.errors.userId} />
            </Box>
            <Box className="privileges-col-v3">
              <CustomSelect label="Type" size="large" name="logAction" isMultiple={true} value={formik.values.logAction} onChange={formik.handleChange} options={userLogList?.map((user) => ({ value: user.key, label: user.title, }))} error={formik.touched.logAction && formik.errors.logAction} />
            </Box>
            <Box className="privileges-col-v3 auto-width">
              <CustomButton variant="outlined" color="primary" size="large" sx={{ marginTop: '27px' }} type="submit" disabled={formik.isSubmitting}>
                {formik.isSubmitting ? 'Searching...' : 'Search'}
              </CustomButton>
            </Box>
          </Box>
        </form>
        {loading ? (
          <>Loading</>
        ) : (
          <TableComponent columns={columns} data={logsTableData} loading={loading} hasAction={false} hasCheckbox={false} hasPagination={true} currentPage={params.page} onEdit={() => {}} onDelete={() => {}} totalPages={pagination?.total_pages} onPageChange={(event, page) => { event.preventDefault(); setParams({ ...params, page }); }} itemsPerPage={pagination?.per_page} totalItems={pagination?.total_items} />
        )}
      </section>
    </>
  );
};

export default UserLogs;

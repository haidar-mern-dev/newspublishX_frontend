import { Box } from '@mui/material';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import { fetchAdministrationLogs, fetchAdminUsers, fetchLogList } from '../../api/administrationLogs';
import { useError } from '../../contexts/ErrorContext';
import { PATHS } from '../../routes/routePaths';
import { setLogList, setUserList } from '../../store/actions/dropdownActions';
import Header from '../common/Header';
import TableComponent from '../common/TableComponent';
import { CustomButton, CustomSelect } from '../ui';
import { columns } from './columns/administrationColumns';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Administration Logs', to: PATHS.ADMINISTRATION_LOGS },
];

const validationSchema = Yup.object().shape({
  logsTypes: Yup.array().required('Logs is required'),
  user: Yup.array().required('User Status is required'),
});

const AdministrationLogs = () => {
  const { handleApiError } = useError();
  const { users, logs } = useSelector((state) => state.dropdown.dropdownData);
  const dispatch = useDispatch();

  const [params, setParams] = useState({ per_page: 10, page: 1 });
  const [logsTableData, setLogsTableData] = useState([]);
  const [pagination, setPagination] = useState([]);
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: { logsTypes: [], user: [] },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      const transformedData = {
        user_ids: values.user.map((user) => user.value),
        log_actions: values.logsTypes.map((log) => log.value),
        per_page: 10,
        page: 1,
      };
      setParams(transformedData);
      setSubmitting(false);
    },
  });

  const fetchData = async (paramsArg) => {
    setLoading(true);
    const res = await fetchAdministrationLogs(paramsArg, handleApiError);
    if (res?.success) {
      setLogsTableData(res?.data);
      setPagination(res?.pagination);
    }
    setLoading(false);
  };

  const loadUserList = async () => {
    const res = await fetchAdminUsers(handleApiError);
    if (res?.success) dispatch(setUserList(res?.data));
  };

  const loadLogList = async () => {
    const res = await fetchLogList(handleApiError);
    if (res?.success) dispatch(setLogList(res?.data));
  };

  useEffect(() => {
    if (users?.length === 0) {
      loadUserList();
    }
    if (logs?.length === 0) {
      loadLogList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchData(params);
  }, [params]);

  return (
    <>
      <Header title="Administration Logs" breadcrumbs={breadCrumbs} isBackButton={false} />
      <section className="privileges-box">
        <form onSubmit={formik.handleSubmit}>
          <Box className="privileges-wrap">
            <Box className="privileges-col">
              <CustomSelect isMultiple={true} name="user" label="User" size="large" value={formik.values.user} onChange={formik.handleChange} options={users?.map((user) => ({ value: user.USERID, label: user.name, }))} minWidth={200} error={formik.touched.user && formik.errors.user} />
            </Box>
            <Box className="privileges-col">
              <CustomSelect isMultiple={true} name="logsTypes" label="Logs Types" size="large" value={formik.values.logsTypes} onChange={formik.handleChange} options={logs?.map((log) => ({ value: log.key, label: log.title, }))} minWidth={200} error={formik.touched.logsTypes && formik.errors.logsTypes} />
            </Box>
            <Box className="privileges-col">
              <CustomButton variant="outlined" color="primary" size="large" sx={{ marginTop: '28px' }} type="submit" disabled={formik.isSubmitting}>
                {formik.isSubmitting ? 'Searching...' : 'Search'}
              </CustomButton>
            </Box>
          </Box>
        </form>
        {loading ? (
          <>Loading</>
        ) : (
          <TableComponent columns={columns} data={logsTableData} hasAction={false} hasCheckbox={false} hasPagination={true} currentPage={params.page} onEdit={() => {}} onDelete={() => {}} totalPages={pagination?.total_pages} onPageChange={(event, page) => { event.preventDefault(); setParams({ ...params, page }); }} itemsPerPage={pagination?.per_page} totalItems={pagination?.total_items} />
        )}
      </section>
    </>
  );
};

export default AdministrationLogs;

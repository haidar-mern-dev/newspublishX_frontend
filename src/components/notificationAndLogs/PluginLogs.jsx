import { Box } from '@mui/material';
import dayjs from 'dayjs';
import { useFormik } from 'formik';
import { useState, useEffect } from 'react';
import * as Yup from 'yup';
import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';
import { PATHS } from '../../routes/routePaths';
import Header from '../common/Header';
import TableComponent from '../common/TableComponent';
import { CustomButton, CustomDatePicker } from '../ui';
import { columns } from './columns/pluginColumns';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Plugin Logs', to: PATHS.PLUGIN_LOGS },
];

// Yup Validation Schema
const validationSchema = Yup.object().shape({
  startDate: Yup.object().required('Start date is required'),
  endDate: Yup.object().required('End date is required'),
});

const EmailErrorLogs = () => {
  const [params, setParams] = useState({
    from_date: '2023-10-01 16:45:34', //start
    to_date: '2024-10-20 16:45:34', // end
    per_page: 10,
    page: 1,
  });
  const [logsTableData, setLogsTableData] = useState([]);
  const [pagination, setPagination] = useState([]);
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      startDate: '2023-10-01 16:45:34',
      endDate: '2024-10-20 16:45:34',
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      try {
        setParams({
          ...params,
          from_date:
            dayjs(values.startDate).format('YYYY-MM-DD HH:mm:ss') || null,
          to_date: dayjs(values.endDate).format('YYYY-MM-DD HH:mm:ss') || null,
        });
      } catch (error) {
        console.error('Search failed:', error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const fetchData = async (params) => {
    setLoading(true);
    try {
      const res = await getApiCall(endPoints.admin.getPluginLogs, params, true);
      setLogsTableData(res?.data);
      setPagination(res?.pagination);
    } catch (error) {
      console.log('something went wrong', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData(params);
  }, [params]);

  return (
    <>
      <Header
        title="Plugin Logs"
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      />
      <section className="privileges-box">
        <form onSubmit={formik.handleSubmit}>
          <Box className="privileges-wrap">
            <Box className="privileges-col">
              <CustomDatePicker
                name="startDate"
                size="large"
                label="From"
                value={
                  dayjs(formik.values.startDate).isValid()
                    ? dayjs(formik.values.startDate)
                    : null
                }
                onChange={formik.handleChange}
                minWidth={200}
                // error={formik.touched.endDate && formik.errors.endDate}
              />
            </Box>

            <Box className="privileges-col">
              <CustomDatePicker
                name="endDate"
                size="large"
                label="To"
                value={
                  dayjs(formik.values.endDate).isValid()
                    ? dayjs(formik.values.endDate)
                    : null
                }
                onChange={formik.handleChange}
                minWidth={200}
              />
            </Box>
            <Box className="privileges-col">
              <CustomButton
                variant="outlined"
                color="primary"
                size="large"
                sx={{ marginTop: '30px' }}
                type="submit"
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? 'Searching...' : 'Search'}
              </CustomButton>
            </Box>
          </Box>
        </form>
        <TableComponent
          columns={columns}
          data={logsTableData}
          hasAction={false}
          hasCheckbox={false}
          hasPagination={true}
          currentPage={params.page}
          onEdit={() => {}}
          onDelete={() => {}}
          totalPages={pagination?.total_pages}
          onPageChange={(event, page) => {
            event.preventDefault();
            setParams({ ...params, page });
          }}
          itemsPerPage={pagination?.per_page}
          totalItems={pagination?.total_items}
        />
      </section>
    </>
  );
};

export default EmailErrorLogs;

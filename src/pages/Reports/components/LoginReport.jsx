import { Box, Grid } from '@mui/material';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Header from '../../../components/common/Header';
import TableComponent from '../../../components/common/TableComponent';
import * as UiComponents from '../../../components/ui';
import { PATHS } from '../../../routes/routePaths';
import { fetchDropdownData } from '../../../store/actions/dropdownActions';

const LoginReport = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);
  const [filters, setFilters] = useState({
    role: '',
  });
  const dispatch = useDispatch();
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);

  const columns = [
    {
      id: 'date',
      key: 'date',
      label: 'Date',
    },
    {
      id: 'user',
      key: 'user',
      label: 'User Name',
    },
    {
      id: 'first_name',
      key: 'first_name',
      label: 'First Name',
    },
    {
      id: 'last_name',
      key: 'last_name',
      label: 'Last Name',
    },
    {
      id: 'action',
      key: 'action',
      label: 'Action',
    },
    {
      id: 'ip',
      key: 'ip',
      label: 'IP',
    },
  ];

  const tableData = [
    {
      date: '2021-01-01',
      user: 'John Doe',
      first_name: 'John',
      last_name: 'Doe',
      action: 'Login',
      ip: '127.0.0.1',
    },
    {
      date: '2021-01-01',
      user: 'John Doe',
      first_name: 'John',
      last_name: 'Doe',
      action: 'Login',
      ip: '127.0.0.1',
    },
  ];

  const actionOptions = [
    { value: 'login', label: 'Login' },
    { value: 'logout', label: 'Logout' },
    { value: 'login_failed', label: 'Login Failed' },
  ];

  useEffect(() => {
    if (!dropdownData?.channels.length) {
      dispatch(fetchDropdownData());
    }

    setBreadcrumps([
      { label: 'Reports', to: PATHS.REPORTS },
      { label: 'Login Report', to: '' },
    ]);
  }, [dispatch]);

  const userRolesOptions =
    dropdownData.userRoles?.map((userRole) => ({
      value: userRole.RoleID,
      label: userRole.Name,
    })) || [];

  const userListOptions =
    dropdownData?.userRoles?.map((userRole) => ({
      value: userRole.RoleID,
      label: userRole.Name,
    })) || [];

  return (
    <>
      <Header
        title="Login Report"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      >
        <Box
          sx={{
            width: '340px',
          }}
        >
          <UiComponents.CustomSearchBar />
        </Box>
      </Header>

      <Box sx={{ padding: '0 !important' }}>
        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
            alignItems: 'flex-start',
            marginBottom: '10px',
            gap: '10px',
          }}
        >
          <Grid container spacing={2}>
            <Grid item xs={12} sm={3}>
              <UiComponents.CustomSelect
                label="Role"
                size="large"
                value={filters.role || ''}
                onChange={(event) =>
                  setFilters({ ...filters, role: event.target.value })
                }
                options={userRolesOptions}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <UiComponents.CustomSelect
                label="User"
                size="large"
                value={filters.user || ''}
                onChange={(event) =>
                  setFilters({ ...filters, user: event.target.value })
                }
                options={userListOptions}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <UiComponents.CustomSelect
                label="Action"
                size="large"
                value={filters.action || ''}
                onChange={(event) =>
                  setFilters({ ...filters, action: event.target.value })
                }
                options={actionOptions}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <UiComponents.CustomDatePicker
                label="Date"
                name="date"
                value={filters.date}
                onChange={(event) =>
                  setFilters({ ...filters, date: event.target.value })
                }
                fullWidth
              />
            </Grid>
          </Grid>
        </Box>

        <Box>
          <TableComponent
            columns={columns}
            data={tableData}
            hasAction={false}
            hasCheckbox={false}
            hasPagination={false}
          />
        </Box>
      </Box>
    </>
  );
};

export default LoginReport;

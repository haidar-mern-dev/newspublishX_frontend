import { Box, Typography } from '@mui/material';
import { useEffect, useState } from 'react';

import Header from 'components/common/Header';

import { endPoints } from '../../api/endpoints';
import { getApiCall, postApiCall } from '../../api/methods';
import TableComponent from '../../components/common/TableComponent';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const PagePrivileges = () => {
  const breadcrumbs = [
    { label: 'Admin', to: PATHS.ADMIN_PAGE },
    { label: 'Page Privileges', to: PATHS.PAGE_PRIVILEGES },
  ];
  const [role, setRole] = useState([]);
  const [pageStatus, setPageStatus] = useState([]);
  const [actionStatus, setActionStatus] = useState([]);
  const [params, setParams] = useState({
    page: 1,
    per_page: 15,
  });
  const actionStatusOptions = [
    { value: 2, label: 'Deny' },
    { value: 1, label: 'Allow' },
  ];

  const [tableData, setTableData] = useState([]);
  const [pagination, setPagination] = useState([]);
  const [roles, setRoles] = useState([]);
  const [pageStatuses, setPageStatuses] = useState([]);
  const [isItemSelected, setIsItemSelected] = useState(false);

  const allowDenyBasicStyle = {
    borderRadius: '4px',
    padding: '7px 12px',
    fontSize: '14px',
    lineHeight: '20px',
    fontWeight: '600',
    backgroundColor: '#fff',
  };

  const columns = [
    {
      label: 'Role',
      key: 'role',
      type: 'text',
      render: (value) => value?.role?.Name || 'N/A',
    },
    {
      label: 'Page Status',
      key: 'page_status',
      type: 'text',
      render: (value) =>
        value?.page_status ? value?.page_status.pagestatus_name : 'N/A',
    },
    {
      label: 'Page Action',
      key: 'page_action',
      type: 'text',
      render: (value) => value?.page_action?.name || 'N/A',
    },
    {
      label: 'Action Status',
      key: 'ppm_privilege',
      type: 'customHtml',
      render: (value) => (
        <>
          <UiComponents.CustomButton
            variant="outlined"
            sx={allowDenyBasicStyle}
            size="small"
            color={value?.ppm_privilege === 1 ? 'primary' : 'error'}
            onClick={() => handleActionStatusChange(value)}
          >
            {value.ppm_privilege ? 'Allow' : 'Deny'}
          </UiComponents.CustomButton>
        </>
      ),
    },
  ];

  const handleActionStatusChange = async (row) => {
    setTableData((prevData) =>
      prevData.map((item) => {
        if (item === row) {
          return {
            ...item,
            ppm_privilege: item.ppm_privilege === 1 ? 0 : 1,
          };
        }
        return item;
      })
    );

    try {
      await postApiCall(endPoints.admin.updatePagePrivileges, {
        items: [
          {
            ppm_id: row.ppm_id,
            ppm_privilege: row.ppm_privilege === 0 ? 1 : 0,
          },
        ],
      });
    } catch (error) {
      console.log(error, 'error');
    }
  };

  const fetchPagePrivileges = async (params) => {
    try {
      const res = await getApiCall(
        endPoints.admin.pagePrivileges,
        params,
        true
      );
      setTableData(res?.data);
      setPagination(res?.pagination);
    } catch (error) {
      console.log('something went wrong', error);
    }
  };
  const fetchRoles = async () => {
    try {
      const res = await getApiCall(endPoints.admin.getRoles);
      setRoles(res?.data);
    } catch (error) {
      console.log('something went wrong', error);
    }
  };

  const fetchPageStatus = async () => {
    try {
      const res = await getApiCall(endPoints.admin.getPageStatus);
      setPageStatuses(res?.data);
    } catch (error) {
      console.log('something went wrong', error);
    }
  };

  useEffect(() => {
    fetchRoles();
    fetchPageStatus();
  }, []);

  useEffect(() => {
    fetchPagePrivileges(params);
  }, [params]);

  return (
    <>
      <Header title="Page Privileges" breadcrumbs={breadcrumbs} />
      <section className="privileges-box">
        <Box className="privileges-wrap">
          <Box className="privileges-col">
            <UiComponents.CustomSelect
              size="large"
              isMultiple={true}
              label="Role"
              value={role}
              onChange={(event) => {
                const selectedValues = event.target.value.map(
                  (item) => item.value
                );
                setParams({ ...params, page: 1, role_ids: selectedValues });
                setRole(event.target.value);
              }}
              options={roles.map(({ RoleID, Name }) => ({
                value: RoleID,
                label: Name,
              }))}
              minWidth={200}
            />
          </Box>
          <Box className="privileges-col">
            <UiComponents.CustomSelect
              size="large"
              isMultiple={true}
              label="Page Status"
              value={pageStatus}
              onChange={(event) => {
                const selectedValues = event.target.value.map(
                  (item) => item.value
                );
                setParams((prevParams) => ({
                  ...prevParams,
                  page: 1,
                  page_status_ids: selectedValues,
                }));
                setPageStatus(event.target.value);
              }}
              options={pageStatuses.map(
                ({ pagestatus_id, pagestatus_name }) => ({
                  value: pagestatus_id,
                  label: pagestatus_name,
                })
              )}
              minWidth={200}
            />
          </Box>
          <Box className="privileges-col">
            <UiComponents.CustomSelect
              size="large"
              label="Action Status"
              value={actionStatus}
              onChange={(event) => {
                setParams({
                  ...params,
                  page: 1,
                  privilege_status_id: event.target.value.value === 2 ? 0 : 1,
                });
                setActionStatus(event.target.value);
              }}
              options={actionStatusOptions}
            />
          </Box>
        </Box>
        {isItemSelected && (
          <Box className="selected-wrap">
            <Box className="selected-col">
              <Typography variant="h6" sx={{ fontWeight: '700' }}>
                Selected ({tableData.length})
              </Typography>
              <Box className="selected-col-inner">
                <UiComponents.CustomButton
                  variant="outlined"
                  sx={allowDenyBasicStyle}
                  size="small"
                  color="primary"
                >
                  Allow
                </UiComponents.CustomButton>
                <UiComponents.CustomButton
                  variant="outlined"
                  sx={allowDenyBasicStyle}
                  size="small"
                  color="error"
                >
                  Deny
                </UiComponents.CustomButton>
              </Box>
            </Box>
          </Box>
        )}
        <div className="">
          <TableComponent
            columns={columns}
            data={tableData}
            hasAction={false}
            hasCheckbox={false}
            hasPagination={true}
            currentPage={params.page}
            totalPages={pagination?.total_pages}
            onPageChange={(event, page) => {
              event.preventDefault();
              setParams({ ...params, page });
            }}
            itemsPerPage={pagination?.per_page}
            totalItems={pagination?.total_items}
          />
        </div>
      </section>
    </>
  );
};

export default PagePrivileges;

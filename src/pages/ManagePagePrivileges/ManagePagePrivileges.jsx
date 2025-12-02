import { Box } from '@mui/material';
import { useState } from 'react';

import Header from 'components/common/Header';

import TableComponent from '../../components/common/TableComponent';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';
import { toggleItem } from '../../utils/tableUtils';

const ManagePagePrivileges = () => {
  const breadcrumbs = [
    { label: 'Admin', to: PATHS.ADMIN_PAGE },
    { label: 'Manage Page Privileges', to: PATHS.MANAGE_PAGE_PRIVILEGES },
  ];

  const [pageStatus, setPageStatus] = useState([]);
  const [roles, setRoles] = useState([]);
  const [pageActions, setPageActions] = useState([]);
  const [status, setStatus] = useState([]);

  const options = [
    { value: 'LayoutInternational1', label: 'Layout International 1' },
    { value: 'LayoutInternational2', label: 'Layout International 2' },
    { value: 'LayoutInternational3', label: 'Layout International 3' },
  ];

  const allowDenyBasicStyle = {
    borderRadius: '4px',
    padding: '7px 12px',
    fontSize: '14px',
    lineHeight: '20px',
    fontWeight: '600',
    backgroundColor: '#fff',
  };

  const columnsArticle = [
    {
      label: 'Roles',
      key: 'role',
      type: 'text',
    },
    {
      label: 'Page Status',
      key: 'page_status',
      type: 'text',
    },
    {
      label: 'Page Action',
      key: 'page_action',
      type: 'text',
    },
    {
      label: 'Action',
      key: 'action',
      type: 'customHtml',
      render: (value) => (
        <>
          <UiComponents.CustomButton
            variant="outlined"
            sx={allowDenyBasicStyle}
            color="error"
            size="small"
          >
            Deny
          </UiComponents.CustomButton>
        </>
      ),
    },
  ];

  const tableDataInitialArticle = [
    {
      id: 1,
      role: 'Administration',
      page_status: 'For Page Making',
      page_action: 'check_in_page',
      action: 'Actions',
    },
    {
      id: 2,
      role: 'Administration2',
      page_status: 'For Page Making',
      page_action: 'check_in_page',
      action: 'Actions',
    },
    {
      id: 3,
      role: 'Administration3',
      page_status: 'For Page Making',
      page_action: 'check_in_page',
      action: 'Actions',
    },
  ];

  const [tableDataArticle, setTableDataArticle] = useState(
    tableDataInitialArticle
  );

  const [selectedItems, setSelectedItems] = useState([]);

  const allIds = tableDataArticle?.map((item) => item.id) || [];
  return (
    <>
      <Header title="Manage Page Privileges" breadcrumbs={breadcrumbs} />
      <section className="privileges-box">
        <Box className="privileges-wrap">
          <Box className="privileges-col">
            <UiComponents.CustomSelect
              label="Roles"
              isMultiple={true}
              value={roles}
              onChange={(event) => setRoles(event.target.value)}
              options={options}
              fullWidth
            />
          </Box>
          <Box className="privileges-col">
            <UiComponents.CustomSelect
              label="Page Status"
              isMultiple={true}
              value={pageStatus}
              onChange={(event) => setPageStatus(event.target.value)}
              options={options}
              fullWidth
            />
          </Box>
          <Box className="privileges-col">
            <UiComponents.CustomSelect
              label="Page Actions"
              isMultiple={true}
              value={pageActions}
              onChange={(event) => setPageActions(event.target.value)}
              options={options}
              fullWidth
            />
          </Box>
          <Box className="privileges-col">
            <UiComponents.CustomSelect
              label="Status"
              isMultiple={true}
              value={status}
              onChange={(event) => setPageStatus(event.target.value)}
              options={options}
              fullWidth
            />
          </Box>
        </Box>

        <div className="">
          <TableComponent
            columns={columnsArticle}
            data={tableDataArticle}
            hasAction={false}
            hasCheckbox={true}
            hasPagination={true}
            onCheckboxChange={(e, item) =>
              toggleItem(e, item.id, selectedItems, setSelectedItems, allIds)
            }
            selectedItems={selectedItems}
          />
        </div>
      </section>
    </>
  );
};

export default ManagePagePrivileges;

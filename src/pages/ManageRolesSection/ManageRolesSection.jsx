import { Box, CircularProgress, Tooltip } from '@mui/material';
import { RefreshCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import Header from 'components/common/Header';
import {
  getManageRolesSection,
  updateManageRolesSection,
  getUserList,
  getRoles,
} from '../../api/admin';
import { getPublications, getSection } from '../../api/stories';
import NoDataFound from '../../components/common/NoDataFound';
import TableComponent from '../../components/common/TableComponent';
import {
  CustomButton,
  CustomIconButton,
  CustomSelect,
} from '../../components/ui';
import { PATHS } from '../../routes/routePaths';
import {
  setDropdownChannelsList,
  setDropdownSectionList,
  setRolesList,
  setUserList,
} from '../../store/actions/dropdownActions';

const ManageRolesSection = () => {
  const breadcrumbs = [
    { label: 'Admin', to: PATHS.ADMIN_PAGE },
    { label: 'Manage Roles Section', to: PATHS.MANAGE_ROLES_SECTION },
  ];
  const [publication, setPublication] = useState([]);
  const [role, setRole] = useState([]);
  const [user, setUser] = useState([]);
  const [userListData, setUserListData] = useState([]);
  const [userRoles, setUserRoles] = useState([]);
  const [actionStatus, setActionStatus] = useState([]);
  const [section, setSection] = useState([]);
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [editingRowId, setEditingRowId] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [searchParams, setSearchParams] = useState({});
  const { channels, sections } = useSelector(
    (state) => state.dropdown.dropdownData
  );
  const dispatch = useDispatch();

  // Helper function to create unique row identifier
  const getRowId = (row) => {
    if (
      !row?.publication?.PUB_ID ||
      !row?.section?.SEC_ID ||
      !row?.role?.RoleID ||
      !row?.user?.USERID
    ) {
      console.warn('Missing required fields for row ID:', row);
      return `fallback-${Date.now()}-${Math.random()}`;
    }
    return `${row.publication.PUB_ID}-${row.section.SEC_ID}-${row.role.RoleID}-${row.user.USERID}`;
  };

  const columns = [
    {
      label: 'Publication',
      key: 'publication',
      type: 'text',
      render: (value) => value?.publication?.PUB_NAME || 'N/A',
    },
    {
      label: 'Section',
      key: 'section',
      type: 'text',
      render: (value) => value?.section?.SEC_NAME || 'N/A',
    },
    {
      label: 'Role',
      key: 'role',
      type: 'text',
      render: (value) => value?.role?.Name || 'N/A',
    },
    {
      label: 'User',
      key: 'user',
      type: 'text',
      render: (value) => value?.user?.USER_NAME || 'N/A',
    },
    {
      label: 'Action Status',
      key: 'actionStatus',
      type: 'customHtml',
      render: (value) => {
        const rowId = getRowId(value);
        const isEditing = editingRowId === rowId;
        const currentStatus = value?.status;

        return (
          <CustomButton
            variant="outlined"
            size="medium"
            onClick={() => handleActionStatusChange(value)}
            disabled={isEditing}
            startIcon={isEditing ? <CircularProgress size={16} /> : null}
            color={currentStatus === 'allow' ? 'error' : 'success'}
          >
            {isEditing
              ? '...'
              : currentStatus === 'allow'
              ? 'Deny'
              : 'Allow'}
          </CustomButton>
        );
      },
    },
  ];

  const fetchUserList = async () => {
    try {
      const res = await getUserList();
      if (res.success) {
        dispatch(setUserList(res.data));
        setUserListData(res.data);
      }
    } catch (error) {
      console.error('Failed to fetch user list:', error);
      toast.error('Failed to load users');
    }
  };

  const fetchRolesList = async () => {
    try {
      const res = await getRoles();
      if (res.success) {
        dispatch(setRolesList(res.data));
        setUserRoles(res.data);
      }
    } catch (error) {
      console.error('Failed to fetch roles list:', error);
      toast.error('Failed to load roles');
    }
  };

  const fetchChannels = async () => {
    try {
      const res = await getPublications();
      if (res.success) {
        dispatch(setDropdownChannelsList(res.data));
      }
    } catch (error) {
      console.error('Failed to fetch channels:', error);
      toast.error('Failed to load publications');
    }
  };

  const fetchSections = async () => {
    try {
      const res = await getSection();
      if (res.success) {
        dispatch(setDropdownSectionList(res.data));
      }
    } catch (error) {
      console.error('Failed to fetch sections:', error);
      toast.error('Failed to load sections');
    }
  };

  const fetchData = async (params) => {
    setLoading(true);
    try {
      const res = await getManageRolesSection(params);
      if (res.success) {
        // Add unique id field to each item for checkbox functionality
        const dataWithIds = res.data.map((item) => ({
          ...item,
          id: getRowId(item), // Use the unique combination as ID
        }));
        setTableData(dataWithIds);
        // Clear selected items when new data is loaded
        setSelectedItems([]);
      }
    } catch (error) {
      console.error('Failed to fetch manage roles section data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleActionStatusChange = async (row) => {
    const rowId = getRowId(row);

    try {
      setEditingRowId(rowId);
      await updateManageRolesSection({
        role_section_updates: [
          {
            publication_id: row.publication?.PUB_ID,
            section_id: row.section?.SEC_ID,
            role_id: row.role?.RoleID,
            user_id: row.user?.USERID,
            status: row.status === 'allow' ? 'deny' : 'allow',
          },
        ],
      });
      await fetchData(searchParams);
      toast.success('Status updated successfully');
    } catch (error) {
      console.error('Failed to update action status:', error);
      toast.error('Failed to update status');
    } finally {
      setEditingRowId(null);
    }
  };

  const handleSearch = () => {
    const newSearchParams = {
      publication_ids: publication?.map((p) => p?.value),
      section_ids: section?.map((s) => s?.value),
      role_ids: role?.map((r) => r?.value),
      user_ids: user?.map((u) => u?.value),
      action_status: actionStatus?.map((a) => a?.value),
    };
    setSearchParams(newSearchParams);
    fetchData(newSearchParams);
  };

  const handleReset = () => {
    setPublication([]);
    setRole([]);
    setUser([]);
    setActionStatus([]);
    setSection([]);
    setSearchParams({});
    setTableData([]);
    setSelectedItems([]);
  };

  const handleBulkAction = async (action) => {
    if (selectedItems.length === 0) {
      toast.error('Please select items first');
      return;
    }

    try {
      setLoading(true);
      // Find the selected items from tableData using the selected IDs
      const selectedDataItems = selectedItems
        .map((id) => tableData.find((item) => item.id === id))
        .filter((item) => item); // Filter out any undefined items

      if (selectedDataItems.length === 0) {
        toast.error('No valid items found for update');
        return;
      }

      const updates = selectedDataItems.map((item) => ({
        publication_id: item.publication?.PUB_ID,
        section_id: item.section?.SEC_ID,
        role_id: item.role?.RoleID,
        user_id: item.user?.USERID,
        status: action,
      }));

      await updateManageRolesSection({
        role_section_updates: updates,
      });

      await fetchData(searchParams);
      setSelectedItems([]);
      toast.success(
        `Successfully ${action === 'allow' ? 'allowed' : 'denied'} ${
          selectedDataItems.length
        } items`
      );
    } catch (error) {
      console.error('Failed to update bulk action status:', error);
      toast.error('Failed to update status');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckboxChange = (event, item) => {
    const itemId = item.id;

    if (itemId === 'toggleAll') {
      // Handle select all
      if (event.target.checked) {
        const allIds = tableData.map((row) => row.id);
        setSelectedItems(allIds);
      } else {
        setSelectedItems([]);
      }
    } else {
      // Handle individual item selection
      if (event.target.checked) {
        setSelectedItems((prev) => [...prev, itemId]);
      } else {
        setSelectedItems((prev) =>
          prev.filter((selected) => selected !== itemId)
        );
      }
    }
  };

  const fetchInitialData = async () => {
    const fetchPromises = [];
    if (channels?.length === 0) {
      fetchPromises.push(fetchChannels());
    }
    if (sections?.length === 0) {
      fetchPromises.push(fetchSections());
    }
    if (userRoles?.length === 0) {
      fetchPromises.push(fetchRolesList());
    }
    if (userListData?.length === 0) {
      fetchPromises.push(fetchUserList());
    }

    // Execute all fetch operations in parallel
    if (fetchPromises.length > 0) {
      try {
        await Promise.all(fetchPromises);
      } catch (error) {
        console.error('Failed to fetch initial data:', error);
        toast.error('Failed to load some data');
      }
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  return (
    <>
      <Header title="Manage Roles Section" breadcrumbs={breadcrumbs} />
      <section className="privileges-box">
        <Box className="privileges-center">
          <CustomSelect
            isMultiple={true}
            label="Publications"
            value={publication}
            onChange={(event) => setPublication(event.target.value)}
            options={channels?.map((channel) => ({
              value: channel.PUB_ID,
              label: channel.PUB_NAME,
            }))}
            minWidth="200px"
            maxWidth="200px"
          />

          <CustomSelect
            isMultiple={true}
            label="Sections"
            value={section}
            onChange={(event) => setSection(event.target.value)}
            options={sections?.map((section) => ({
              value: section.SEC_ID,
              label: section.SEC_NAME,
            }))}
            minWidth="200px"
            maxWidth="200px"
          />
          <CustomSelect
            isMultiple={true}
            label="Roles"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            options={userRoles?.map((role) => ({
              value: role.RoleID,
              label: role.Name,
            }))}
            minWidth="200px"
            maxWidth="200px"
          />
          <CustomSelect
            isMultiple={true}
            label="Users"
            value={user}
            onChange={(event) => setUser(event.target.value)}
            options={userListData?.map((user) => ({
              value: user.USERID,
              label: user.name,
            }))}
            minWidth="200px"
            maxWidth="200px"
          />
          <CustomSelect
            isMultiple={true}
            label="Action Status"
            value={actionStatus}
            onChange={(event) => setActionStatus(event.target.value)}
            options={[
              { value: 'allow', label: 'Allow' },
              { value: 'deny', label: 'Deny' },
            ]}
            minWidth="200px"
            maxWidth="200px"
          />
          <Box className="roles-actions">
            <Tooltip title="Reset">
              <CustomIconButton
                variant="contained"
                size="large"
                color="error"
                onClick={handleReset}
                sx={{
                  marginRight: '5px',
                }}
              >
                <RefreshCcw />
              </CustomIconButton>
            </Tooltip>
            <CustomButton
              variant="contained"
              size="medium"
              color="primary"
              onClick={handleSearch}
              sx={{
                marginRight: '5px',
              }}
            >
              Search
            </CustomButton>

            {selectedItems.length > 0 && (
              <>
                <CustomButton
                  variant="contained"
                  color="primary"
                  size="medium"
                  sx={{
                    marginRight: '5px',
                  }}
                  onClick={() => handleBulkAction('allow')}
                  disabled={loading}
                >
                  Allow
                </CustomButton>
                <CustomButton
                  variant="contained"
                  color="primary"
                  size="medium"
                  onClick={() => handleBulkAction('deny')}
                  disabled={loading}
                >
                  Deny
                </CustomButton>
              </>
            )}
          </Box>
        </Box>

        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : tableData.length > 0 ? (
          <Box>
            <TableComponent
              columns={columns}
              data={tableData}
              hasAction={false}
              hasPagination={false}
              hasCheckbox={true}
              selectedItems={selectedItems}
              onCheckboxChange={handleCheckboxChange}
            />
          </Box>
        ) : (
          <NoDataFound />
        )}
      </section>
    </>
  );
};

export default ManageRolesSection;

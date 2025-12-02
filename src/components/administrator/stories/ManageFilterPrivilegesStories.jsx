
import { Box, CircularProgress, Tooltip } from "@mui/material";
import { RefreshCcw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { endPoints } from "../../../api/endpoints";
import { getApiCallSafe, putApiCallSafe } from "../../../api/methods";
import { PATHS } from "../../../routes/routePaths";
import { setAllowedFilterList, setRolesList, setUserList } from "../../../store/actions/dropdownActions";
import Header from "../../common/Header";
import NoDataFound from "../../common/NoDataFound";
import TableComponent from "../../common/TableComponent";
import { CustomSelect, CustomButton, CustomIconButton } from "../../ui";

const breadCrumbs = [
  { label: "Settings", to: PATHS.ADMIN_PAGE },
  { label: "Manage Normal Filters Privileges", to: PATHS.MANAGE_FILTER_PRIVILEGES_STORIES },
];

const ManageFilterPrivilegesStories = () => {
  const dispatch = useDispatch();
  const [filterName, setFilterName] = useState([]);
  const [role, setRole] = useState([]);
  const [user, setUser] = useState([]);
  const [status, setStatus] = useState([]);
  const [userListData, setUserListData] = useState([]);
  const [userRoles, setUserRoles] = useState([]);
  const [filterListData, setFilterListData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [editingRowId, setEditingRowId] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [searchParams, setSearchParams] = useState({});

  // Helper function to create unique row identifier
  const getRowId = (row) => {
    if (
      !row?.user?.USERID ||
      !row?.filter?.filter_id ||
      !row?.role?.RoleID
    ) {
      console.warn('Missing required fields for row ID:', row);
      return `fallback-${Date.now()}-${Math.random()}`;
    }
    return `${row.user.USERID}-${row.filter.filter_id}-${row.role.RoleID}`;
  };

  const columns = [
    {
      label: 'Filter Name',
      key: 'filter',
      type: 'text',
      render: (value) => value?.filter?.filter_name || 'N/A',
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
      render: (value) => value?.user?.name || 'N/A',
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
            color={currentStatus === true ? 'error' : 'success'}
          >
            {isEditing
              ? '...'
              : currentStatus === true
              ? 'Deny'
              : 'Allow'}
          </CustomButton>
        );
      },
    },
  ];

  const fetchUserList = useCallback(async () => {
    try {
      const res = await getApiCallSafe(endPoints.admin.getUserList);
      if (res?.success) {
        dispatch(setUserList(res?.data));
        setUserListData(res?.data);
      } else {
        toast.error(res?.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('Failed to fetch user list:', error);
      toast.error('Failed to load users');
    }
  }, [dispatch]);

  const fetchRolesList = useCallback(async () => {
    try {
      const res = await getApiCallSafe(endPoints.admin.getRoles);
      if (res?.success) {
        dispatch(setRolesList(res.data));
        setUserRoles(res.data);
      } else {
        toast.error(res?.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('Failed to fetch roles list:', error);
      toast.error('Failed to load roles');
    }
  }, [dispatch]);

  const fetchFilterList = useCallback(async () => {
    try {
      const res = await getApiCallSafe(endPoints.admin.getFilterList, { filter_type: 'normal' });
      if (res?.success) {
        dispatch(setAllowedFilterList(res?.data));
        setFilterListData(res?.data);
      } else {
        toast.error(res?.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('Failed to fetch filter list:', error);
      toast.error('Failed to load filters');
    }
  }, [dispatch]);

  const fetchData = async (params) => {
    setLoading(true);
    try {
      const payload = { filter_type: 'normal', ...params };
      const res = await getApiCallSafe(
        endPoints.admin.getManageFiltersPrivilege,
        payload,
        true,
      );
      if (res?.success) {
        // Add unique id field to each item for checkbox functionality
        const dataWithIds = res.data.map((item) => ({
          ...item,
          id: getRowId(item), // Use the unique combination as ID
        }));
        setTableData(dataWithIds);
        // Clear selected items when new data is loaded
        setSelectedItems([]);
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      console.error('Failed to fetch manage filters privilege data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleActionStatusChange = async (row) => {
    const rowId = getRowId(row);

    try {
      setEditingRowId(rowId);
      const payload = {
        filter_updates: [
          {
            user_id: row.user?.USERID,
            filter_id: row.filter?.filter_id,
            filter_type: "normal",
            status: row.status === true ? false : true,
          },
        ],
      };
      const response = await putApiCallSafe(
        endPoints.admin.updateManageFiltersPrivilege,
        payload
      );
      if (response?.success) {
        await fetchData(searchParams);
        toast.success('Status updated successfully');
      } else {
        toast.error('Failed to update status');
      }
    } catch (error) {
      console.error('Failed to update action status:', error);
      toast.error('Failed to update status');
    } finally {
      setEditingRowId(null);
    }
  };

  const handleSearch = () => {
    const newSearchParams = {
      filter_ids: filterName?.map((f) => f?.value),
      role_ids: role?.map((r) => r?.value),
      user_ids: user?.map((u) => u?.value),
      status: status?.map((s) => s?.value),
    };
    setSearchParams(newSearchParams);
    fetchData(newSearchParams);
  };

  const handleReset = () => {
    setFilterName([]);
    setRole([]);
    setUser([]);
    setStatus([]);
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
        user_id: item.user?.USERID,
        filter_id: item.filter?.filter_id,
        filter_type: "normal",
        status: action === 'allow',
      }));

      const payload = {
        filter_updates: updates,
      };

      const response = await putApiCallSafe(
        endPoints.admin.updateManageFiltersPrivilege,
        payload
      );

      if (response?.success) {
        await fetchData(searchParams);
        setSelectedItems([]);
        toast.success(
          `Successfully ${action === 'allow' ? 'allowed' : 'denied'} ${
            selectedDataItems.length
          } items`
        );
      } else {
        toast.error('Failed to update status');
      }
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

  const fetchInitialData = useCallback(async () => {
    const fetchPromises = [];
    if (userRoles?.length === 0) {
      fetchPromises.push(fetchRolesList());
    }
    if (userListData?.length === 0) {
      fetchPromises.push(fetchUserList());
    }
    if (filterListData?.length === 0) {
      fetchPromises.push(fetchFilterList());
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
  }, [userRoles?.length, userListData?.length, filterListData?.length, fetchRolesList, fetchUserList, fetchFilterList]);

  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  return (
    <>
      <Header title="Manage Normal Filters Privileges" breadcrumbs={breadCrumbs} />
      <section className="privileges-box">
        <Box className="privileges-center">
          <CustomSelect
            isMultiple={true}
            label="Filter Name"
            value={filterName}
            onChange={(event) => setFilterName(event.target.value)}
            options={filterListData?.map((filter) => ({
              value: filter.f_id,
              label: filter.f_name,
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
            label="Status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            options={[
              { value: true, label: 'Allow' },
              { value: false, label: 'Deny' },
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

export default ManageFilterPrivilegesStories;

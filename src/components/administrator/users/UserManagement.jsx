import { Box, Divider, Tab, Tabs, Skeleton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { useFormik } from 'formik';
import { Check, Plus, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { endPoints } from '../../../api/endpoints';
import { deleteApiCallSafe } from '../../../api/methods';
import { PATHS } from '../../../routes/routePaths';
import { toggleItem } from '../../../utils/tableUtils';
import Header from '../../common/Header';
import NoDataFound from '../../common/NoDataFound';
import TableComponent from '../../common/TableComponent';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomSelect, CustomButton } from '../../ui';
import { useUserManagementAPI } from './UserManagementApi';
import DuplicateUserModal from './usersModal/DuplicateUserModal';
import MapUserModal from './usersModal/MapUserModal';
import UserExportModal from './usersModal/UserExportModal';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'User Management', to: PATHS.USER_MANAGEMENT },
];

// Table Skeleton Loader Component
const TableSkeleton = ({ hasCheckbox = true }) => {
  const shimmerAnimation = {
    '@keyframes shimmer': {
      '0%': { backgroundPosition: '-200% 0' },
      '100%': { backgroundPosition: '200% 0' }
    }
  };

  const shimmerStyle = {
    background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
    borderRadius: '4px',
  };

  return (
    <TableContainer component={Paper} sx={{ ...shimmerAnimation }}>
      <Table>
        <TableHead>
          <TableRow>
            {hasCheckbox && (
              <TableCell sx={{ width: '50px' }}>
                <Skeleton variant="rectangular" width={20} height={20} sx={shimmerStyle} />
              </TableCell>
            )}
            <TableCell><Skeleton variant="text" width={100} height={20} sx={shimmerStyle} /></TableCell>
            <TableCell><Skeleton variant="text" width={100} height={20} sx={shimmerStyle} /></TableCell>
            <TableCell><Skeleton variant="text" width={100} height={20} sx={shimmerStyle} /></TableCell>
            <TableCell><Skeleton variant="text" width={80} height={20} sx={shimmerStyle} /></TableCell>
            {hasCheckbox && <TableCell><Skeleton variant="text" width={80} height={20} sx={shimmerStyle} /></TableCell>}
            <TableCell align="right">
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
              <Skeleton variant="text" width={80} height={20} sx={shimmerStyle} />
              </Box>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {[...Array(10)].map((_, index) => (
            <TableRow key={index}>
              {hasCheckbox && (
                <TableCell>
                  <Skeleton variant="rectangular" width={20} height={20} sx={shimmerStyle} />
                </TableCell>
              )}
              <TableCell>
                <Skeleton variant="text" width="80%" height={20} sx={shimmerStyle} />
              </TableCell>
              <TableCell>
                <Skeleton variant="text" width="70%" height={20} sx={shimmerStyle} />
              </TableCell>
              <TableCell>
                <Skeleton variant="text" width="70%" height={20} sx={shimmerStyle} />
              </TableCell>
              <TableCell>
                <Skeleton variant="text" width="60%" height={20} sx={shimmerStyle} />
              </TableCell>
              {hasCheckbox && (
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Skeleton variant="circular" width={18} height={18} sx={shimmerStyle} />
                    <Skeleton variant="circular" width={18} height={18} sx={shimmerStyle} />
                  </Box>
                </TableCell>
              )}
              <TableCell align="right">
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                  <Skeleton variant="circular" width={20} height={20} sx={shimmerStyle} />
                  <Skeleton variant="circular" width={20} height={20} sx={shimmerStyle} />
                  <Skeleton variant="circular" width={20} height={20} sx={shimmerStyle} />
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

const UserManagement = () => {
  // TODO: Consider adding user activity tracking
  // TODO: Implement user session timeout handling
  // TODO: Add user preference caching for better performance
  
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { 
    channels = [], 
    roles = [], 
    sectionByChannelId = [], 
    users = []
   } = useSelector((state) => state.dropdown.dropdownData);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [duplicateModal, setDuplicateModal] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemId, setItemId] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [tableDate, setTableData] = useState([]);
  const [pagination, setPagination] = useState([]);
  const [params, setParams] = useState({
    per_page: 15,
    page: 1,
    value: 0,
  });

  const {
    fetchChannel,
    fetchRolesList,
    fetchSectionByChannel,
    fetchUserList,
    fetchUserManagementData,
    enableDisableUser,
  } = useUserManagementAPI(dispatch);

  const formik = useFormik({
    initialValues: {
      publication_id: '',
      section_id: '',
      sub_section_id: '',
      role_id: '',
      users_ids: []
    },
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      try {
        fetchData();
      } catch (error) {
        console.error('Search failed:', error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const fetchData = async () => {
    setLoading(true);
    const payload = {
      ...params,
      ...formik.values,
    };

    try {
      const result = await fetchUserManagementData(payload);
      if (result) {
        setTableData(result.data);
        setPagination(result.pagination);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    // Performance note: Consider memoizing column definitions for large datasets
    {
      label: 'User Name',
      key: 'USERNAME',
      type: 'text',
      render: (value) => value?.USERNAME || 'N/A',
    },
    {
      label: 'First Name',
      key: 'FIRSTNAME',
      type: 'text',
      render: (value) => value?.FIRSTNAME || 'N/A',
    },
    {
      label: 'Last Name',
      key: 'LASTNAME',
      type: 'text',
      render: (value) => value?.LASTNAME || 'N/A',
    },
    {
      label: 'Role',
      key: 'role',
      type: 'text',
      render: (value) => value?.role?.Name || 'N/A',
    },
    params.value === 0 && {
      label: 'Status',
      key: '2fa_status',
      render: (value) => {
        // const {2fa_status,} = value;
        return (
          <Box sx={{ display: 'flex' }}>
            {value?.["2fa_status"].status ? (
              <Check color="green" size={18} />
            ) : (
              <span style={{ width: 18, height: 18 }} />
            )}
            (2FA <User color="red" size={18} /> )
          </Box>
        );
      },
    },
  ];

  const handleEdit = (item) => {
    navigate(`/user_management/add_edit/${item.USERID}`);
  };

  const handleDelete = (item) => {
    setItemId(item.USERID);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setItemId(null);
  };

  const handleConfirmDelete = async () => {
    if (!itemId) return;
    setLoading(true)
    const res = await deleteApiCallSafe(endPoints.admin.deleteUser, { id: itemId });
    if (res?.success) {
      toast.success("User deleted successfully");
      try {
        fetchData();
      } catch (error) {
        console.error('failed:', error);
      }

    } else {
      toast.error(res?.message || "Something went wrong while deleting user")
    }
    setLoading(false)
    setIsDeleteModalOpen(false);
    setItemId(null);
  };

  const handleChange = (event, newValue) => {
    setSelectedItems([]);
    setParams({
      per_page: 15,
      page: 1,
      value: newValue,
    })
  };

  useEffect(() => {
    if (channels?.length === 0)
      fetchChannel();
    if (roles?.length === 0)
      fetchRolesList();
    if (users?.length === 0)
      fetchUserList()
  }, [])

  useEffect(() => {
    if (formik.values?.publication_id?.value) {
      fetchSectionByChannel(formik.values.publication_id?.value);
    }
    
  }, [formik.values?.publication_id?.value])

  useEffect(() => {
    fetchData();
  }, [params]);

  const allIds = tableDate.reduce((ids, item) => {
    ids.push(item.USERID);
    return ids;
  }, []);

  return (
    <>
      <Header title="User Management" breadcrumbs={breadCrumbs}>
        <CustomButton
          variant="contained"
          color="primary"
          startIcon={<Plus size={16} />}
          onClick={() => {
            navigate('/user_management/add_edit');
          }}
        >
          Add New
        </CustomButton>
      </Header>
      <section className="privileges-box">
        <form onSubmit={formik.handleSubmit}>
          <Box className="privileges-wrap-v2">
            {selectedItems.length === 0 && (
              <>
                <Box className="privileges-col-v2">
                  <CustomSelect

                    name="publication_id"
                    label="Channel"
                    value={formik.values.publication_id}
                    onChange={formik.handleChange}
                    options={channels?.map(
                      (channel) => ({ value: channel.PUB_ID, label: channel.PUB_NAME }
                      ))}
                  />
                </Box>
                <Box className="privileges-col-v2">
                  <CustomSelect
                    name="section_id"
                    label="Section"
                    value={formik.values.section_id}
                    onChange={formik.handleChange}
                    options={sectionByChannelId?.map(
                      (section) => ({ value: section.SEC_ID, label: section.SEC_NAME })
                    )}
                    isCustomEmptyMessage={formik.values?.publication_id?.value ? false : true}
                    customEmptyMessage={'Please select channel first'}
                  />
                </Box>
                <Box className="privileges-col-v2">
                  <CustomSelect
                    label="Roles"
                    name="role_id"
                    value={formik.values.role_id}
                    onChange={formik.handleChange}
                    options={roles?.map((role) => ({ value: role.RoleID, label: role.Name }))}
                  />
                </Box>
                <Box className="privileges-col-v2">
                  <CustomSelect
                    label="Users"
                    name="users_ids"
                    value={formik.values.users_ids}
                    onChange={formik.handleChange}
                    isMultiple={true}
                    options={users?.map((user) => ({ value: user.USERID, label: user.name }))}
                  />
                </Box>
                <Box className="privileges-col-button">
                  <CustomButton
                    variant="outlined"
                    color="primary"
                    sx={{ marginTop: '27px' }}
                    type="submit"
                    disabled={formik.isSubmitting}
                  >
                    {formik.isSubmitting ? 'Searching...' : 'Search'}
                  </CustomButton>
                </Box>
                <Divider
                  sx={{ marginTop: '40px', height: '50px' }}
                  orientation="vertical"
                  flexItem
                />
              </>
            )}
            <Box className="privileges-col-v2">
              <CustomSelect
                label="Action"
                onChange={(event) => {
                  if (1 === event.target.value.value) {
                    setIsModalOpen(true);
                  }
                  if (3 === event.target.value.value) {
                    setIsExportModalOpen(true);
                  }
                }}
                options={[
                  { value: 1, label: 'Map Users' },
                  { value: 2, label: 'Add Multiple' },
                  { value: 3, label: 'Export To Excel' },
                ]}
                placeholder="Select One"
              />
            </Box>
          </Box>
        </form>
        <Box
          sx={{ borderBottom: 1, borderColor: 'divider', marginBottom: '16px' }}
        >
          <Tabs value={params.value} onChange={handleChange} >
            <Tab
              sx={{ textTransform: 'none' }}
              label={`Active Users (20/100)`}
            />
            <Tab sx={{ textTransform: 'none' }} label="Inactive Users (15)" />
          </Tabs>
        </Box>
        <Box className="table-outers">        
        {loading ? 
          <TableSkeleton hasCheckbox={params.value === 0} />
         :
          tableDate.length === 0 ? <NoDataFound /> :
          <TableComponent
            columns={columns}
            data={tableDate}
            hasAction={true}
            hasCheckbox={params.value === 0 ? true : false}
            onEdit={handleEdit}
            isEdit={params.value === 0 ? true : false}
            isDelete={params.value === 0 ? true : false}
            onDelete={handleDelete}
            onCheckboxChange={(e, item) => {
              toggleItem(e, item.USERID, selectedItems, setSelectedItems, allIds);
            }}
            checkedIDtype="USERID"
            selectedItems={selectedItems}
            isCopy={params.value === 0 ? true : false}
            isCopyFunction={(item) => {
              setItemId(item.USERID);
              setDuplicateModal(true);
            }}
            activateAuthorFunction={() => { }}
            isUser={true}
            currentPage={params.page}
            totalPages={pagination?.total_pages}
            onPageChange={(event, page) => {
              event.preventDefault();
              setParams({ ...params, page });
            }}
            itemsPerPage={pagination?.per_page}
            totalItems={pagination?.total_items}
            isEnableDisable={true}
            isEnableDisableFunction={item => enableDisableUser(item.USERID, !item.user_is_disable)}
          />
        }
        </Box>
      </section>
      <ConfirmationModal
        open={isDeleteModalOpen}
        handleClose={handleCloseDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete User with ID: ${itemId}?`}
        confirmFunc={handleConfirmDelete}
        confirmText="Delete"
        isDeleteModal={true}
      />
      <MapUserModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
      <DuplicateUserModal
        isModalOpen={duplicateModal}
        setIsModalOpen={setDuplicateModal}
        fetchTableData={fetchData}
        id={itemId}
      />
      {isExportModalOpen &&
        <UserExportModal
          isModalOpen={isExportModalOpen}
          setIsModalOpen={setIsExportModalOpen}
        />
      }
    </>
  );
};

export default UserManagement;

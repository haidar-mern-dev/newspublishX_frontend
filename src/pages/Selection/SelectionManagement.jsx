import {
  Typography,
  Grid,
  Paper,
  ListItem,
  ListItemText,
  Box,
} from '@mui/material';
import { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import 'assets/scss/SelectionManagement.scss';
import { toast } from 'sonner';
import Header from 'components/common/Header';
import CustomButton from 'components/form/Button';
import {
  getLeftMenu,
  getRoleDetailsPrivilege,
  updateRolePrivilege,
} from '../../api/admin';
import RoleFormModal from '../../components/administrator/roles/RoleFormModal';
import NoDataFound from '../../components/common/NoDataFound';
import { CustomCheckbox } from '../../components/ui';
import { useError } from '../../contexts/ErrorContext';
import { PATHS } from '../../routes/routePaths';
import {
  updateEditedPrivileges,
  createActionData,
} from '../../utils/admin/roleManagementUtils';

const SelectionManagement = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { handleApiError } = useError();
  const [privilegesData, setPrivilegesData] = useState({});
  const [breadcrumbs, setBreadcrumbs] = useState([]);
  const [selectedLeftMenuId, setSelectedLeftMenuId] = useState(null);
  const [selectedSlug, setSelectedSlug] = useState('');
  const [rolePrivileges, setRolePrivileges] = useState({});
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editedPrivileges, setEditedPrivileges] = useState({});
  const [leftMenu, setLeftMenu] = useState([]);
  //prevent the object from being recreated on every render
  const roleData = useMemo(() => location.state || {}, [location.state]);
  console.log({ location: location.state });
  // slug = privilege category (e.g., 'articles_images_statuses')
  // gIdx = group index within that category
  // aIdx = action index within that group

  const toggleAllowed = (slug, gIdx, aIdx) => {
    setPrivilegesData((prev) => {
      // Step 1: Create a copy of the current privileges data to avoid mutation
      const updated = { ...prev };

      // Step 2: Navigate to the specific action using the indices
      const action = updated[slug][gIdx].actions[aIdx];

      // Step 3: Toggle the allowed status
      action.allowed = !action.allowed;

      // Step 4: Track this change in editedPrivileges for API submission
      // We need the group name to maintain the correct structure
      const groupName = updated[slug][gIdx].group;
      // Create a standardized action data object
      const actionData = createActionData(action);
      // Add/update
      setEditedPrivileges((prev) =>
        updateEditedPrivileges(prev, slug, groupName, actionData)
      );
      return { ...updated };
    });
  };

  const handleEditRole = () => {
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
  };

  const handleSave = async () => {
    const payload = { id: roleData.roleId, ...editedPrivileges };
    const response = await updateRolePrivilege(payload, handleApiError);
    if (response.success) {
      toast.success('Privileges updated successfully');
      setEditedPrivileges({});
      fetchRoleDetailsPrivilege();
    }
  };

  const fetchRoleDetailsPrivilege = async () => {
    const response = await getRoleDetailsPrivilege(
      { id: roleData.roleId },
      handleApiError
    );
    if (response.success) {
      const privObj = response?.data?.privileges || {};
      setRolePrivileges(privObj);
      setPrivilegesData(JSON.parse(JSON.stringify(privObj)));
    }
  };

  const handleLeftMenuClick = (item) => {
    setSelectedLeftMenuId(item.id);
    const slug = item.to?.startsWith('/') ? item.to.slice(1) : item.to;
    setSelectedSlug(slug);
  };

  const fetchLeftMenu = async () => {
    const response = await getLeftMenu({ id: roleData.roleId }, handleApiError);
    if (response.success) {
      setLeftMenu(response.data);
    }
  };

  useEffect(() => {
    if (!roleData.roleId) {
      navigate(PATHS.ROLE_MANAGEMENT);
      return;
    }

    setBreadcrumbs([
      { label: 'Administrator', to: PATHS.ADMIN },
      { label: 'Role Management', to: PATHS.ROLE_MANAGEMENT },
      { label: roleData.roleName || 'Role Details', to: '#' },
    ]);
    fetchLeftMenu();
    fetchRoleDetailsPrivilege();
  }, [roleData, navigate]);
  console.log({ rolePrivileges });
  return (
    <>
      <Header
        title={<>Role Management → {roleData.roleName}</>}
        breadcrumbs={breadcrumbs}
      >
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          onClick={handleEditRole}
        >
          Edit Role
        </CustomButton>
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          onClick={handleSave}
        >
          Save
        </CustomButton>
      </Header>
      <Grid container columnSpacing={3} className="sectionsPage">
        <Grid item xs={3}>
          {/* Left side */}
          <Paper className="sectionsList">
            <Typography variant="h6">
              {selectedLeftMenuId
                ? leftMenu.find((item) => item.id === selectedLeftMenuId)?.label
                : 'Privilege Categories'}
            </Typography>
            {leftMenu?.map((item) => {
              const foundsSlug = item.to?.startsWith('/')
                ? item.to.slice(1)
                : item.to;
              const privilegesForSlug = rolePrivileges[foundsSlug] || [];
              const allowedActionsCount = privilegesForSlug.reduce(
                (count, group) => {
                  return (
                    count +
                    group.actions.filter((action) => action.allowed).length
                  );
                },
                0
              );
              return (
                <ListItem
                  button
                  key={item.id}
                  className={'clickableList'}
                  selected={selectedLeftMenuId === item.id}
                  onClick={() => handleLeftMenuClick(item)}
                >
                  <ListItemText
                    primary={item?.label}
                    secondary={allowedActionsCount}
                  />
                </ListItem>
              );
            })}
          </Paper>
        </Grid>
        <Grid item xs={9}>
          {/* Right side  to show based on the selected leftsection */}
          <Paper className="statusesList">
            {!selectedSlug ? (
              <NoDataFound
                title="Select a Privilege Category"
                description="Choose a category from the left menu to view and manage its privileges."
                showButton={false}
                customStyles={{
                  minHeight: '400px',
                  border: 'none',
                  backgroundColor: 'transparent',
                }}
              />
            ) : (
              <Box>
                <Box className="rightSideList">
                  <Typography variant="h6">
                    {leftMenu.find((item) => item.id === selectedLeftMenuId)
                      ?.label || 'Privileges'}
                  </Typography>
                </Box>
                {selectedSlug &&
                  rolePrivileges[selectedSlug]?.map((priv, gIdx) => (
                    <Box key={priv?.group} sx={{ mb: 3 }}>
                      <Typography className="statusName">
                        {priv?.description}
                      </Typography>
                      {priv?.actions?.map((action, aIdx) => (
                        <ListItem
                          key={action?.id}
                          className="clickableWithBorder"
                        >
                          <Box className="checkboxContainer">
                            <CustomCheckbox
                              edge="start"
                              checked={
                                privilegesData[selectedSlug][gIdx].actions[aIdx]
                                  .allowed
                              }
                              tabIndex={-1}
                              disableRipple
                              onClick={() => {
                                console.log(
                                  'selectedSlug',
                                  selectedSlug,
                                  'gIdx',
                                  gIdx,
                                  'aIdx',
                                  aIdx,
                                  'action',
                                  action,
                                  'privilegesData',
                                  privilegesData,
                                  priv
                                );
                                toggleAllowed(selectedSlug, gIdx, aIdx);
                              }}
                            />
                            <ListItemText
                              primary={action?.name}
                              secondary={action?.description}
                            />
                          </Box>
                        </ListItem>
                      ))}
                    </Box>
                  ))}
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>

      <RoleFormModal
        open={isEditModalOpen}
        handleClose={handleCloseEditModal}
        editData={{
          RoleID: roleData.roleId,
          Name: roleData.roleName,
          Description: roleData?.roleDescription,
        }}
        onSuccess={() => {
          handleCloseEditModal();
          // Refetch left menu and privileges after editing role
          fetchLeftMenu();
          fetchRoleDetailsPrivilege();
        }}
      />
    </>
  );
};

export default SelectionManagement;

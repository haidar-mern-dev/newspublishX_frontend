import { Box, CircularProgress } from "@mui/material";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { toast } from 'sonner';
import { endPoints } from "../../../../api/endpoints";
import { getApiCall, postApiCall } from "../../../../api/methods";
import { toggleItem } from "../../../../utils/tableUtils";
import ReusableModal from "../../../common/ReusableModal";
import TableComponent from "../../../common/TableComponent";
import { CustomButton } from "../../../ui";

const EditGroupMemberModal = ({ isModalOpen, setIsModalOpen, groupId, setGroupId }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [initSelectedItems, setInitSelectedItems] = useState([]);
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const columns = [
    {
      label: 'User Name', key: 'USERNAME', type: 'text',
      render: (value) => value?.USERNAME || 'N/A'
    },
    {
      label: 'First Name', key: 'FIRSTNAME', type: 'text',
      render: (value) => value?.FIRSTNAME || 'N/A'
    },
    {
      label: 'Last Name', key: 'LASTNAME', type: 'text',
      render: (value) => value?.LASTNAME || 'N/A'
    },
    {
      label: 'Role', key: 'RoleID', type: 'text',
      render: (value) => value?.role?.Name || 'N/A'
    },
  ];

  const fetchUsers = async () => {
    try {
      setIsLoading(true)
      const res = await getApiCall(endPoints.admin.showGroup, { id: groupId });
      const init = res?.data?.users.filter((user) => user?.assigned_to_group !== false).map((user) => user.USERID);
      setSelectedItems(init);
      setInitSelectedItems(init);
      setUsers(res?.data?.users);

    } catch (error) {
      console.log('something went wrong', error);

    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers();
  }, [groupId])

  const allIds = users.reduce((ids, user) => [...ids, user.USERID], []);

  const handleSave = async () => {
    try {
      setIsLoading(true);
      const payload = {
        id: groupId,
        users: [
          {
            assign: true,
            user_ids: selectedItems
          },
          ...(initSelectedItems.filter(item => !selectedItems.includes(item)).length > 0 ? [
            {
              assign: false,
              user_ids: initSelectedItems.filter(item => !selectedItems.includes(item))
            }
          ] : [])
        ]
      }
      await postApiCall(endPoints.admin.mergeUsersToGroup, payload);
      fetchUsers();
      setGroupId(null);
      setIsModalOpen(false);
      toast.success('Group Edit successfully');
    } catch (error) {
      toast.error('Something went wrong');
      console.log('something went wrong', error);
      setIsLoading(false)
    }
  }

  return (
    <div>
      <ReusableModal
        open={isModalOpen}
        handleClose={() => setIsModalOpen(false)}
        title="Add/Remove Group Members"
        bottomPadding={true}
      >
        <Box className="formPad noPad">
          {isLoading ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height="300px"
            >
              <CircularProgress />
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box
                sx={{
                  display: 'flex',
                  marginTop: '0 -6px 0 ',
                  width: '100%',
                  flexWrap: 'wrap',
                }}
              >
                {/* <Box sx={{ width: '100%', padding: '0 0px' }}>
                  <CustomButton
                    variant="contained"
                    color="primary"
                    size="large"
                    // startIcon={<Plus size={16} />}
                    onClick={() => {
                      // setIsEdit(false);
                      // setEditItem(null);
                      // setAddEditModalOpen(true);
                    }}
                  >
                    Add New
                  </CustomButton>
                  <CustomButton
                    variant="contained"
                    color="primary"
                    size="large"
                  // startIcon={<Plus size={16} />}
                  // onClick={() => {
                  //   setIsEdit(false);
                  //   setEditItem(null);
                  //   setAddEditModalOpen(true);
                  // }}
                  >
                    Add New
                  </CustomButton>
                </Box> */}
                <TableComponent
                  columns={columns}
                  data={users}
                  hasAction={false}
                  hasCheckbox={true}
                  onEdit={() => {
                  }}
                  onDelete={() => { }}
                  onCheckboxChange={(e, item) => {
                    toggleItem(e, item.USERID, selectedItems, setSelectedItems, allIds);
                  }}
                  selectedItems={selectedItems}
                  checkedIDtype="USERID"
                />
              </Box>
              <Box
                className="formActions"
                sx={{
                  position: 'sticky',
                  bottom: 0,
                  backgroundColor: '#fff',
                  padding: '5px 0px 24px  0px',
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '10px',
                  width: '100%',
                }}
              >
                <CustomButton
                  variant="contained"
                  color="primary"
                  size="medium"
                  type="submit"
                  onClick={handleSave}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    'Save'
                  )}
                </CustomButton>
              </Box>
            </Box>
          )}
        </Box>
      </ReusableModal>
    </div>
  )
}

EditGroupMemberModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  groupId: PropTypes.bool.isRequired,
  setGroupId: PropTypes.func
};

export default EditGroupMemberModal
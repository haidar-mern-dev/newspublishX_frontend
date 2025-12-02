import { Box, CircularProgress } from "@mui/material";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { endPoints } from "../../../../api/endpoints";
import { getApiCall } from "../../../../api/methods";
import ReusableModal from "../../../common/ReusableModal";
import TableComponent from "../../../common/TableComponent";

const DisplayGroupModal = ({ isModalOpen, setIsModalOpen, groupId }) => {
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const fetchUsers = async () => {
    try {
      setIsLoading(true)
      const res = await getApiCall(endPoints.admin.showGroup, { id: groupId });

      setUsers(res?.data?.users.filter((user) => user?.assigned_to_group !== false));

    } catch (error) {
      console.log('something went wrong', error);

    } finally {
      setIsLoading(false)
    }
  }

  const columns = [
    {
      label: 'First Name', key: 'FIRSTNAME', type: 'text',
      render: (value) => value?.FIRSTNAME || 'N/A'
    },
    {
      label: 'Last Name', key: 'LASTNAME', type: 'text',
      render: (value) => value?.LASTNAME || 'N/A'
    },
  ];

  useEffect(() => {
    fetchUsers()
  }, [groupId])

  return (
    <>
      <ReusableModal
        open={isModalOpen}
        handleClose={() => setIsModalOpen(false)}
        title="Group Details"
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
                <TableComponent
                  columns={columns}
                  data={users}
                  hasAction={false}
                  hasCheckbox={false}
                  onEdit={() => { }}
                  onDelete={() => { }}
                />
              </Box>
            </Box>
          )}
        </Box>
      </ReusableModal>
    </>
  )
}

DisplayGroupModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  groupId: PropTypes.bool.isRequired,
};

export default DisplayGroupModal
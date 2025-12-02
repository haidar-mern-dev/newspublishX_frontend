import { Box } from "@mui/material";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { endPoints } from "../../../../api/endpoints";
import { getApiCall, postApiCallSafe } from "../../../../api/methods";
import { setUserList } from "../../../../store/actions/dropdownActions";
import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomSelect } from "../../../ui";

const MapUserModal = ({ isModalOpen, setIsModalOpen }) => {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.dropdown.dropdownData);
  const [payload, setPayload] = useState(
    {
      user: '',
      to: [],
    }
  );
  const [isLoading, setIsLoading] = useState(false)

  const fetchUserList = async () => {
    try {
      const res = await getApiCall(endPoints.admin.getUserList, {
        order_by: "LASTNAME",
        order_direction: "asc"
      });
      dispatch(setUserList(res?.data));
    } catch (error) {
      console.log('something went wrong while fetching users', error);
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true)
    const res = await postApiCallSafe(endPoints.admin.mapUsers,{
      user_from: payload.user.value,
      users_to: payload.to.map((to) => to.value),
    });
    if (res?.success) {
      toast.success("User mapped successfully")
      setIsModalOpen(false)
      setPayload({
        user: '',
        to: [],
      })
    } else {
      toast.error(
        res?.message || "Something went wrong while mapping users"
      )
    }
    setIsLoading(false)
  };

  useEffect(() => {
    if (users?.length === 0)
      fetchUserList()
  }, []);

  const handleClose = () => {
    setIsModalOpen(false);
    setPayload({
      user: '',
      to: [],
    })
  }
  
  return (
    <>
      <ReusableModal
        open={isModalOpen}
        title="Map User"
        handleClose={handleClose}
      >
        <form onSubmit={handleSubmit}>
          <Box
            sx={{
              display: 'flex',
              marginTop: '0 -6px 0 ',
              width: '100%',
              flexWrap: 'wrap',
            }}
          >
            <Box sx={{ width: '100%', padding: '0 6px 16px' }}>
              <CustomSelect
                label="Copy user info from:"
                name="action"
                required={true}
                onChange={(e) => {
                  setPayload({ ...payload, user: e.target.value })
                }}
                value={payload.user}
                options={users?.map((user) => ({ value: user.USERID, label: user.name }))}
              />
            </Box>
            <Box sx={{ width: '100%', padding: '0 6px 16px' }}>
              
              <CustomSelect
                label="TO"
                name="action"
                isMultiple={true}
                required={true}
                value={payload.to}
                onChange={(e) => {
                  setPayload({ ...payload, to: e.target.value })
                }}
                options={users?.map((user) => ({ value: user.USERID, label: user.name }))}
              />
            </Box>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
            <CustomButton
              variant="contained"
              color="primary"
              size="medium"
              loading={isLoading}
              type="submit"
            >
              Save
            </CustomButton>
          </Box>
        </form>
      </ReusableModal>
    </>
  )
}

MapUserModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  groupId: PropTypes.bool.isRequired,
};

export default MapUserModal
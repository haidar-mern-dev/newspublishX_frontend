import { Box, CircularProgress } from "@mui/material";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from 'sonner';

import { endPoints } from "../../../../api/endpoints";
import { getApiCall, postApiCall } from "../../../../api/methods";
import { setRolesList } from "../../../../store/actions/dropdownActions";
import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomSelect } from "../../../ui";

const ImportModal = ({ isModalOpen, setIsModalOpen }) => {
  const dispatch = useDispatch();
  const { roles } = useSelector((state) => state.dropdown.dropdownData);
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState(undefined);

  const handleInputChange = (selectedOption) => {
    setSelectedRole(selectedOption.target.value);
  };

  const fetchRoles = async () => {
    try {
      const res = await getApiCall(endPoints.admin.getRoles);
      dispatch(setRolesList(res.data))
    } catch (error) {
      console.log('something went wrong', error);
    }
  }

  const importRoleInAuthor = async () => {
    try {
      setLoading(true)
      await postApiCall(endPoints.admin.importRoleInAuthor, { role_id: selectedRole.value });
      toast.success("Role imported successfully");
      setSelectedRole(undefined);
      setIsModalOpen(false);
    } catch (error) {
      console.log('something went wrong', error);
      toast.error(error?.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (roles?.length === 0) {
      fetchRoles()
    }
  }, []);

  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={() => {
        setSelectedRole(undefined);
        setIsModalOpen(false);
      }}
      title="Import Author"
    >
      <Box className="formPad noPad">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box>
            <Box sx={{ width: '100%', padding: '0 6px 32px' }}>
              <CustomSelect
                isMultiple={false}
                required={true}
                name="sections"
                label="Role"
                value={selectedRole}
                placeholder="Select Role"
                onChange={handleInputChange}
                options={roles?.map((role) => ({ value: role.RoleID, label: role.Name }))}
              />
            </Box>
          </Box>
          <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
            <CustomButton
              variant="contained"
              color="primary"
              size="medium"
              type="submit"
              onClick={importRoleInAuthor}
              disabled={loading || !selectedRole}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                'Import'
              )}
            </CustomButton>
          </Box>
        </Box>
      </Box>
    </ReusableModal>
  )
}

ImportModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
};

export default ImportModal
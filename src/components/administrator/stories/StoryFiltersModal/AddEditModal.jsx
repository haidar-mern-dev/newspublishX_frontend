import { Box, CircularProgress } from "@mui/material";
import PropTypes from "prop-types";
import { useState } from "react";

import ReusableModal from "../../../common/ReusableModal";
import FilterStartEndContent from "../../../popups/StoriesAndMedia/FilterStartEndContent";
import { CustomButton, CustomInput, CustomSelect } from "../../../ui";

const AddEditModal = ({ isModalOpen, setIsModalOpen, isEdit }) => {
  const [formData, setFormData] = useState({
    filterName: "",
    type: "",
    privilege: "",
    roles: "",
    users: "",
  });

  const [isSaving, setIsSaving] = useState(false);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
    <ReusableModal
      open={isModalOpen}
      bottomPadding={true}
      handleClose={() => setIsModalOpen(false)}
      title={`${isEdit ? "Edit" : "Add"} Story Filters Modal`}
    >
      <form>
      <Box className="formPad noPad">
        {isSaving ? (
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
            {!isEdit ? <Box
              sx={{
                display: 'flex',
                marginTop: '0 -6px 0 ',
                width: '100%',
                flexWrap: 'wrap',
              }}
            >
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Filter Name"
                  id="filterName"
                  name="filterName"
                // required={true}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomSelect
                  label="Type"
                  name="type"
                  required={true}
                  isMultiple={false}
                  options={[{ value: 1, label: 'Writing Direction' }]}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomSelect
                  label="Privilege"
                  name="privilege"
                  required={true}
                  isMultiple={false}
                  value={formData.privilege}
                  onChange={handleInputChange}
                  options={[{ value: 1, label: 'Privilege Direction' }]}
                />
              </Box>

              <Box sx={{ width: '50%', padding: '0 6px' }}>
                {formData.privilege?.value === 1 && <CustomSelect
                  label="Roles"
                  name="roles"
                  required={true}
                  isMultiple={false}
                  onChange={handleInputChange}
                  options={[{ value: 1, label: 'Roles Direction' }]}
                />}
              </Box>

              <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
                {formData.roles?.value === 1 && <CustomSelect
                  label="Users"
                  name="users"
                  required={true}
                  isMultiple={false}
                  onChange={handleInputChange}
                  options={[{ value: 1, label: 'Users Direction' }]}
                />}
              </Box>

            </Box> : <FilterStartEndContent />}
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
                onClick={() => setIsSaving(false)}
                disabled={isSaving}
              >
                {isSaving ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Save'
                )}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>
      </form>
    </ReusableModal>
  )
}

AddEditModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
};

export default AddEditModal
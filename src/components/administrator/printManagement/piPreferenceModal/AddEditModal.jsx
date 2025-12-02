import { Box, CircularProgress } from "@mui/material";
import PropTypes from "prop-types";

import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomInput, CustomSelect } from "../../../ui";


const AddEditModal = ({ isModalOpen, setIsModalOpen, isEdit }) => {
  const isSaving = false

  return (
    <ReusableModal
      open={isModalOpen}
      bottomPadding={true}
      handleClose={() => setIsModalOpen(false)}
      title={`${isEdit ? 'Edit' : 'Add New'} Tag`}
    >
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
            <Box
              sx={{
                display: 'flex',
                marginTop: '0 -6px 0 ',
                width: '100%',
                flexWrap: 'wrap',
              }}
            >
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Name"
                  id="name"
                  name="name"
                  required={true}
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
                <CustomInput
                  label="Translation"
                  id="translation"
                  name="translation"
                />
              </Box>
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
                // onClick={saveCommon}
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
    </ReusableModal>
  )
}

AddEditModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
};

export default AddEditModal
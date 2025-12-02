import { Box, CircularProgress } from "@mui/material";
import PropTypes from "prop-types";

import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomFileUpload, CustomInput } from "../../../ui";


const AddActionModal = ({ isModalOpen, setIsModalOpen }) => {
  const isSaving = false

  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={() => setIsModalOpen(false)}
      title="Subsection Sections Management"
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
                  label="Subsection ID"
                  id="subsectionId"
                  name="subsectionId"
                  required={true}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Subsection Name"
                  id="subsectionName"
                  name="subsectionName"
                  required={true}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Subsection Info"
                  id="subsectionInfo"
                  name="subsectionInfo"
                  required={true}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Subsection Display ID"
                  id="subsectionDisplayId"
                  name="subsectionDisplayId"
                  required={true}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Reference"
                  id="reference"
                  name="reference"
                  required={true}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Subsection Order"
                  id="subsectionOrder"
                  name="subsectionOrder"
                  required={true}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Subsection Description"
                  id="subsectionDescription"
                  name="subsectionDescription"
                  required={true}
                />
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px' }}>
                <CustomInput
                  label="Image Url"
                  id="imageUrl"
                  name="imageUrl"
                  required={true}
                />
              </Box>
              <Box sx={{ width: '100%', padding: '0 6px' }}>
                <CustomFileUpload
                  label="upload file"
                  // subLabel="or drag and drop it here"
                  setFiles={() => { }}
                  files={[]}
                  id="upload_media"
                />
              </Box>
              {/* <Box sx={{ width: '50%', padding: '0 6px' }}>
                <p>Action</p>
                <CustomButton
                  variant="contained"
                  color="primary"
                  size="large"
                  startIcon={<Settings color="white" size={18} />}
                  onClick={() => {
                    // setWpModalOpen(true);
                  }}
                  sx={{marginRight: '10px'}}
                >
                </CustomButton>
                <CustomButton
                  variant="contained"
                  color="primary"
                  size="large"
                  startIcon={<CirclePlus color="#white  " size={18} />}
                  onClick={() => {
                    // setWpModalOpen(true);
                  }}
                >
                  Add WP
                </CustomButton>


              </Box> */}
            </Box>
            <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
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
                  "Save"
                )}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>
    </ReusableModal>
  )
}

AddActionModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
};

export default AddActionModal
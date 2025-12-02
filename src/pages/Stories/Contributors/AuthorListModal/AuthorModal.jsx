import { Box, CircularProgress } from "@mui/material";
import PropTypes from "prop-types";
import { CustomButton, CustomFileUpload, CustomInput, CustomSelect } from "../../../../components/ui";

const AuthorModal = ({ isModalOpen, setIsModalOpen }) => {
  const isSaving = false

  return (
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
                label="Author Name"
                id="Channel"
                name="Channel"
              required={true}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '0 6px 6px' }}>
              <CustomSelect
                label="Type"
                name="type"
                // required={true}
                isMultiple={false}
                options={[{ value: 1, label: 'Type ' }]}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '0 6px 6px' }}>
              <CustomSelect
                label="Country"
                name="country"
                // required={true}
                isMultiple={false}
                options={[{ value: 1, label: 'Country' }]}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '0 6px' }}>
              <CustomInput
                label="Email"
                type="email"
                id="email"
                name="email"
              />
            </Box>
            <Box sx={{ width: '50%', padding: '0 6px' }}>
              <CustomInput
                label="Telephone"
                id="telephone"
                name="telephone"
                type="number"
              />
            </Box>

            <Box sx={{ width: '50%', padding: '0 6px' }}>
              <CustomInput
                label="Author Initials"
                id="authorInitials"
                name="authorInitials"
              // required={true}
              />
            </Box>

            {/* <Box sx={{ width: '50%', padding: '0 6px 16px' }}>
              <CustomSelect
                label="Writing Direction"
                name="writingDirection"
                required={true}
                isMultiple={false}
                options={[{ value: 1, label: 'Writing Direction' }]}
              />
            </Box> */}
            <Box sx={{ width: '50%', padding: '0 6px' }}>
              <CustomInput
                label="Mobile"
                id="mobile"
                name="mobile"
                // required={true}
                type="number"
              />
            </Box>

            <Box sx={{ width: '50%', padding: '0 6px' }}>
              <CustomSelect
                label="Channel Type"
                id="pubType"
                name="pubType"
                isMultiple={false}
                options={[{ value: 1, label: 'pubType' }]}
              />
            </Box>
            <Box sx={{ width: '100%', padding: '0 6px' }}>
              <CustomFileUpload
                label="Select an image to upload"
                subLabel="or drag and drop it here"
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
  )
}

AuthorModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
};

export default AuthorModal
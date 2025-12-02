
import { Box, CircularProgress } from "@mui/material";
import PropTypes from "prop-types";
import { CustomButton, CustomInput, CustomSelect, CustomTextarea } from "../../../../components/ui";

const BankInfo = ({ isModalOpen, setIsModalOpen }) => {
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
                label="Bank Name"
                id="Channel"
                name="Channel"
              required={true}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '0 6px' }}>
              <CustomInput
                label="IBAN"
                id="iban"
                name="iban"
              required={true}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '0 6px' }}>
              <CustomInput
                label="Account Number"
                id="accountNumber"
                name="accountNumber"
              required={true}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '0 6px' }}>
              <CustomInput
                label="Swift Code"
                id="swiftCode"
                name="swiftCode"
              required={true}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '0 6px' }}>
              <CustomInput
                label="Branch Name"
                id="branchName"
                name="branchName"
              required={true}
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
            <Box sx={{ width: '100%', padding: '0 6px' }}>
              <CustomTextarea
                label="Bank Address"
                id="bankAddress"
                name="bankAddress"
              />
            </Box>
            <Box sx={{ width: '50%', padding: '20px 6px ' }}>
              <CustomSelect
                label="Payment Type"
                name="paymentType"
                required={true}
                isMultiple={false}
                options={[{ value: 1, label: 'Payment Type' }]}
              />
            </Box>
            <Box sx={{ width: '50%', padding: '20px 6px' }}>
              <CustomSelect
                label="Currency"
                name="currency"
                required={true}
                isMultiple={false}
                options={[{ value: 1, label: 'Currency' }]}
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

BankInfo.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
};

export default BankInfo
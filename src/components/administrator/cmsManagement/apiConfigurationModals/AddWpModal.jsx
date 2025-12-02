import { Box, CircularProgress } from "@mui/material";
import PropTypes from "prop-types";
import { useState } from "react";

import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomImage, CustomInput } from "../../../ui";
import { WpSteps } from "../steps";


const WpModal = ({ isModalOpen, setIsModalOpen }) => {
  const isSaving = false
  const [step, setStep] = useState(0);
  const totalSteps = WpSteps.length;

  const handleNext = () => {
    setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSkipToEnd = () => {
    setStep(totalSteps);
  };
  return (
    <div>
      <ReusableModal
        open={isModalOpen}
        handleClose={() => setIsModalOpen(false)}
        title={`WP API Configuration - Step ${step + 1}`}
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
                  // marginTop: '0 -6px 0 ',
                  width: '100%',
                  flexWrap: 'wrap',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                {step < totalSteps ? (
                  <div style={{ textAlign: 'center' }}>
                    <p>{WpSteps[step]?.description}</p>
                    {WpSteps[step]?.image && <CustomImage src={WpSteps[step]?.image} alt={`Step ${step + 1}`} style={{ maxHeight: "350px" }} />}
                  </div>
                ) : (
                  <>
                    <p>
                      {` Please enter the Wordpress API URL & the access token.

                      The default of the WP API path should be : {WORDPRESS_SITE_URL} /wp-json/wp/v2`}
                    </p>
                    <Box sx={{ width: '50%', padding: '0 6px' }}>
                      <CustomInput
                        label="WP API URL"
                        id="WP API URL"
                        name="WP API URL"
                        required={true}
                        type='url'
                      />
                    </Box>

                    <Box sx={{ width: '50%', padding: '0 6px' }}>
                      <CustomInput
                        label="Access Token"
                        id="access token"
                        name="access token"
                      />
                    </Box>
                  </>
                )}
              </Box>
              <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
                {step > 0 && <CustomButton
                  variant="contained"
                  color="primary"
                  size="medium"
                  type="submit"
                  onClick={handleBack}
                >
                  Previous
                </CustomButton>}
                {step < 9 && <CustomButton
                  variant="contained"
                  color="primary"
                  size="medium"
                  type="submit"
                  onClick={handleNext}
                >
                  Next
                </CustomButton>}
                {step < (totalSteps - 1) && <CustomButton
                  variant="contained"
                  color="primary"
                  size="medium"
                  type="submit"
                  onClick={handleSkipToEnd}
                >
                  Skip to Config
                </CustomButton>}
              </Box>
            </Box>
          )}
        </Box>
      </ReusableModal>
    </div>
  )
}

WpModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
};

export default WpModal
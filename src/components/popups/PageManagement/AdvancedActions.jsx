import { Box, Stepper, Step, StepLabel, Button } from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';
import ReusableModal from '../../common/ReusableModal';
import StepContent1 from './StepContent1';
import StepContent2 from './StepContent2';
import StepContent3 from './StepContent3';
import StepContent4 from './StepContent4';

const AdvancedActions = ({ open, handleClose }) => {
  const [activeStep, setActiveStep] = useState(0);
  const steps = ['Start', 'Sections', 'Color', 'Merge'];

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  return (
    <ReusableModal open={open} handleClose={handleClose} title="Advance Plan">
      <Box sx={{ width: '100%', mb: 2 }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>

      {activeStep === 0 && <StepContent1 />}
      {activeStep === 1 && <StepContent2 />}
      {activeStep === 2 && <StepContent3 />}
      {activeStep === 3 && <StepContent4 />}
      <Box
        sx={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}
        className="modal-controls-sticky"
      >
        {activeStep > 0 && (
          <Button variant="outlined" onClick={handleBack} size="large">
            Back
          </Button>
        )}
        <Button
          variant="contained"
          onClick={activeStep === 3 ? handleClose : handleNext}
          size="large"
        >
          {activeStep === 3 ? 'Finish' : 'Next'}
        </Button>
      </Box>
    </ReusableModal>
  );
};

AdvancedActions.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default AdvancedActions;

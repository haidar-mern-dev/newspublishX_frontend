import { Box, Stepper, Step, StepLabel, Button } from '@mui/material';
import React, { useState } from 'react';

import NumberGeneraterStep1 from './NumberGeneraterStep1';
import NumberGeneraterStep2 from './NumberGeneraterStep2';
import NumberGeneraterStep3 from './NumberGeneraterStep3';
import NumberGeneraterStep4 from './NumberGeneraterStep4';

const GenerateIssueNumbersForm = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    issueNumberPrefix: '',
    pageNumberType: '',
    startDate: '',
    endDate: '',
  });

  const steps = ['Select Critical', 'Holidays', 'Preview', 'Confirmation'];

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box marginTop="20px">
        {/* Step Content */}
        {activeStep === 0 && (
          <NumberGeneraterStep1
            formData={formData}
            handleInputChange={handleInputChange}
          />
        )}
        {activeStep === 1 && (
          <NumberGeneraterStep2
            formData={formData}
            handleInputChange={handleInputChange}
          />
        )}
        {activeStep === 2 && <NumberGeneraterStep3 formData={formData} />}
        {activeStep === 3 && <NumberGeneraterStep4 />}
      </Box>

      {/* Navigation Buttons */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        {activeStep > 0 && activeStep < 3 && (
          <Button variant="outlined" onClick={handleBack} size="large">
            Back
          </Button>
        )}
        {activeStep < 3 && (
          <Button
            variant="contained"
            onClick={
              activeStep === 3 ? () => console.log('Finish') : handleNext
            }
            size="large"
          >
            {activeStep === 2 ? 'Finish' : 'Next'}
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default GenerateIssueNumbersForm;

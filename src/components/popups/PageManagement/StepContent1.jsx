import { Box } from '@mui/material';
import React from 'react';
import { CustomInput } from '../../ui';
import styles from './AdvancedActions.module.scss';

const StepContent1 = () => {
  return (
    <Box className={styles.stepWrapper}>
      <CustomInput
        label="Number of Master Section"
        type="number"
        size="large"
      />
      <CustomInput
        label="Total No. of Pages across Master Sections"
        placeholder="Select"
        type="number"
        size="large"
      />
    </Box>
  );
};

export default StepContent1;

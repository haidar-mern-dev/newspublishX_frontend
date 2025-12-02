import { Box } from '@mui/material';
import { CustomInput } from '../../ui';
import styles from './AdvancedActions.module.scss';

const StepContent2 = () => {
  return (
    <Box className={styles.stepWrapper} sx={{ alignItems: 'flex-end' }}>
      <CustomInput label="Master Section Label" size="large" />{' '}
      {/* Repeat the below for the number of columns */}
      <CustomInput size="large" />
      <CustomInput label="Start Page" size="large" type="number" />{' '}
      {/* Repeat the below for the number of columns */}
      <CustomInput size="large" type="number" />
      <CustomInput label="Page Count" size="large" type="number" />{' '}
      {/* Repeat the below for the number of columns */}
      <CustomInput size="large" type="number" />
    </Box>
  );
};

export default StepContent2;

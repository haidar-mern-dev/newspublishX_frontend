import { Typography } from '@mui/material';
import CustomButton from 'components/form/Button';

const ButtonDemo = () => {
  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4" gutterBottom>
        Button Demo Page
      </Typography>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        <CustomButton
          variant="contained"
          color="primary"
          size="medium"
          className="containedPrimary"
        >
          Primary contained
        </CustomButton>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        <CustomButton variant="outlined" color="secondary" size="medium">
          secondary outlined
        </CustomButton>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        <CustomButton variant="text" color="secondary" size="medium">
          secondary text
        </CustomButton>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        <CustomButton variant="contained" color="primary" size="large">
          primary contained
        </CustomButton>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        <CustomButton variant="outlined" color="secondary" size="large">
          secondary outlined
        </CustomButton>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        <CustomButton variant="text" color="secondary" size="large">
          secondary text
        </CustomButton>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        <CustomButton variant="contained" color="primary" disabled>
          primary contained
        </CustomButton>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        <CustomButton variant="outlined" color="secondary" disabled>
          secondary outlined
        </CustomButton>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        <CustomButton variant="text" color="secondary" disabled>
          secondary text
        </CustomButton>
      </div>
    </div>
  );
};

export default ButtonDemo;

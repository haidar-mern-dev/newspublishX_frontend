import { Box, Typography } from '@mui/material';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';

import Logo from 'components/Logo';
import * as UiComponents from 'components/ui';

import AuthLayout from '../../components/common/AuthLayout';
import { PATHS } from '../../routes/routePaths';

const TwoFactorAuth = () => {
  const navigate = useNavigate();
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );
  const [queryParams, setQueryParams] = useSearchParams();
  const email = queryParams.get('email');
  const [otp, setOtp] = React.useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    if (isNaN(value)) return;
    if (value.length <= 4) {
      setOtp(value);
    }
  };
  const handleBack = () => {
    navigate(-1);
  };

  const handleSubmit = async () => {
    if (otp.length !== 4) {
      toast.error('Please enter a valid OTP');
      return;
    }
    setQueryParams({ email: email, otp: otp });
    navigate(`${PATHS.RESET_PASSWORD}?email=${email}&otp=${otp}`);
  };

  return (
    <AuthLayout>
      <Box className="login-headings">
        <Box
          sx={{
            display: 'flex',
            gap: 3,
            alignItems: 'center',
            marginBottom: {
              lg: '112px',
              xs: '40px',
            },
          }}
        >
          <UiComponents.CustomIconButton onClick={handleBack} size="large">
            {currentLanguage === 'ar' ? <ArrowRight /> : <ArrowLeft />}
          </UiComponents.CustomIconButton>
          <Box>
            <Logo />
          </Box>
        </Box>
        <Typography variant="h4" fontWeight={700} component="h2" mb={4}>
          Two Factor Authentication
        </Typography>
        <Typography variant="subtitle1" gutterBottom>
          Please enter your OTP
        </Typography>
      </Box>
      <form className="login-form">
        <Box sx={{ mb: 2 }}>
          <UiComponents.CustomInput
            value={otp}
            onChange={handleChange}
            inputProps={{
              maxLength: 4,
              style: { textAlign: 'center' },
            }}
            autoComplete="off"
            size="large"
            autoFocus
          />
        </Box>
        <UiComponents.CustomButton
          type="submit"
          variant="contained"
          size="large"
          color="primary"
          sx={{ mt: 2 }}
          onClick={handleSubmit}
          disabled={otp.length !== 4}
        >
          Verify OTP
        </UiComponents.CustomButton>
      </form>
    </AuthLayout>
  );
};

export default TwoFactorAuth;

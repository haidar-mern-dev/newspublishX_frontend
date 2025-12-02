import { Box, Typography } from '@mui/material';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';

import Logo from 'components/Logo';
import * as UiComponents from 'components/ui';

import { endPoints } from '../../api/endpoints';
import { postApiCall } from '../../api/methods';
import AuthLayout from '../../components/common/AuthLayout';
import { PATHS } from '../../routes/routePaths';

const ResetPassword = () => {
  const navigate = useNavigate();

  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );
  const [queryParams] = useSearchParams();
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const handleBack = () => {
    navigate(-1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== passwordConfirmation) {
      toast.error('Passwords do not match');
      return;
    }

    try {
      const response = await postApiCall(endPoints.auth.resetPassword, {
        email: queryParams.get('email'),
        code: queryParams.get('otp'),
        password: password,
        password_confirmation: passwordConfirmation,
      });
      if (response) {
        toast.success('Password reset successfully');
        navigate(PATHS.LOGIN);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message || 'Password reset failed');
    }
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
          Reset Password
        </Typography>
        <Typography variant="subtitle1" gutterBottom>
          Please enter your new password
        </Typography>
      </Box>
      <form className="login-form">
        <UiComponents.CustomInput
          id="NewPassword"
          name="NewPassword"
          label="New Password"
          size="large"
          autoFocus
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <UiComponents.CustomInput
          id="ConfirmPassword"
          name="ConfirmPassword"
          label="Confirm Password"
          size="large"
          autoFocus
          value={passwordConfirmation}
          onChange={(e) => setPasswordConfirmation(e.target.value)}
        />
        <UiComponents.CustomButton
          type="submit"
          variant="contained"
          size="large"
          color="primary"
          sx={{ mt: 2 }}
          onClick={handleSubmit}
          disabled={!password || !passwordConfirmation}
        >
          Reset Password
        </UiComponents.CustomButton>
      </form>
    </AuthLayout>
  );
};

export default ResetPassword;

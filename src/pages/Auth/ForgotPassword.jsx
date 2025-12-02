import { Box, Typography } from '@mui/material';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';

import Logo from 'components/Logo';

import { endPoints } from '../../api/endpoints';
import { postApiCall } from '../../api/methods';
import AuthLayout from '../../components/common/AuthLayout';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );

  const [queryParams, setQueryParams] = useSearchParams();
  const [email, setEmail] = useState('');

  const handleBack = () => {
    navigate(-1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await postApiCall(endPoints.auth.forgotPassword, {
        email: email,
      });
      if (response) {
        toast.success('Reset link sent to your email');
        setQueryParams({ email: email });
        navigate(`${PATHS.TWO_FACTOR_AUTH}?email=${email}`);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <AuthLayout>
      <>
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
            Forgot Password
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            Please enter your email address
          </Typography>
        </Box>
        <form className="login-form">
          <UiComponents.CustomInput
            id="email"
            name="email"
            label="Email"
            size="large"
            value={email}
            autoFocus
            onChange={(e) => setEmail(e.target.value)}
          />
          <UiComponents.CustomButton
            type="submit"
            variant="contained"
            size="large"
            color="primary"
            sx={{ mt: 2 }}
            onClick={handleSubmit}
            disabled={!email}
          >
            Send Reset Link
          </UiComponents.CustomButton>
        </form>
      </>
    </AuthLayout>
  );
};

export default ForgotPassword;

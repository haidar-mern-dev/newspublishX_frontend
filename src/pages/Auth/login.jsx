import { Box, InputAdornment, Typography } from '@mui/material';
import { GoogleLogin } from '@react-oauth/google';
import { useFormik } from 'formik';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import * as Yup from 'yup';
import Logo from 'components/Logo';
import 'assets/scss/Login.scss';
import { loginSuccess } from 'store/actions/authActions';
import { endPoints } from '../../api/endpoints';
import { postApiCall } from '../../api/methods';
import AuthLayout from '../../components/common/AuthLayout';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';
import { useContent } from '../../utils/contentManager';

export const Login = () => {
  const content = useContent();
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      username: '',
      password: '',
    },
    validationSchema: Yup.object({
      username: Yup.string().required(content.auth.usernameRequired()),
      password: Yup.string()
        .required(content.auth.passwordRequired())
        .min(4, content.auth.passwordMinLength()),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const res = await postApiCall(endPoints.auth.login, values);
        if (res) {
          dispatch(loginSuccess(res.data));
          const redirectTo =
            sessionStorage.getItem('redirectAfterLogin') || PATHS.MAIN_LIST;

          sessionStorage.removeItem('redirectAfterLogin');

          navigate(redirectTo);
        }
      } catch (err) {
        console.error('Login failed', err);
        toast.error(err?.message);
      } finally {
        setLoading(false);
      }
    },
  });

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleGoogleLoginSuccess = async (credentialResponse) => {
    setGoogleLoading(true);
    try {
      const response = await postApiCall(endPoints.auth.googleLogin, {
        token: credentialResponse.credential,
      });
      if (response) {
        dispatch(loginSuccess(response.data));

        const redirectTo =
          sessionStorage.getItem('redirectAfterLogin') || PATHS.MAIN_LIST;

        sessionStorage.removeItem('redirectAfterLogin');

        navigate(redirectTo);
      }
    } catch (error) {
      toast.error(error?.message);
      console.error('Google login failed', error);
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleGoogleLoginError = () => {
    console.error('Google login failed');
  };

  return (
    <AuthLayout>
      <Box className="login-headings">
        <Box
          sx={{
            marginBottom: {
              lg: '112px',
              xs: '40px',
            },
          }}
        >
          <Logo />
        </Box>
        <Typography variant="h4" fontWeight={700} component="h2" mb={4}>
          {content.auth.welcomeBack()}
        </Typography>
        <Typography variant="subtitle1" gutterBottom>
          {content.auth.enterCredentials()}
        </Typography>
      </Box>
      <form onSubmit={formik.handleSubmit} className="login-form">
        <UiComponents.CustomInput
          id="username"
          name="username"
          label={content.auth.username()}
          value={formik.values.username}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          size="large"
          error={formik.touched.username && Boolean(formik.errors.username)}
          helperText={formik.touched.username && formik.errors.username}
          autoFocus
        />

        <UiComponents.CustomInput
          id="password"
          name="password"
          label={content.auth.password()}
          type={showPassword ? 'text' : 'password'}
          size="large"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          endIcon={<Eye />}
          error={formik.touched.password && Boolean(formik.errors.password)}
          helperText={formik.touched.password && formik.errors.password}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <UiComponents.CustomIconButton
                  size="large"
                  aria-label={content.auth.togglePasswordVisibility()}
                  onClick={handleTogglePassword}
                  color="secondary"
                >
                  {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </UiComponents.CustomIconButton>
              </InputAdornment>
            ),
          }}
        />
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mt={1}
        >
          <Link to="/forgot-password" variant="body2">
            {content.auth.forgotPassword()}
          </Link>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <UiComponents.CustomButton
            type="submit"
            variant="contained"
            size="large"
            color="primary"
            disabled={loading}
            sx={{ mt: 1, width: '100%' }}
            loading={loading}
          >
            {content.auth.login()}
          </UiComponents.CustomButton>

          <Typography variant="body2" sx={{ textAlign: 'center !important' }}>
            {content.auth.or()}
          </Typography>

          <GoogleLogin
            onSuccess={handleGoogleLoginSuccess}
            onError={handleGoogleLoginError}
          />
        </Box>
      </form>
    </AuthLayout>
  );
};


export default Login;
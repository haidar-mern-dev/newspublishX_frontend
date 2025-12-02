import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { Suspense, lazy } from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';

import ProtectedRoute from 'components/ProtectedRoute';
import store from 'store/store';
import theme from 'theme';

import ErrorBoundary from './components/common/ErrorBoundary';
import ProgressElement from './components/common/ProgressElement';
import { AuthPromptProvider } from './contexts/AuthPromptContext';
import { ErrorProvider } from './contexts/ErrorContext';

import 'assets/scss/App.scss';
import './index.css';
import { PATHS } from './routes/routePaths';
import routes from './routes/routesConfig';

// Lazy load heavy components
const Layout = lazy(() => import('components/common/Layout'));
const LoginPage = lazy(() => import('pages/Auth/login'));
const LoginPromptModal = lazy(() => import('./components/popups/LoginPromptModal'));
const ForgotPassword = lazy(() => import('./pages/Auth/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/Auth/ResetPassword'));
const TwoFactorAuth = lazy(() => import('./pages/Auth/TwoFactorAuth'));
const UserWrapper = lazy(() => import('./pages/Auth/UserWrapper'));
const PublishWindow = lazy(() => import('./pages/PublishWindow'));
const IframePage = lazy(() => import('pages/IframePage'));

const App = () => (
  <Provider store={store}>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ErrorProvider>
        <AuthPromptProvider>
          <ErrorBoundary>
            <BrowserRouter>
                <Toaster richColors />
                <LoginPromptModal />
            <Routes>
              {/* Public routes */}
              <Route path={PATHS.LOGIN} element={
                <Suspense fallback={<ProgressElement />}>
                  <LoginPage />
                </Suspense>
              } />
              <Route path={PATHS.FORGOT_PASSWORD} element={
                <Suspense fallback={<ProgressElement />}>
                  <ForgotPassword />
                </Suspense>
              } />
              <Route path={PATHS.RESET_PASSWORD} element={
                <Suspense fallback={<ProgressElement />}>
                  <ResetPassword />
                </Suspense>
              } />
              <Route path={PATHS.TWO_FACTOR_AUTH} element={
                <Suspense fallback={<ProgressElement />}>
                  <TwoFactorAuth />
                </Suspense>
              } />

              {/* Protected Routes */}
              <Route
                path="*"
                element={
                  <ProtectedRoute>
                    <Suspense fallback={<ProgressElement />}>
                      <Layout>
                          <UserWrapper>
                              <Routes>
                                {routes.map(({ path, element }) => (
                                  <Route key={path} path={path} element={element} />
                                ))}
                              </Routes>
                          </UserWrapper>
                      </Layout>
                    </Suspense>
                  </ProtectedRoute>
                }
              />
              <Route
                path={PATHS.PUBLISH_WINDOW}
                element={
                  <ProtectedRoute>
                    <Suspense fallback={<ProgressElement />}>
                      <PublishWindow />
                    </Suspense>
                  </ProtectedRoute>
                }
              />
              <Route
                path={PATHS.IFRAME}
                element={
                  <ProtectedRoute>
                    <Suspense fallback={<ProgressElement />}>
                      <IframePage />
                    </Suspense>
                  </ProtectedRoute>
                }
              />
            </Routes>
          </BrowserRouter>
        </ErrorBoundary>
          </AuthPromptProvider>
      </ErrorProvider>
    </ThemeProvider>
  </Provider>
);

export default App;

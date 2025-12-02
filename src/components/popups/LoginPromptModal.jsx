import { Box, Typography, Button } from '@mui/material';
import { LogIn, AlertCircle } from 'lucide-react';
import ReusableModal from 'components/common/ReusableModal';
import { useAuthPrompt } from '../../contexts/AuthPromptContext';

const LoginPromptModal = () => {
  const { showLoginPrompt } = useAuthPrompt();

  const handleLoginClick = () => {
    const loginUrl = `${window.location.origin}/login`;
    window.open(loginUrl, '_blank', 'noopener,noreferrer');
  };

  const handleModalClose = () => {
    return;
  };

  return (
    <ReusableModal
      open={showLoginPrompt}
      handleClose={handleModalClose}
      title=""
      showCloseIcon={false}
      size={400}
      extraClass="login-prompt-modal"
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          py: 3,
          px: 2,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 80,
            height: 80,
            borderRadius: '50%',
            backgroundColor: 'error.light',
            color: 'error.main',
            mb: 3,
          }}
        >
          <AlertCircle size={40} />
        </Box>
        
        <Typography
          variant="h5"
          component="h2"
          gutterBottom
          sx={{
            fontWeight: 600,
            color: 'text.primary',
            mb: 2,
          }}
        >
          Authentication Required
        </Typography>
        
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            mb: 4,
            lineHeight: 1.6,
          }}
        >
          You have been logged out from another tab. Please log in again to continue using this application.
        </Typography>
        
        <Button
          variant="contained"
          size="large"
          startIcon={<LogIn size={20} />}
          onClick={handleLoginClick}
          sx={{
            minWidth: 200,
            py: 1.5,
            fontSize: '1rem',
            fontWeight: 600,
            textTransform: 'none',
            borderRadius: 2,
          }}
        >
          Login in New Tab
        </Button>
        
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            mt: 3,
            fontSize: '0.75rem',
            fontStyle: 'italic',
          }}
        >
          This dialog will close automatically once you log in
        </Typography>
      </Box>
    </ReusableModal>
  );
};

export default LoginPromptModal; 
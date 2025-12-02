import { Box, Button, Typography } from '@mui/material';
import { ExternalLink } from 'lucide-react';
import PropTypes from 'prop-types';
import ReusableModal from '../../common/ReusableModal';

function HelpModal({ open, onClose }) {
  const openInNewTab = () => {
    window.open(
      'https://chatgpt.com/g/g-686d4cc77d688191b6b9611a4ef9edc1-newspublishx-gpt',
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <ReusableModal
      open={open}
      handleClose={onClose}
      title="NewsPublishX AI Assistant"
      size={500}
      extraClass="chat-modal"
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          p: 4,
        }}
      >
        <Typography variant="h6" sx={{ mb: 2 }}>
          Need help?
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          You can chat with <strong>NewsPublishX&nbsp;GPT</strong>, our custom AI assistant
          trained to answer questions about the NewsPublishX platform.
        </Typography>

        <Button
          variant="contained"
          startIcon={<ExternalLink size={16} />}
          onClick={openInNewTab}
          sx={{
            backgroundColor: '#1976d2',
            '&:hover': { backgroundColor: '#1565c0' },
          }}
        >
          Open NewsPublishX GPT in New Tab
        </Button>
      </Box>
    </ReusableModal>
  );
}

HelpModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default HelpModal;
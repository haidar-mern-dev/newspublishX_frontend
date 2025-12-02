import { Box, Button, Drawer, Typography } from '@mui/material';
import { X } from 'lucide-react';
import PropTypes from 'prop-types';

function AIPanelModal({ open, onClose }) {
  return (
    <Drawer
      anchor="left"
      variant="temporary"
      sx={{
        zIndex: '1202',
        '& .MuiDrawer-paper': {
          left: '84px',
          width: '100%',
          maxWidth: '552px',
          padding: '32px 24px 46px',
          transition: 'all 0.3s ease-in-out',
          backgroundColor: '#DBE5FE',
        },
      }}
      open={open}
      onClose={onClose}
    >
      <Box
        className="drawerHeader"
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '40px',
        }}
      >
        <Typography
          id="drawer-title"
          variant="h4"
          sx={{ fontWeight: 700, color: '#2960EC' }}
          component="h2"
        >
          AI Panel
        </Typography>
        <Button
          variant="text"
          className="closeIcon"
          sx={{
            minWidth: 'auto',
            padding: '0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onClick={onClose}
        >
          <X />
        </Button>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <iframe
          src="https://layoutworkflows.com/NPAI/"
          title="Layout Workflows"
          style={{
            width: '100%',
            height: '100vh',
            overflow: 'hidden',
            border: 'none',
            borderRadius: '8px',
          }}
          sandbox="allow-scripts allow-same-origin allow-forms"
          allow="camera; microphone; fullscreen"
        />
      </Box>
    </Drawer>
  );
}

AIPanelModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default AIPanelModal;

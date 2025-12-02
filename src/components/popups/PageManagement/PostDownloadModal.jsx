import { Box } from '@mui/material';
import { Copy } from 'lucide-react';
import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { toast } from 'sonner';
import ReusableModal from '../../common/ReusableModal';
import { CustomButton, CustomIconButton, CustomInput } from '../../ui';

const PostDownloadModal = ({ open, handleClose }) => {
  const [postDownloadUrl, setPostDownloadUrl] = useState('');
  const handleCopy = () => {
    navigator.clipboard.writeText(postDownloadUrl);
    toast.success('Copied to clipboard');
  };
  return (
    <ReusableModal open={open} handleClose={handleClose} title="Post Download">
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            maxWidth: '300px',
          }}
        >
          <CustomIconButton color="secondary" size="large" onClick={handleCopy}>
            <Copy />
          </CustomIconButton>
          <CustomInput
            type="text"
            value={postDownloadUrl}
            onChange={(e) => setPostDownloadUrl(e.target.value)}
          />
        </Box>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <CustomButton size="small" onClick={handleClose}>
            Close
          </CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

PostDownloadModal.propTypes = {
  open: PropTypes.bool,
  handleClose: PropTypes.func,
};

export default PostDownloadModal;

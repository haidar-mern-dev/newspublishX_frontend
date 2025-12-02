import { Box, CircularProgress, Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { endPoints } from '../../../api/endpoints';
import { getApiCallSafe, postApiCallSafe } from '../../../api/methods';
import ReusableModal from '../../../components/common/ReusableModal';
import { CustomButton, CustomCheckbox } from '../../../components/ui';

const ChannelModal = ({ isModalOpen, setIsModalOpen }) => {
  const [channels, setChannels] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Fetch channels data
  const fetchChannels = async () => {
    setIsLoading(true);
    const response = await getApiCallSafe(endPoints.user.getChannels);
    if (response.success) {
      setChannels(response.data);
    } else {
      toast.error(response.message);
    }

    setIsLoading(false);
  };

  // Handle checkbox change
  const handleCheckboxChange = (cnId, checked) => {
    setChannels(prevChannels =>
      prevChannels.map(channel =>
        channel.cn_id === cnId
          ? { ...channel, checked }
          : channel
      )
    );
  };

  // Handle "All" checkbox change
  const handleAllCheckboxChange = (checked) => {
    setChannels(prevChannels =>
      prevChannels.map(channel => ({ ...channel, checked }))
    );
  };

  // Check if all checkboxes are selected
  const isAllSelected = channels.length > 0 && channels.every(channel => channel.checked);

  // Save changes
  const saveChanges = async () => {
    setIsSaving(true);
    const response = await postApiCallSafe(endPoints.user.updateChannels, {
      channels: channels.map(channel => ({
        cn_id: channel.cn_id,
        checked: channel.checked
      }))
    });

    if (response.success) {
      toast.success('Channels updated successfully');
    } else {
      toast.error(response.message);
    }

    setIsSaving(false);
  };

  useEffect(() => {
    if (isModalOpen) {
      fetchChannels();
    }
  }, [isModalOpen]);

  console.log(channels, 'channels');

  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={() => setIsModalOpen(false)}
      title="Choose Channel"
    >
      <Box className="formPad noPad">
        {isLoading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box
              sx={{
                display: 'flex',
                marginTop: '0 -6px 0 ',
                width: '100%',
                flexWrap: 'wrap',
              }}
            >
              <Grid container spacing={2}>
                                 {channels.length > 0 &&
                   <Grid item xs={6}>
                     <CustomCheckbox
                       label="All"
                       name="all"
                       checked={isAllSelected}
                       onChange={(e) => handleAllCheckboxChange(e.target.checked)}
                     />
                   </Grid>
                 }
                 {channels.map((channel) => (
                   <Grid item xs={6} key={channel.cn_id}>
                     <CustomCheckbox
                       label={channel.cn_name}
                       name={`channel_${channel.cn_id}`}
                       checked={channel.checked}
                       onChange={(e) => handleCheckboxChange(channel.cn_id, e.target.checked)}
                     />
                   </Grid>
                 ))}
              </Grid>
            </Box>
            <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
              <CustomButton
                variant="contained"
                color="primary"
                size="medium"
                type="submit"
                onClick={saveChanges}
                disabled={isSaving}
              >
                {isSaving ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Save'
                )}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>
    </ReusableModal>
  );
};

ChannelModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
};

export default ChannelModal;

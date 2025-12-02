import { Box, Grid, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { getAccountInfo } from '../../../api/videoStream';
import { CustomBadge } from '../../../components/ui';
import palette from '../../../theme/palette';

function VideoStreamDetails() {
  const [accountInfo, setAccountInfo] = useState(null);

  const titleStyle = {
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: '20px',
    letterSpacing: '-0.25px',
    color: palette.neutral[800],
  };



    const fetchAccountInfo = async () => {
      const response = await getAccountInfo();
      if (response.success) {
        setAccountInfo(response.data);
      }
    };

    useEffect(() => {
      fetchAccountInfo();
    }, []);

  return (
    <Grid
      item
      xs={6}
      sx={{
        gap: '8px',
        marginTop: '15px',
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Typography sx={titleStyle}>Total Storage:</Typography>
        <CustomBadge
          label={accountInfo?.total_storage || '0 GB'}
          color="primary"
          variant="outlined"
        />
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Typography sx={titleStyle}>Used Storage:</Typography>
        <CustomBadge
          label={accountInfo?.used_storage || '0 GB'}
          color="primary"
          variant="outlined"
        />
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Typography sx={titleStyle}>Available Storage:</Typography>
        <CustomBadge
          label={accountInfo?.available_storage || '0 GB'}
          color="primary"
          variant="outlined"
        />
      </Box>
    </Grid>
  );
}

export default VideoStreamDetails;
